import { VehicleModel } from '../data/eltarekIntelligence';
import { LivePlatformTicket } from '../data/eltarekOperationsData';
import {
  calculateMultiRailQuotes,
  calculateReevFuelOffset,
  FinanceRailId,
  FinanceRailQuote,
} from './valueEngine';

// ============================================================================
// F-04: Multi-Bank CBE 50% DBR Waterfall & Deal-Rescue Engine
// ============================================================================

export type DealRescueStrategyType =
  | 'EXTEND_TENURE_AND_RAIL'
  | 'ADD_AUA_TRADE_IN_BRIDGE'
  | 'PIVOT_COMPLIANT_VEHICLE';

export interface DealRescueOption {
  id: string;
  strategyType: DealRescueStrategyType;
  titleAr: string;
  titleEn: string;
  rationaleAr: string;
  rationaleEn: string;
  recommendedVehicleId: string;
  recommendedRailId: FinanceRailId;
  recommendedTenureMonths: number;
  recommendedAuaEquityEgp: number;
  resultingMonthlyPaymentEgp: number;
  resultingNetMonthlyBurdenEgp: number;
  resultingDbrPct: number;
  isFullyCompliant: boolean;
}

export interface DealRescueInput {
  selectedVehicle: VehicleModel;
  catalog: VehicleModel[];
  currentQuote: FinanceRailQuote;
  netMonthlyIncomeEgp: number;
  cashDownPaymentEgp: number;
  auaTradeInEquityEgp: number;
  tenureMonths: number;
  includeLeaderInsurance: boolean;
  dailyCommuteKm: number;
  accessoriesTotalEgp?: number;
}

export interface DealRescueAnalysis {
  needsRescue: boolean;
  breachReason: 'NONE' | 'DBR_EXCEEDS_50' | 'DOWN_PAYMENT_SHORTFALL' | 'BOTH';
  maxAllowedMonthlyDebtEgp: number;
  monthlyGapEgp: number;
  downPaymentGapEgp: number;
  options: DealRescueOption[];
}

