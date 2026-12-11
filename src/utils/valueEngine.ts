export interface OpportunityCriterionScores {
  businessImpact: number;      // Default weight: 20%
  customerImpact: number;      // Default weight: 15%
  revenuePotential: number;    // Default weight: 15%
  evidenceStrength: number;    // Default weight: 15%
  strategicNovelty: number;    // Default weight: 15%
  feasibility: number;         // Default weight: 10%
  marketingRelevance: number;  // Default weight: 5%
  demoImpact: number;          // Default weight: 5%
}

export interface OpportunityWeights {
  businessImpact: number;
  customerImpact: number;
  revenuePotential: number;
  evidenceStrength: number;
  strategicNovelty: number;
  feasibility: number;
  marketingRelevance: number;
  demoImpact: number;
}

export const DEFAULT_OPPORTUNITY_WEIGHTS: OpportunityWeights = {
  businessImpact: 20,
  customerImpact: 15,
  revenuePotential: 15,
  evidenceStrength: 15,
  strategicNovelty: 15,
  feasibility: 10,
  marketingRelevance: 5,
  demoImpact: 5,
};

/**
 * Calculates the weighted score (0-100) for an opportunity using the mandatory 8-factor rubric.
 * Automatically normalizes weights if the user adjusts sliders in the interactive matrix.
 */
export function calculateWeightedOpportunityScore(
  scores: OpportunityCriterionScores,
  weights: OpportunityWeights = DEFAULT_OPPORTUNITY_WEIGHTS
): number {
  const totalWeight =
    weights.businessImpact +
    weights.customerImpact +
    weights.revenuePotential +
    weights.evidenceStrength +
    weights.strategicNovelty +
    weights.feasibility +
    weights.marketingRelevance +
    weights.demoImpact;

  if (totalWeight <= 0) {
    return 0;
  }

  const weightedSum =
    scores.businessImpact * weights.businessImpact +
    scores.customerImpact * weights.customerImpact +
    scores.revenuePotential * weights.revenuePotential +
    scores.evidenceStrength * weights.evidenceStrength +
    scores.strategicNovelty * weights.strategicNovelty +
    scores.feasibility * weights.feasibility +
    scores.marketingRelevance * weights.marketingRelevance +
    scores.demoImpact * weights.demoImpact;

  return Math.round((weightedSum / totalWeight) * 100) / 100;
}

export interface ReevTcoInput {
  dailyCommuteKm: number;
  evPureRangeKm: number; // e.g., 87 km for DFSK E5, 129 km for DFSK E5 Plus, 0 for ICE
  iceFuelLitersPer100Km: number; // e.g., 8.5 L/100km comparable 7-seater ICE
  petrolPriceEgpPerLiter: number; // Simulation benchmark
  electricityPriceEgpPerKwh: number;
  batteryCapacityKwh: number; // 17.52 kWh for E5, 25.3 kWh for E5 Plus
}

export interface ReevTcoResult {
  monthlyPetrolCostIceEgp: number;
  monthlyEnergyCostVehicleEgp: number;
  monthlyNetSavingsEgp: number;
  fiveYearNetSavingsEgp: number;
  evCoverageRatioPct: number;
}

/**
 * Calculates monthly and 5-year energy savings for REEV/Hybrid vs conventional petrol 7-seater.
 */
export function calculateReevFuelOffset(input: ReevTcoInput): ReevTcoResult {
  const dailyKm = Math.max(0, input.dailyCommuteKm);
  const daysPerMonth = 26;
  const monthlyKm = dailyKm * daysPerMonth;

  const monthlyPetrolCostIceEgp = Math.round(
    (monthlyKm / 100) * input.iceFuelLitersPer100Km * input.petrolPriceEgpPerLiter
  );

  if (input.evPureRangeKm <= 0 || input.batteryCapacityKwh <= 0) {
    return {
      monthlyPetrolCostIceEgp,
      monthlyEnergyCostVehicleEgp: monthlyPetrolCostIceEgp,
      monthlyNetSavingsEgp: 0,
      fiveYearNetSavingsEgp: 0,
      evCoverageRatioPct: 0,
    };
  }

  const dailyEvKm = Math.min(dailyKm, input.evPureRangeKm);
  const dailyHybridOverflowKm = Math.max(0, dailyKm - input.evPureRangeKm);

  const kwhPerKm = input.batteryCapacityKwh / input.evPureRangeKm;
  const dailyElectricityCost = dailyEvKm * kwhPerKm * input.electricityPriceEgpPerKwh;
  const dailyOverflowFuelCost =
    (dailyHybridOverflowKm / 100) * (input.iceFuelLitersPer100Km * 0.78) * input.petrolPriceEgpPerLiter;

  const monthlyEnergyCostVehicleEgp = Math.round(
    (dailyElectricityCost + dailyOverflowFuelCost) * daysPerMonth
  );
  const monthlyNetSavingsEgp = Math.max(0, monthlyPetrolCostIceEgp - monthlyEnergyCostVehicleEgp);
  const fiveYearNetSavingsEgp = monthlyNetSavingsEgp * 60;
  const evCoverageRatioPct = dailyKm > 0 ? Math.round((dailyEvKm / dailyKm) * 100) : 100;

  return {
    monthlyPetrolCostIceEgp,
    monthlyEnergyCostVehicleEgp,
    monthlyNetSavingsEgp,
    fiveYearNetSavingsEgp,
    evCoverageRatioPct,
  };
}