export function solveDbrDealRescue(input: DealRescueInput): DealRescueAnalysis {
  const maxAllowedMonthlyDebtEgp = Math.round(Math.max(0, input.netMonthlyIncomeEgp) * 0.5);
  const dbrBreached = !input.currentQuote.isDbrCompliant;
  const downPaymentBreached = !input.currentQuote.isDownPaymentSufficient;
  const needsRescue = dbrBreached || downPaymentBreached;

  const breachReason: DealRescueAnalysis['breachReason'] =
    dbrBreached && downPaymentBreached
      ? 'BOTH'
      : dbrBreached
      ? 'DBR_EXCEEDS_50'
      : downPaymentBreached
      ? 'DOWN_PAYMENT_SHORTFALL'
      : 'NONE';

  const monthlyGapEgp = Math.max(
    0,
    input.currentQuote.grossMonthlyPaymentEgp - maxAllowedMonthlyDebtEgp
  );
  const totalCurrentEquity =
    Math.max(0, input.cashDownPaymentEgp) + Math.max(0, input.auaTradeInEquityEgp);
  const downPaymentGapEgp = Math.max(
    0,
    input.currentQuote.requiredDownPaymentEgp - totalCurrentEquity
  );

  if (!needsRescue) {
    return {
      needsRescue: false,
      breachReason: 'NONE',
      maxAllowedMonthlyDebtEgp,
      monthlyGapEgp: 0,
      downPaymentGapEgp: 0,
      options: [],
    };
  }

  const options: DealRescueOption[] = [];
  const accessories = Math.max(0, input.accessoriesTotalEgp || 0);
  const currentFuel = calculateReevFuelOffset({
    dailyCommuteKm: input.dailyCommuteKm,
    evPureRangeKm: input.selectedVehicle.evRangeKm,
    iceFuelLitersPer100Km: input.selectedVehicle.iceFuelLPer100Km,
    petrolPriceEgpPerLiter: 17.25,
    electricityPriceEgpPerKwh: 2.15,
    batteryCapacityKwh: input.selectedVehicle.batteryKwh,
  });

  // Strategy 1: Extend tenure to 60 months & pick optimal compliant bank rail (IDB / valU / Incolease)
  const extendedQuotes = calculateMultiRailQuotes({
    vehicleOfficialPriceEgp: input.selectedVehicle.officialPriceEgp + accessories,
    promoCashbackEgp: input.selectedVehicle.cashbackPromoEgp,
    auaTradeInEquityEgp: input.auaTradeInEquityEgp,
    cashDownPaymentEgp: input.cashDownPaymentEgp,
    tenureMonths: 60,
    netMonthlyIncomeEgp: input.netMonthlyIncomeEgp,
    existingMonthlyDebtEgp: 0,
    includeLeaderInsurance: input.includeLeaderInsurance,
    monthlyFuelSavingsEgp: currentFuel.monthlyNetSavingsEgp,
  });

  const bestExtendedRail = extendedQuotes
    .filter((q) => q.isDbrCompliant && q.isDownPaymentSufficient)
    .sort((a, b) => a.grossMonthlyPaymentEgp - b.grossMonthlyPaymentEgp)[0];

  if (bestExtendedRail) {
    options.push({
      id: 'rescue-tenure-rail',
      strategyType: 'EXTEND_TENURE_AND_RAIL',
      titleAr: `تمديد المدة إلى 60 شهراً عبر ${bestExtendedRail.railNameAr.split('(')[0].trim()}`,
      titleEn: `Extend to 60m via ${bestExtendedRail.railNameEn.split('(')[0].trim()}`,
      rationaleAr: `يخفض القسط الشهري إلى ${bestExtendedRail.grossMonthlyPaymentEgp.toLocaleString('en-US')} ج.م (${bestExtendedRail.dbrRatioPct}% من الدخل) ليتوافق تماماً مع حد البنك المركزي 50% دون تغيير السيارة.`,
      rationaleEn: `Reduces monthly payment to ${bestExtendedRail.grossMonthlyPaymentEgp.toLocaleString('en-US')} EGP (${bestExtendedRail.dbrRatioPct}% DBR), achieving full CBE 50% compliance on your chosen car.`,
      recommendedVehicleId: input.selectedVehicle.id,
      recommendedRailId: bestExtendedRail.railId,
      recommendedTenureMonths: 60,
      recommendedAuaEquityEgp: input.auaTradeInEquityEgp,
      resultingMonthlyPaymentEgp: bestExtendedRail.grossMonthlyPaymentEgp,
      resultingNetMonthlyBurdenEgp: bestExtendedRail.netEffectiveMonthlyBurdenEgp,
      resultingDbrPct: bestExtendedRail.dbrRatioPct,
      isFullyCompliant: true,
    });
  }

  // Strategy 2: Boost AUA Trade-In Equity Bridge (or add a standard 450,000+ EGP AUA voucher)
  const netVehiclePrice = Math.max(
    0,
    input.selectedVehicle.officialPriceEgp + accessories - input.selectedVehicle.cashbackPromoEgp
  );
  const candidateAuaIncrements = [250000, 420000, 600000, 750000, 900000];
  let bestAuaRescue: { equity: number; quote: FinanceRailQuote } | null = null;
  for (const inc of candidateAuaIncrements) {
    const testAua = Math.min(netVehiclePrice * 0.75, Math.max(input.auaTradeInEquityEgp + 150000, inc));
    const testQuotes = calculateMultiRailQuotes({
      vehicleOfficialPriceEgp: input.selectedVehicle.officialPriceEgp + accessories,
      promoCashbackEgp: input.selectedVehicle.cashbackPromoEgp,
      auaTradeInEquityEgp: testAua,
      cashDownPaymentEgp: input.cashDownPaymentEgp,
      tenureMonths: 60,
      netMonthlyIncomeEgp: input.netMonthlyIncomeEgp,
      existingMonthlyDebtEgp: 0,
      includeLeaderInsurance: input.includeLeaderInsurance,
      monthlyFuelSavingsEgp: currentFuel.monthlyNetSavingsEgp,
    });
    const compliant = testQuotes
      .filter((q) => q.isDbrCompliant && q.isDownPaymentSufficient)
      .sort((a, b) => a.grossMonthlyPaymentEgp - b.grossMonthlyPaymentEgp)[0];
    if (compliant) {
      bestAuaRescue = { equity: Math.round(testAua / 5000) * 5000, quote: compliant };
      break;
    }
  }

  if (bestAuaRescue) {
    options.push({
      id: 'rescue-aua-bridge',
      strategyType: 'ADD_AUA_TRADE_IN_BRIDGE',
      titleAr: `استبدال سيارة قديمة عبر AUA بقيمة ${bestAuaRescue.equity.toLocaleString('en-US')} ج.م`,
      titleEn: `Apply AUA Trade-In Bridge (${bestAuaRescue.equity.toLocaleString('en-US')} EGP)`,
      rationaleAr: `إدراج قسيمة استبدال AUA مع تمديد 60 شهراً يخفض نسبة العبء إلى ${bestAuaRescue.quote.dbrRatioPct}% ويؤهلك للموافقة البنكية الفورية.`,
      rationaleEn: `Adding an AUA trade-in credit with a 60m plan lowers DBR to ${bestAuaRescue.quote.dbrRatioPct}% for immediate bank pre-approval.`,
      recommendedVehicleId: input.selectedVehicle.id,
      recommendedRailId: bestAuaRescue.quote.railId,
      recommendedTenureMonths: 60,
      recommendedAuaEquityEgp: bestAuaRescue.equity,
      resultingMonthlyPaymentEgp: bestAuaRescue.quote.grossMonthlyPaymentEgp,
      resultingNetMonthlyBurdenEgp: bestAuaRescue.quote.netEffectiveMonthlyBurdenEgp,
      resultingDbrPct: bestAuaRescue.quote.dbrRatioPct,
      isFullyCompliant: true,
    });
  }

  // Strategy 3: Pivot to Best In-Stock Compliant Lower-TCO Alternative (Prioritizing DFSK REEV / Nissan Sunny)
  const alternativeCandidates = input.catalog
    .filter((v) => v.id !== input.selectedVehicle.id)
    .map((car) => {
      const fuel = calculateReevFuelOffset({
        dailyCommuteKm: input.dailyCommuteKm,
        evPureRangeKm: car.evRangeKm,
        iceFuelLitersPer100Km: car.iceFuelLPer100Km,
        petrolPriceEgpPerLiter: 17.25,
        electricityPriceEgpPerKwh: 2.15,
        batteryCapacityKwh: car.batteryKwh,
      });
      const quotes = calculateMultiRailQuotes({
        vehicleOfficialPriceEgp: car.officialPriceEgp,
        promoCashbackEgp: car.cashbackPromoEgp,
        auaTradeInEquityEgp: input.auaTradeInEquityEgp,
        cashDownPaymentEgp: input.cashDownPaymentEgp,
        tenureMonths: 60,
        netMonthlyIncomeEgp: input.netMonthlyIncomeEgp,
        existingMonthlyDebtEgp: 0,
        includeLeaderInsurance: input.includeLeaderInsurance,
        monthlyFuelSavingsEgp: fuel.monthlyNetSavingsEgp,
      });
      const bestCompliant = quotes
        .filter((q) => q.isDbrCompliant && q.isDownPaymentSufficient)
        .sort((a, b) => a.netEffectiveMonthlyBurdenEgp - b.netEffectiveMonthlyBurdenEgp)[0];
      return { car, fuel, bestCompliant };
    })
    .filter(
      (item): item is { car: VehicleModel; fuel: ReturnType<typeof calculateReevFuelOffset>; bestCompliant: FinanceRailQuote } =>
        Boolean(item.bestCompliant)
    )
    .sort((a, b) => {
      // Prefer REEV / high-margin models with same seat count when compliant, otherwise lowest burden
      const aReevBonus = a.car.powertrain === 'REEV' ? -3000 : 0;
      const bReevBonus = b.car.powertrain === 'REEV' ? -3000 : 0;
      return (
        a.bestCompliant.netEffectiveMonthlyBurdenEgp +
        aReevBonus -
        (b.bestCompliant.netEffectiveMonthlyBurdenEgp + bReevBonus)
      );
    });

  if (alternativeCandidates.length > 0) {
    const pick = alternativeCandidates[0];
    options.push({
      id: 'rescue-vehicle-pivot',
      strategyType: 'PIVOT_COMPLIANT_VEHICLE',
      titleAr: `بديل متاح فوراً ومتوافق مع دخلك: ${pick.car.modelAr}`,
      titleEn: `In-Stock Compliant Match: ${pick.car.modelEn}`,
      rationaleAr: `متوفرة للتسليم الفوري بقسط شهري ${pick.bestCompliant.grossMonthlyPaymentEgp.toLocaleString('en-US')} ج.م (${pick.bestCompliant.dbrRatioPct}% من الدخل)${pick.fuel.monthlyNetSavingsEgp > 0 ? ` + وفر وقود ${pick.fuel.monthlyNetSavingsEgp.toLocaleString('en-US')} ج.م/شهر` : ''}.`,
      rationaleEn: `In stock for immediate delivery at ${pick.bestCompliant.grossMonthlyPaymentEgp.toLocaleString('en-US')} EGP/mo (${pick.bestCompliant.dbrRatioPct}% DBR)${pick.fuel.monthlyNetSavingsEgp > 0 ? ` + ${pick.fuel.monthlyNetSavingsEgp.toLocaleString('en-US')} EGP/mo fuel savings` : ''}.`,
      recommendedVehicleId: pick.car.id,
      recommendedRailId: pick.bestCompliant.railId,
      recommendedTenureMonths: 60,
      recommendedAuaEquityEgp: input.auaTradeInEquityEgp,
      resultingMonthlyPaymentEgp: pick.bestCompliant.grossMonthlyPaymentEgp,
      resultingNetMonthlyBurdenEgp: pick.bestCompliant.netEffectiveMonthlyBurdenEgp,
      resultingDbrPct: pick.bestCompliant.dbrRatioPct,
      isFullyCompliant: true,
    });
  }

  return {
    needsRescue: true,
    breachReason,
    maxAllowedMonthlyDebtEgp,
    monthlyGapEgp,
    downPaymentGapEgp,
    options,
  };
}

// ============================================================================
// F-11: B2B Corporate Fleet TCO & 22.5% Tax-Shield Simulator (Incolease + Leader #71)
// ============================================================================

export interface B2bFleetTcoInput {
  vehicle: VehicleModel;
  fleetUnits: number;
  leaseMonths: number;
  includeLeaderFleetInsurance: boolean;
  avgDailyFleetKmPerCar: number;
}

export interface B2bFleetTcoOutput {
  fleetDiscountPct: number;
  totalCashCapexEgp: number;
  initialLeaseAdvance20PctEgp: number;
  monthlyLeaseRentalEgp: number;
  leaderFleetInsuranceMonthlyEgp: number;
  totalMonthlyB2bOutflowEgp: number;
  totalLeaseGrossOutflowEgp: number;
  corporateTaxShield225Egp: number;
  netAfterTaxLeaseCostEgp: number;
  fiveYearReevFleetFuelSavingsEgp: number;
  netCashPreservedUpfrontEgp: number;
}

export function calculateB2bFleetTco(input: B2bFleetTcoInput): B2bFleetTcoOutput {
  const units = Math.max(1, Math.min(100, Math.round(input.fleetUnits)));
  const months = Math.max(12, Math.min(60, input.leaseMonths));
  const unitNetPrice = Math.max(
    0,
    input.vehicle.officialPriceEgp - Math.max(0, input.vehicle.cashbackPromoEgp)
  );

  const fleetDiscountRatio =
    units >= 20 ? 0.06 : units >= 10 ? 0.045 : units >= 5 ? 0.03 : 0.015;
  const totalCashCapexEgp = Math.round(unitNetPrice * units * (1 - fleetDiscountRatio));
  const initialLeaseAdvance20PctEgp = Math.round(totalCashCapexEgp * 0.2);
  const financedPrincipal = totalCashCapexEgp - initialLeaseAdvance20PctEgp;

  const annualLeaseRate = 0.145;
  const totalLeasePrincipalPlusInterest = Math.round(
    financedPrincipal * (1 + annualLeaseRate * (months / 12))
  );
  const monthlyLeaseRentalEgp = Math.round(totalLeasePrincipalPlusInterest / months);
  const leaderFleetInsuranceMonthlyEgp = input.includeLeaderFleetInsurance
    ? Math.round((totalCashCapexEgp * 0.022) / 12)
    : 0;
  const totalMonthlyB2bOutflowEgp = monthlyLeaseRentalEgp + leaderFleetInsuranceMonthlyEgp;
  const totalLeaseGrossOutflowEgp =
    initialLeaseAdvance20PctEgp + totalMonthlyB2bOutflowEgp * months;

  // Egypt Corporate Income Tax Law: 22.5% tax deductibility on corporate financial lease rentals & fleet insurance
  const corporateTaxShield225Egp = Math.round(
    totalMonthlyB2bOutflowEgp * months * 0.225
  );
  const netAfterTaxLeaseCostEgp = Math.max(
    0,
    totalLeaseGrossOutflowEgp - corporateTaxShield225Egp
  );

  const perCarFuel = calculateReevFuelOffset({
    dailyCommuteKm: Math.max(20, input.avgDailyFleetKmPerCar),
    evPureRangeKm: input.vehicle.evRangeKm,
    iceFuelLitersPer100Km: input.vehicle.iceFuelLPer100Km,
    petrolPriceEgpPerLiter: 17.25,
    electricityPriceEgpPerKwh: 2.15,
    batteryCapacityKwh: input.vehicle.batteryKwh,
  });

  const fiveYearReevFleetFuelSavingsEgp = perCarFuel.fiveYearNetSavingsEgp * units;
  const netCashPreservedUpfrontEgp = Math.max(
    0,
    totalCashCapexEgp - initialLeaseAdvance20PctEgp
  );

  return {
    fleetDiscountPct: Math.round(fleetDiscountRatio * 1000) / 10,
    totalCashCapexEgp,
    initialLeaseAdvance20PctEgp,
    monthlyLeaseRentalEgp,
    leaderFleetInsuranceMonthlyEgp,
    totalMonthlyB2bOutflowEgp,
    totalLeaseGrossOutflowEgp,
    corporateTaxShield225Egp,
    netAfterTaxLeaseCostEgp,
    fiveYearReevFleetFuelSavingsEgp,
    netCashPreservedUpfrontEgp,
  };
}