export type FinanceRailId =
  | 'adib_murabaha'
  | 'nbd_zero_promo'
  | 'valu_flex'
  | 'idb_mastercard_bank'
  | 'incolease_b2b';

export interface MultiRailInput {
  vehicleOfficialPriceEgp: number;
  promoCashbackEgp: number;
  auaTradeInEquityEgp: number;
  cashDownPaymentEgp: number;
  tenureMonths: number; // 12, 24, 36, 48, 60
  netMonthlyIncomeEgp: number;
  existingMonthlyDebtEgp: number;
  includeLeaderInsurance: boolean; // FRA Reg #71
  monthlyFuelSavingsEgp: number;
}

export interface FinanceRailQuote {
  railId: FinanceRailId;
  railNameAr: string;
  railNameEn: string;
  sourceId: string;
  annualRatePct: number;
  minDownPaymentPct: number;
  requiredDownPaymentEgp: number;
  effectiveCustomerDownPaymentEgp: number;
  financedPrincipalEgp: number;
  monthlyVehicleInstallmentEgp: number;
  leaderInsuranceAnnualEgp: number;
  leaderInsuranceMonthlyEgp: number;
  idbCardRewardsValueEgp: number;
  grossMonthlyPaymentEgp: number;
  netEffectiveMonthlyBurdenEgp: number; // After subtracting REEV monthly fuel savings
  dbrRatioPct: number;
  isDbrCompliant: boolean; // CBE 50% cap (S-047)
  isDownPaymentSufficient: boolean;
  specialPerksAr: string;
  specialPerksEn: string;
}

/**
 * Evaluates all 5 El Tarek financing rails, integrates AUA Trade-In equity & Leader Insurance (#71),
 * and checks Central Bank of Egypt (CBE) 50% Debt-Burden Ratio (DBR) compliance (S-047).
 */