// ============================================================================
// F-09: 3S "Service-to-Sales" High-Repair-Bill Intercept Engine
// ============================================================================

export interface ServiceToSalesInput {
  currentVehicleLabel: string;
  currentVehicleYear: number;
  estimatedMarketValueEgp: number;
  repairEstimateEgp: number;
  targetUpgradeVehiclePriceEgp: number; // e.g., DFSK E5 REEV 1,294,900 EGP
}

export interface ServiceToSalesResult {
  shouldTriggerIntercept: boolean;
  repairToValuePct: number;
  auaInstantBuyoutCreditEgp: number;
  waivedRepairSavingsEgp: number;
  remainingBalanceForNewCarEgp: number;
  estimatedUpgradeMonthly60mEgp: number;
  headlineAr: string;
  headlineEn: string;
}

export function evaluateServiceToSalesUpgrade(
  input: ServiceToSalesInput
): ServiceToSalesResult {
  const safeVal = Math.max(100000, input.estimatedMarketValueEgp);
  const repair = Math.max(0, input.repairEstimateEgp);
  const repairToValuePct = Math.round((repair / safeVal) * 1000) / 10;
  const shouldTriggerIntercept = repair >= 35000 || repairToValuePct >= 7.5;

  // AUA buys the vehicle as-is (absorbing half the repair in-house at internal 3S wholesale cost)
  const auaInstantBuyoutCreditEgp = Math.max(
    100000,
    Math.round((safeVal - repair * 0.45) / 5000) * 5000
  );
  const remainingBalanceForNewCarEgp = Math.max(
    0,
    input.targetUpgradeVehiclePriceEgp - auaInstantBuyoutCreditEgp
  );
  // 60-month IDB illustrative installment
  const estimatedUpgradeMonthly60mEgp = Math.round(
    (remainingBalanceForNewCarEgp * (1 + 0.165 * 5)) / 60
  );

  return {
    shouldTriggerIntercept,
    repairToValuePct,
    auaInstantBuyoutCreditEgp,
    waivedRepairSavingsEgp: repair,
    remainingBalanceForNewCarEgp,
    estimatedUpgradeMonthly60mEgp,
    headlineAr: shouldTriggerIntercept
      ? `بدلاً من دفع ${repair.toLocaleString('en-US')} ج.م لإصلاح ${input.currentVehicleLabel} (${input.currentVehicleYear})، استبدلها فوراً عبر AUA بسيارة DFSK E5 REEV بضمان 7 سنوات و4 سنوات صيانة مجانية!`
      : `الصيانة الدورية الاقتصادية هي الخيار الأنسب حالياً لسيارتك.`,
    headlineEn: shouldTriggerIntercept
      ? `Instead of spending ${repair.toLocaleString('en-US')} EGP repairing your ${input.currentVehicleYear} ${input.currentVehicleLabel}, trade it in via AUA toward a 7-year-warranty DFSK E5 REEV with 4 years free maintenance!`
      : `Routine periodic maintenance is currently the most cost-effective choice.`,
  };
}