export function calculateMultiRailQuotes(input: MultiRailInput): FinanceRailQuote[] {
  const netVehiclePrice = Math.max(0, input.vehicleOfficialPriceEgp - Math.max(0, input.promoCashbackEgp));
  const totalCustomerEquity = Math.max(0, input.cashDownPaymentEgp) + Math.max(0, input.auaTradeInEquityEgp);
  const safeTenure = Math.max(12, Math.min(84, input.tenureMonths));
  const safeIncome = Math.max(1, input.netMonthlyIncomeEgp);

  // Leader Insurance Brokerage (FRA #71) comprehensive rate: ~2.85% of vehicle value
  const leaderInsuranceAnnualEgp = input.includeLeaderInsurance
    ? Math.round(netVehiclePrice * 0.0285)
    : 0;
  const leaderInsuranceMonthlyEgp = Math.round(leaderInsuranceAnnualEgp / 12);

  const railConfigs: Array<{
    railId: FinanceRailId;
    railNameAr: string;
    railNameEn: string;
    sourceId: string;
    annualRatePct: number;
    minDownPaymentPct: number;
    maxTenureMonths: number;
    idbRewardsMultiplier: number;
    specialPerksAr: string;
    specialPerksEn: string;
  }> = [
    {
      railId: 'idb_mastercard_bank',
      railNameAr: 'تمويل بنك التنمية الصناعية + بطاقة IDB/Mastercard المشتركة',
      railNameEn: 'IDB Auto Finance + Co-Branded IDB/Mastercard (World Elite/Platinum)',
      sourceId: 'S-007 / S-032',
      annualRatePct: 16.5,
      minDownPaymentPct: 20,
      maxTenureMonths: 60,
      idbRewardsMultiplier: 0.03, // 3% cashback/service points on down payment & periodic maintenance
      specialPerksAr: 'كاش باك ونقاط صيانة دورية على المقدم وخدمات ما بعد البيع (شراكة نوفمبر 2026)',
      specialPerksEn: 'Down-payment rewards & service-center installment perks (Nov 2026 protocol)',
    },
    {
      railId: 'adib_murabaha',
      railNameAr: 'مرابحة مصرف أبوظبي الإسلامي (عرض ADIB الترويجي 4.98%)',
      railNameEn: 'ADIB Islamic Murabaha Promo (4.98% Profit Rate / 50% Down)',
      sourceId: 'S-022',
      annualRatePct: 4.98,
      minDownPaymentPct: 50,
      maxTenureMonths: 36,
      idbRewardsMultiplier: 0,
      specialPerksAr: 'معدل ربح 4.98% بدون مصاريف إدارية أو تأمين إجباري (بشرط 50% مقدم و36 شهراً)',
      specialPerksEn: '4.98% flat murabaha, 0% admin fees, no mandatory bank insurance (50% down, 36m)',
    },
    {
      railId: 'valu_flex',
      railNameAr: 'تمويل فاليو السريع (valU Auto — بدون حظر بيع)',
      railNameEn: 'valU Fast-Track Consumer Finance (No Sales Ban, up to 60m)',
      sourceId: 'S-020 / S-031',
      annualRatePct: 18.9,
      minDownPaymentPct: 15,
      maxTenureMonths: 60,
      idbRewardsMultiplier: 0,
      specialPerksAr: 'موافقة فورية بدون حظر بيع على الرخصة وبأقل مستندات وفق ضوابط الرقابة المالية FRA',
      specialPerksEn: 'Instant approval without vehicle sales ban under FRA consumer finance guidelines',
    },
    {
      railId: 'nbd_zero_promo',
      railNameAr: 'عرض بنك الإمارات دبي الوطني (0% فائدة على 50% لمدة 36 شهراً)',
      railNameEn: 'Emirates NBD 0% Interest Promo Campaign Template (50% Down)',
      sourceId: 'S-021',
      annualRatePct: 0,
      minDownPaymentPct: 50,
      maxTenureMonths: 36,
      idbRewardsMultiplier: 0,
      specialPerksAr: '0% فائدة على نصف قيمة السيارة حتى 36 شهراً (قالب عروض الطارق الترويجية)',
      specialPerksEn: '0% interest on 50% financed balance up to 36 months (El Tarek campaign template)',
    },
    {
      railId: 'incolease_b2b',
      railNameAr: 'التأجير التمويلي للشركات عبر Incolease (ذراع المجموعة)',
      railNameEn: 'Incolease Corporate Financial Leasing (B2B Group Subsidiary)',
      sourceId: 'S-018',
      annualRatePct: 15.8,
      minDownPaymentPct: 10,
      maxTenureMonths: 60,
      idbRewardsMultiplier: 0.015,
      specialPerksAr: 'خصم ضريبي كامل للأقساط للشركات والمهن الحرة مع تأمين أسطول عبر Leader #71',
      specialPerksEn: 'Tax-deductible corporate lease payments bundled with Leader (#71) fleet cover',
    },
  ];

  return railConfigs.map((cfg) => {
    const requiredDownPaymentEgp = Math.round(netVehiclePrice * (cfg.minDownPaymentPct / 100));
    const isDownPaymentSufficient = totalCustomerEquity >= requiredDownPaymentEgp;
    const effectiveCustomerDownPaymentEgp = Math.min(
      netVehiclePrice,
      Math.max(totalCustomerEquity, requiredDownPaymentEgp)
    );
    const financedPrincipalEgp = Math.max(0, netVehiclePrice - effectiveCustomerDownPaymentEgp);

    const effectiveTenure = Math.min(safeTenure, cfg.maxTenureMonths);
    const totalInterestEgp =
      financedPrincipalEgp * (cfg.annualRatePct / 100) * (effectiveTenure / 12);
    const monthlyVehicleInstallmentEgp =
      effectiveTenure > 0
        ? Math.round((financedPrincipalEgp + totalInterestEgp) / effectiveTenure)
        : 0;

    const grossMonthlyPaymentEgp = monthlyVehicleInstallmentEgp + leaderInsuranceMonthlyEgp;
    const netEffectiveMonthlyBurdenEgp = Math.max(
      0,
      grossMonthlyPaymentEgp - Math.max(0, input.monthlyFuelSavingsEgp)
    );

    const totalMonthlyDebt = grossMonthlyPaymentEgp + Math.max(0, input.existingMonthlyDebtEgp);
    const dbrRatioPct = Math.round((totalMonthlyDebt / safeIncome) * 1000) / 10;
    const isDbrCompliant = input.netMonthlyIncomeEgp > 0 && dbrRatioPct <= 50.0;

    const idbCardRewardsValueEgp = Math.round(
      effectiveCustomerDownPaymentEgp * cfg.idbRewardsMultiplier
    );

    return {
      railId: cfg.railId,
      railNameAr: cfg.railNameAr,
      railNameEn: cfg.railNameEn,
      sourceId: cfg.sourceId,
      annualRatePct: cfg.annualRatePct,
      minDownPaymentPct: cfg.minDownPaymentPct,
      requiredDownPaymentEgp,
      effectiveCustomerDownPaymentEgp,
      financedPrincipalEgp,
      monthlyVehicleInstallmentEgp,
      leaderInsuranceAnnualEgp,
      leaderInsuranceMonthlyEgp,
      idbCardRewardsValueEgp,
      grossMonthlyPaymentEgp,
      netEffectiveMonthlyBurdenEgp,
      dbrRatioPct,
      isDbrCompliant,
      isDownPaymentSufficient,
      specialPerksAr: cfg.specialPerksAr,
      specialPerksEn: cfg.specialPerksEn,
    };
  });
}

export interface DynamicValueModelInput {
  eligibleMonthlyOpportunities: number; // e.g., digital + 19850 inquiries
  improvementRatePct: number;           // e.g., 3.5% conversion lift
  valuePerOutcomeEgp: number;           // e.g., gross margin per vehicle
  verifiedLostOpportunities: number;    // e.g., leaked/cancelled bookings due to price/PDI friction
  recoverableSharePct: number;          // e.g., 35% recoverable via Deal-Lock & 24-pt PDI
  crossSellAttachLiftPct: number;       // e.g., +25% Leader Insurance #71 + IDB Card + AUA attach
  crossSellValuePerDealEgp: number;     // e.g., 14,500 EGP commission/margin per bundled deal
}

export interface DynamicValueModelOutput {
  potentialConversionValueEgp: number;
  recoveredOpportunitiesCount: number;
  recoveredOpportunitiesValueEgp: number;
  crossGroupBundleValueEgp: number;
  totalMonthlyPotentialValueEgp: number;
  totalAnnualizedPotentialValueEgp: number;
  baselineStatus: 'Baseline: Not Available';
  simulationDisclaimer: 'SIMULATED DATA — FOR CONCEPT DEMONSTRATION ONLY';
}

/**
 * Implements the mandatory Value Model equations:
 * 1) Potential Value = Eligible Opportunities × Improvement Rate × Value per Successful Outcome
 * 2) Recovered Opportunities = Number of Verified Lost Opportunities × Recoverable Share
 */