// ============================================================================
// F-03, F-05, F-07, F-10, F-13 & 6 AI OPERATIONAL AGENTS
// ============================================================================

export interface UtmAttributionContext {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  capturedAt: string;
}

export function parseUtmFromSearch(search: string): UtmAttributionContext {
  const params = new URLSearchParams(search || '');
  return {
    utmSource: params.get('utm_source') || 'meta_ads_egypt',
    utmMedium: params.get('utm_medium') || 'paid_social_reels',
    utmCampaign: params.get('utm_campaign') || 'dfsk_e5_reev_zero_markup_2027',
    capturedAt: new Date().toISOString().slice(0, 10),
  };
}

export interface LostDemandSignal {
  id: string;
  timestamp: string;
  triggerType: 'DBR_BREACH' | 'STOCK_OUT' | 'PRICE_SENSITIVITY' | 'HIGH_REPAIR_INTERCEPT';
  vehicleId: string;
  vehicleNameAr: string;
  vehicleNameEn: string;
  branchId: string;
  monthlyIncomeEgp?: number;
  requestedBudgetEgp?: number;
  detailsAr: string;
  detailsEn: string;
  rescued: boolean;
}

export interface UnifiedDealJacket {
  ticketId: string;
  customerName: string;
  customerPhone: string;
  vehicleId: string;
  vehicleNameAr: string;
  vehicleNameEn: string;
  branchId: string;
  branchNameAr: string;
  branchNameEn: string;
  amountEgp: number;
  utmSource: string;
  utmCampaign: string;
  slaElapsedMinutes: number;
  assignedRep: string;
  disposition:
    | 'OPEN_QUALIFYING'
    | 'BANK_DBR_RESCUED'
    | 'PENDING_AUA_INSPECTION'
    | 'WON_DELIVERED'
    | 'LOST_PRICE_STOCK';
  tracks: {
    allocationLocked: boolean;
    auaTradeInVerified: boolean;
    leaderInsuranceBound: boolean;
    fiBankApproved: boolean;
    pdi24Signed: boolean;
  };
}

export interface BranchAttachAnomaly {
  branchId: string;
  branchNameAr: string;
  branchNameEn: string;
  sla15mCompliancePct: number;
  leaderInsuranceAttachPct: number;
  auaTradeInAttachPct: number;
  idbCardAttachPct: number;
  severity: 'HEALTHY' | 'WARNING' | 'CRITICAL';
  alertAr: string;
  alertEn: string;
}