export function calculateDynamicValueModel(
  input: DynamicValueModelInput
): DynamicValueModelOutput {
  const eligible = Math.max(0, input.eligibleMonthlyOpportunities);
  const impRate = Math.max(0, Math.min(100, input.improvementRatePct)) / 100;
  const outcomeVal = Math.max(0, input.valuePerOutcomeEgp);

  // Equation 1: Potential Value = Eligible Opportunities * Improvement Rate * Value per Successful Outcome
  const incrementalDeals = eligible * impRate;
  const potentialConversionValueEgp = Math.round(incrementalDeals * outcomeVal);

  // Equation 2: Recovered Opportunities = Number of Verified Lost Opportunities * Recoverable Share
  const lostOpps = Math.max(0, input.verifiedLostOpportunities);
  const recShare = Math.max(0, Math.min(100, input.recoverableSharePct)) / 100;
  const recoveredOpportunitiesCount = Math.round(lostOpps * recShare * 10) / 10;
  const recoveredOpportunitiesValueEgp = Math.round(recoveredOpportunitiesCount * outcomeVal);

  // Cross-Group Bundle Value (Leader Insurance #71 + AUA Trade-in + IDB Co-branded card)
  const attachLift = Math.max(0, Math.min(100, input.crossSellAttachLiftPct)) / 100;
  const totalSavedOrIncrementalDeals = incrementalDeals + recoveredOpportunitiesCount;
  const crossGroupBundleValueEgp = Math.round(
    totalSavedOrIncrementalDeals * (1 + attachLift) * Math.max(0, input.crossSellValuePerDealEgp)
  );

  const totalMonthlyPotentialValueEgp =
    potentialConversionValueEgp + recoveredOpportunitiesValueEgp + crossGroupBundleValueEgp;

  return {
    potentialConversionValueEgp,
    recoveredOpportunitiesCount,
    recoveredOpportunitiesValueEgp,
    crossGroupBundleValueEgp,
    totalMonthlyPotentialValueEgp,
    totalAnnualizedPotentialValueEgp: totalMonthlyPotentialValueEgp * 12,
    baselineStatus: 'Baseline: Not Available',
    simulationDisclaimer: 'SIMULATED DATA — FOR CONCEPT DEMONSTRATION ONLY',
  };
}

export interface FiveYearTcoInput {
  officialPriceEgp: number;
  cashbackPromoEgp: number;
  powertrain: 'REEV' | 'E-POWER' | 'ICE';
  evRangeKm: number;
  batteryKwh: number;
  iceFuelLPer100Km: number;
  dailyCommuteKm: number;
  hasFourYearFreeMaintenance: boolean;
}

export interface FiveYearTcoOutput {
  netPurchasePriceEgp: number;
  fiveYearEnergyCostEgp: number;
  fiveYearEnergySavingsVsIceEgp: number;
  fiveYearMaintenanceCostEgp: number;
  estimatedFiveYearResaleValueEgp: number;
  resaleRetentionPct: number;
  netFiveYearOwnershipCostEgp: number;
  effectiveMonthlyOwnershipCostEgp: number;
}

/**
 * Calculates a 5-year (60-month) Total Cost of Ownership (TCO) and resale retention profile
 * for side-by-side vehicle comparison.
 */
export function calculateVehicleFiveYearTco(input: FiveYearTcoInput): FiveYearTcoOutput {
  const netPurchasePriceEgp = Math.max(
    0,
    input.officialPriceEgp - Math.max(0, input.cashbackPromoEgp)
  );

  const reev = calculateReevFuelOffset({
    dailyCommuteKm: input.dailyCommuteKm,
    evPureRangeKm: input.evRangeKm,
    iceFuelLitersPer100Km: input.iceFuelLPer100Km,
    petrolPriceEgpPerLiter: 17.25,
    electricityPriceEgpPerKwh: 2.15,
    batteryCapacityKwh: input.batteryKwh,
  });

  const fiveYearEnergyCostEgp = reev.monthlyEnergyCostVehicleEgp * 60;
  const fiveYearEnergySavingsVsIceEgp = reev.fiveYearNetSavingsEgp;

  // 5-year periodic maintenance cost (DFSK REEV models include 4Y/60k km free maintenance, only year 5 paid)
  const fiveYearMaintenanceCostEgp = input.hasFourYearFreeMaintenance ? 7400 : 48500;

  // Resale retention after 5 years (7-year warranty REEV/e-POWER holds ~72%, ICE holds ~67%)
  const resaleRetentionPct =
    input.powertrain === 'REEV' ? 73 : input.powertrain === 'E-POWER' ? 71 : 67;
  const estimatedFiveYearResaleValueEgp = Math.round(
    netPurchasePriceEgp * (resaleRetentionPct / 100)
  );

  const netFiveYearOwnershipCostEgp = Math.max(
    0,
    netPurchasePriceEgp +
      fiveYearEnergyCostEgp +
      fiveYearMaintenanceCostEgp -
      estimatedFiveYearResaleValueEgp
  );

  return {
    netPurchasePriceEgp,
    fiveYearEnergyCostEgp,
    fiveYearEnergySavingsVsIceEgp,
    fiveYearMaintenanceCostEgp,
    estimatedFiveYearResaleValueEgp,
    resaleRetentionPct,
    netFiveYearOwnershipCostEgp,
    effectiveMonthlyOwnershipCostEgp: Math.round(netFiveYearOwnershipCostEgp / 60),
  };
}