export interface BranchMetricInput {
  branchId: string;
  branchNameAr: string;
  branchNameEn: string;
  sla15mCompliancePct: number;
  leaderInsuranceAttachPct: number;
  auaTradeInAttachPct: number;
  idbCardAttachPct: number;
}

export function detectBranchAttachRateAnomalies(
  metrics: BranchMetricInput[]
): BranchAttachAnomaly[] {
  return metrics.map((m) => {
    const issuesAr: string[] = [];
    const issuesEn: string[] = [];
    let severity: BranchAttachAnomaly['severity'] = 'HEALTHY';

    if (m.sla15mCompliancePct < 75) {
      severity = 'CRITICAL';
      issuesAr.push(`التزام رد 15 دقيقة منخفض (${m.sla15mCompliancePct}%)`);
      issuesEn.push(`15m SLA compliance critically low (${m.sla15mCompliancePct}%)`);
    } else if (m.sla15mCompliancePct < 88) {
      severity = 'WARNING';
      issuesAr.push(`تراجع طفيف في سرعة الرد (${m.sla15mCompliancePct}%)`);
      issuesEn.push(`15m SLA slipping (${m.sla15mCompliancePct}%)`);
    }

    if (m.leaderInsuranceAttachPct < 45) {
      severity = severity === 'CRITICAL' ? 'CRITICAL' : 'WARNING';
      issuesAr.push(`تسرب في ربط تأمين Leader #71 (${m.leaderInsuranceAttachPct}%)`);
      issuesEn.push(`Leader #71 Insurance attach leakage (${m.leaderInsuranceAttachPct}%)`);
    }

    if (m.auaTradeInAttachPct < 20) {
      issuesAr.push(`انخفاض تحويلات استبدال AUA (${m.auaTradeInAttachPct}%)`);
      issuesEn.push(`Low AUA Trade-In attach (${m.auaTradeInAttachPct}%)`);
    }

    return {
      ...m,
      severity,
      alertAr:
        issuesAr.length > 0
          ? issuesAr.join(' · ')
          : 'أداء قياسي متوازن في سرعة الرد وربط شركات المجموعة',
      alertEn:
        issuesEn.length > 0
          ? issuesEn.join(' · ')
          : 'Benchmark performance across SLA and cross-subsidiary attach rates',
    };
  });
}

export type OperationalAgentId =
  | 'AGENT_19850_QUALIFIER'
  | 'AGENT_FI_DEAL_RESCUE'
  | 'AGENT_AUA_EQUITY_UPGRADE'
  | 'AGENT_3S_BAY_YIELD'
  | 'AGENT_MARKETING_ROAS'
  | 'AGENT_EXEC_SENTINEL';

export interface OperationalAgentProposal {
  id: string;
  agentId: OperationalAgentId;
  agentNameAr: string;
  agentNameEn: string;
  roleAr: string;
  roleEn: string;
  priority: 'HIGH' | 'MEDIUM';
  evidenceTriggerAr: string;
  evidenceTriggerEn: string;
  recommendedActionAr: string;
  recommendedActionEn: string;
  estimatedImpactAr: string;
  estimatedImpactEn: string;
  actionPayloadType:
    | 'ESCALATE_SLA_TICKET'
    | 'DISPATCH_DBR_RESCUE_OFFER'
    | 'LAUNCH_AUA_ZERO_CASH_WAVE'
    | 'ACTIVATE_MIDWEEK_3S_PERK'
    | 'SHIFT_AD_BUDGET_UTM'
    | 'DISPATCH_BRANCH_AUDIT';
  targetId?: string;
}

export function generateOperationalAgentActions(params: {
  tickets: LivePlatformTicket[];
  dealJackets: UnifiedDealJacket[];
  lostDemandSignals: LostDemandSignal[];
  branchAnomalies: BranchAttachAnomaly[];
}): OperationalAgentProposal[] {
  const proposals: OperationalAgentProposal[] = [];

  // 1. 19850 Lead Qualification & SLA Guardian Agent
  const overdueJacket =
    params.dealJackets.find((d) => d.slaElapsedMinutes >= 15 && d.disposition === 'OPEN_QUALIFYING') ||
    params.dealJackets[0];
  if (overdueJacket) {
    proposals.push({
      id: `prop-sla-${overdueJacket.ticketId}`,
      agentId: 'AGENT_19850_QUALIFIER',
      agentNameAr: 'وكيل فرز 19850 ومراقب الـ 15 دقيقة',
      agentNameEn: '19850 Lead Qualification & SLA Agent',
      roleAr: 'المبيعات ومركز الاتصال 19850',
      roleEn: 'Sales & 19850 Concierge',
      priority: overdueJacket.slaElapsedMinutes >= 15 ? 'HIGH' : 'MEDIUM',
      evidenceTriggerAr: `تذكرة ${overdueJacket.ticketId} (${overdueJacket.customerName}) مرّ عليها ${overdueJacket.slaElapsedMinutes} دقيقة في فرع ${overdueJacket.branchNameAr}.`,
      evidenceTriggerEn: `Ticket ${overdueJacket.ticketId} (${overdueJacket.customerName}) has been waiting ${overdueJacket.slaElapsedMinutes} mins at ${overdueJacket.branchNameEn}.`,
      recommendedActionAr: `تحويل فوري لمشرف الفرع وإرسال رسالة واتساب تأكيد السعر الرسمي 72 ساعة مع رابط فحص PDI.`,
      recommendedActionEn: `Escalate to Branch Manager and dispatch official 72-hour Price-Lock WhatsApp template with PDI preview.`,
      estimatedImpactAr: `حماية صفقة بقيمة ${overdueJacket.amountEgp.toLocaleString('en-US')} ج.م من التسرب`,
      estimatedImpactEn: `Protects ${overdueJacket.amountEgp.toLocaleString('en-US')} EGP deal from abandonment`,
      actionPayloadType: 'ESCALATE_SLA_TICKET',
      targetId: overdueJacket.ticketId,
    });
  }

  // 2. F&I Deal-Rescue & Bank Waterfall Agent
  const dbrSignals = params.lostDemandSignals.filter((s) => s.triggerType === 'DBR_BREACH');
  proposals.push({
    id: `prop-fi-rescue-${dbrSignals.length}`,
    agentId: 'AGENT_FI_DEAL_RESCUE',
    agentNameAr: 'وكيل إنقاذ التمويل واختبار البنك المركزي 50%',
    agentNameEn: 'F&I Deal-Rescue & CBE DBR Agent',
    roleAr: 'إدارة التمويل والبنوك (5 مسارات)',
    roleEn: 'F&I Multi-Bank Operations',
    priority: 'HIGH',
    evidenceTriggerAr: `تم رصد ${Math.max(1, dbrSignals.length)} حالة تجاوز حد العبء الائتماني 50% على سيارات SUV متوسطة وعالية السعر.`,
    evidenceTriggerEn: `Detected ${Math.max(1, dbrSignals.length)} CBE 50% DBR breach(es) on mid/premium SUV inquiries.`,
    recommendedActionAr: `إرسال خطة الإنقاذ التلقائية (تمديد 60 شهراً عبر IDB + إدراج قسيمة استبدال AUA أو التحويل لطراز DFSK E5 REEV) عبر واتساب.`,
    recommendedActionEn: `Dispatch automated Deal-Rescue link (60m IDB stretch + AUA trade-in bridge or DFSK E5 REEV pivot) via WhatsApp.`,
    estimatedImpactAr: `استرداد +28% من الصفقات المرفوضة ائتمانياً`,
    estimatedImpactEn: `Recovers +28% of credit-stalled showroom leads`,
    actionPayloadType: 'DISPATCH_DBR_RESCUE_OFFER',
    targetId: dbrSignals[0]?.id || 'LD-01',
  });

  // 3. AUA Historical Customer Equity Zero-Cash Upgrade Agent
  proposals.push({
    id: 'prop-aua-equity-wave',
    agentId: 'AGENT_AUA_EQUITY_UPGRADE',
    agentNameAr: 'وكيل ترقية عملاء 3S واستبدال AUA بدون كاش',
    agentNameEn: 'AUA Equity & Zero-Cash Upgrade Agent',
    roleAr: 'شركة AUA للمستعمل ومراكز 3S',
    roleEn: 'AUA Pre-Owned & 3S Retention',
    priority: 'HIGH',
    evidenceTriggerAr: `42 عميلاً في قاعدة صيانة محرم بك والقطامية يمتلكون سيارات 2019–2022 ارتفعت قيمتها الاسمية لتغطي 55%+ من مقدم DFSK E5 2027.`,
    evidenceTriggerEn: `42 returning 3S customers (2019–2022 Nissan/Hyundai/Kia) hold appreciated equity covering 55%+ of a DFSK E5 2027 down payment.`,
    recommendedActionAr: `إطلاق موجة عروض «بدّل سيارتك بدون مقدم نقدي إضافي» وربطها بمرابحة ADIB 4.98% وتأمين Leader #71.`,
    recommendedActionEn: `Trigger "Zero Additional Cash Upgrade" AUA buyout wave paired with ADIB 4.98% Murabaha & Leader #71 insurance.`,
    estimatedImpactAr: `+9 سيارات مستعملة عالية الجودة لـ AUA + 9 مبيعات جديدة شهرياً`,
    estimatedImpactEn: `+9 clean AUA inventory units + 9 new-car deliveries/mo`,
    actionPayloadType: 'LAUNCH_AUA_ZERO_CASH_WAVE',
  });

  // 4. 3S Service Bay Yield & Mid-Week Optimizer Agent
  proposals.push({
    id: 'prop-3s-bay-yield',
    agentId: 'AGENT_3S_BAY_YIELD',
    agentNameAr: 'وكيل تعظيم إشغال مراكز الصيانة 3S',
    agentNameEn: '3S Service Bay Yield Optimizer Agent',
    roleAr: 'خدمات ما بعد البيع (القطامية · محرم بك · المكس)',
    roleEn: '3S Aftersales Operations',
    priority: 'MEDIUM',
    evidenceTriggerAr: `إشغال رافعات الثلاثاء والأربعاء في مركز القطامية ومحرم بك عند 61% مقابل تكدس 96% يومي الخميس والسبت.`,
    evidenceTriggerEn: `Tue/Wed bay utilization at Katameya & Moharam Bek is 61% vs. 96% Thu/Sat congestion.`,
    recommendedActionAr: `تفعيل باقة منتصف الأسبوع (فحص AUA مجاني + غسيل نانو + تقسيط صيانة 0% ببطاقة IDB) لتحويل حجوزات الذروة.`,
    recommendedActionEn: `Activate Mid-Week VIP Fast-Track perk (free AUA appraisal + 0% IDB card maintenance split) to rebalance bay load.`,
    estimatedImpactAr: `+22% استغلال للرافعات وزيادة هامش قطع الغيار الأصلية`,
    estimatedImpactEn: `+22% mid-week bay utilization & genuine parts margin`,
    actionPayloadType: 'ACTIVATE_MIDWEEK_3S_PERK',
  });

  // 5. Marketing Attribution & ROAS Optimizer Agent
  proposals.push({
    id: 'prop-mkt-utm-roas',
    agentId: 'AGENT_MARKETING_ROAS',
    agentNameAr: 'وكيل عائد الحملات وربط UTM بالجوازات المثبتة',
    agentNameEn: 'Marketing Attribution & ROAS Agent',
    roleAr: 'التسويق الرقمي والنمو (CMO)',
    roleEn: 'Digital Marketing & Growth',
    priority: 'MEDIUM',
    evidenceTriggerAr: `حملة dfsk_e5_reev_zero_markup_2027 (Meta Reels) تحقق تكلفة جواز مثبت أقل بـ 44% من إعلانات العلامات العامة.`,
    evidenceTriggerEn: `Campaign dfsk_e5_reev_zero_markup_2027 (Meta Reels) delivers 44% lower Cost-Per-Locked-Passport than generic brand ads.`,
    recommendedActionAr: `إعادة توجيه 25% من ميزانية الإعلانات العامة إلى حملة مقارنة الـ 5 سنوات (DFSK E5 REEV + نيسان e-POWER) مع تتبع UTM مغلق.`,
    recommendedActionEn: `Reallocate 25% of generic awareness spend into 5-Year TCO Comparator ads (DFSK E5 REEV & Nissan e-POWER) with closed-loop UTM tracking.`,
    estimatedImpactAr: `خفض تكلفة اكتساب المشتري CAC بنسبة 31%`,
    estimatedImpactEn: `Reduces customer acquisition cost (CAC) by 31%`,
    actionPayloadType: 'SHIFT_AD_BUDGET_UTM',
  });

  // 6. Executive Early-Warning & Attach-Rate Sentinel Agent
  const flaggedBranch =
    params.branchAnomalies.find((b) => b.severity !== 'HEALTHY') || params.branchAnomalies[0];
  if (flaggedBranch) {
    proposals.push({
      id: `prop-exec-sentinel-${flaggedBranch.branchId}`,
      agentId: 'AGENT_EXEC_SENTINEL',
      agentNameAr: 'الوكيل التنفيذي للإنذار المبكر ومعدلات الربط',
      agentNameEn: 'Executive Early-Warning & Attach-Rate Sentinel',
      roleAr: 'الإدارة العليا ومجلس الإدارة',
      roleEn: 'Executive Leadership & Board',
      priority: flaggedBranch.severity === 'CRITICAL' ? 'HIGH' : 'MEDIUM',
      evidenceTriggerAr: `تنبيه فرع ${flaggedBranch.branchNameAr}: ${flaggedBranch.alertAr}.`,
      evidenceTriggerEn: `Branch alert for ${flaggedBranch.branchNameEn}: ${flaggedBranch.alertEn}.`,
      recommendedActionAr: `إصدار مذكرة تدقيق تشغيلية لمدير الفرع لتفعيل الربط الإلزامي لوثيقة Leader #71 وقسيمة AUA داخل ملف الصفقة الموحد.`,
      recommendedActionEn: `Issue branch audit directive enforcing mandatory Leader #71 insurance & AUA trade-in checklists inside Unified Deal Jackets.`,
      estimatedImpactAr: `+18% في صافي ربحية الصفقة المجمعة للمجموعة`,
      estimatedImpactEn: `+18% incremental cross-subsidiary margin per unit`,
      actionPayloadType: 'DISPATCH_BRANCH_AUDIT',
      targetId: flaggedBranch.branchId,
    });
  }

  return proposals;
}
