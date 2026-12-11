import test from 'node:test';
import assert from 'node:assert/strict';
import { EXPANDED_VEHICLES_CATALOG, INITIAL_PLATFORM_TICKETS } from '../data/eltarekOperationsData';
import { calculateMultiRailQuotes } from './valueEngine';
import {
  solveDbrDealRescue,
  calculateB2bFleetTco,
  evaluateServiceToSalesUpgrade,
  parseUtmFromSearch,
  detectBranchAttachRateAnomalies,
  generateOperationalAgentActions,
  UnifiedDealJacket,
} from './enterpriseEngine';

test('F-04 solveDbrDealRescue produces compliant rescue options when DBR exceeds 50%', () => {
  const jeep = EXPANDED_VEHICLES_CATALOG.find((v) => v.id === 'jeep-grand-cherokee-l')!;
  const quotes = calculateMultiRailQuotes({
    vehicleOfficialPriceEgp: jeep.officialPriceEgp,
    promoCashbackEgp: jeep.cashbackPromoEgp,
    auaTradeInEquityEgp: 0,
    cashDownPaymentEgp: 400000,
    tenureMonths: 36,
    netMonthlyIncomeEgp: 55000,
    existingMonthlyDebtEgp: 0,
    includeLeaderInsurance: true,
    monthlyFuelSavingsEgp: 0,
  });

  const brokenQuote = quotes.find((q) => q.railId === 'idb_mastercard_bank')!;
  assert.equal(brokenQuote.isDbrCompliant, false);

  const rescue = solveDbrDealRescue({
    selectedVehicle: jeep,
    catalog: EXPANDED_VEHICLES_CATALOG,
    currentQuote: brokenQuote,
    netMonthlyIncomeEgp: 55000,
    cashDownPaymentEgp: 400000,
    auaTradeInEquityEgp: 0,
    tenureMonths: 36,
    includeLeaderInsurance: true,
    dailyCommuteKm: 75,
  });

  assert.equal(rescue.needsRescue, true);
  assert.ok(rescue.options.length >= 1, 'Should produce at least one compliant rescue plan');
  for (const opt of rescue.options) {
    assert.equal(opt.isFullyCompliant, true);
    assert.ok(opt.resultingDbrPct <= 50.0, `Expected DBR <= 50%, got ${opt.resultingDbrPct}`);
  }
});

test('F-04 solveDbrDealRescue returns needsRescue=false when quote is already compliant', () => {
  const dfsk = EXPANDED_VEHICLES_CATALOG[0];
  const quotes = calculateMultiRailQuotes({
    vehicleOfficialPriceEgp: dfsk.officialPriceEgp,
    promoCashbackEgp: dfsk.cashbackPromoEgp,
    auaTradeInEquityEgp: 420000,
    cashDownPaymentEgp: 300000,
    tenureMonths: 60,
    netMonthlyIncomeEgp: 90000,
    existingMonthlyDebtEgp: 0,
    includeLeaderInsurance: true,
    monthlyFuelSavingsEgp: 3500,
  });
  const idbQuote = quotes.find((q) => q.railId === 'idb_mastercard_bank')!;
  assert.equal(idbQuote.isDbrCompliant, true);
  assert.equal(idbQuote.isDownPaymentSufficient, true);

  const rescue = solveDbrDealRescue({
    selectedVehicle: dfsk,
    catalog: EXPANDED_VEHICLES_CATALOG,
    currentQuote: idbQuote,
    netMonthlyIncomeEgp: 90000,
    cashDownPaymentEgp: 300000,
    auaTradeInEquityEgp: 420000,
    tenureMonths: 60,
    includeLeaderInsurance: true,
    dailyCommuteKm: 75,
  });

  assert.equal(rescue.needsRescue, false);
  assert.equal(rescue.options.length, 0);
});

test('F-11 calculateB2bFleetTco computes 22.5% tax shield and REEV fleet fuel savings accurately', () => {
  const dfsk = EXPANDED_VEHICLES_CATALOG[0];
  const res = calculateB2bFleetTco({
    vehicle: dfsk,
    fleetUnits: 10,
    leaseMonths: 48,
    includeLeaderFleetInsurance: true,
    avgDailyFleetKmPerCar: 90,
  });

  assert.equal(res.fleetDiscountPct, 4.5);
  assert.ok(res.corporateTaxShield225Egp > 1000000);
  assert.ok(res.fiveYearReevFleetFuelSavingsEgp > 1200000);
  assert.ok(res.netCashPreservedUpfrontEgp > 8000000);
  assert.ok(res.netAfterTaxLeaseCostEgp < res.totalLeaseGrossOutflowEgp);
});

test('F-09 evaluateServiceToSalesUpgrade triggers intercept above 35,000 EGP repair bill', () => {
  const triggered = evaluateServiceToSalesUpgrade({
    currentVehicleLabel: 'Nissan Qashqai',
    currentVehicleYear: 2019,
    estimatedMarketValueEgp: 850000,
    repairEstimateEgp: 65000,
    targetUpgradeVehiclePriceEgp: 1294900,
  });
  assert.equal(triggered.shouldTriggerIntercept, true);
  assert.ok(triggered.auaInstantBuyoutCreditEgp > 700000);
  assert.ok(triggered.estimatedUpgradeMonthly60mEgp > 0);

  const routine = evaluateServiceToSalesUpgrade({
    currentVehicleLabel: 'Nissan Sunny',
    currentVehicleYear: 2023,
    estimatedMarketValueEgp: 680000,
    repairEstimateEgp: 5400,
    targetUpgradeVehiclePriceEgp: 1294900,
  });
  assert.equal(routine.shouldTriggerIntercept, false);
});

test('F-03 parseUtmFromSearch extracts query parameters and falls back cleanly', () => {
  const parsed = parseUtmFromSearch('?utm_source=google_search&utm_medium=cpc&utm_campaign=jeep_cashback');
  assert.equal(parsed.utmSource, 'google_search');
  assert.equal(parsed.utmMedium, 'cpc');
  assert.equal(parsed.utmCampaign, 'jeep_cashback');

  const fallback = parseUtmFromSearch('');
  assert.equal(fallback.utmSource, 'meta_ads_egypt');
});

test('F-10 detectBranchAttachRateAnomalies & 6 Operational AI Agents produce complete actionable queue', () => {
  const anomalies = detectBranchAttachRateAnomalies([
    {
      branchId: 'BR-13',
      branchNameAr: 'مجمع القطامية',
      branchNameEn: 'Katameya Hub',
      sla15mCompliancePct: 94,
      leaderInsuranceAttachPct: 72,
      auaTradeInAttachPct: 38,
      idbCardAttachPct: 55,
    },
    {
      branchId: 'BR-12',
      branchNameAr: 'مول العرب',
      branchNameEn: 'Mall of Arabia',
      sla15mCompliancePct: 68,
      leaderInsuranceAttachPct: 39,
      auaTradeInAttachPct: 16,
      idbCardAttachPct: 28,
    },
  ]);

  assert.equal(anomalies[0].severity, 'HEALTHY');
  assert.equal(anomalies[1].severity, 'CRITICAL');

  const jackets: UnifiedDealJacket[] = [
    {
      ticketId: 'TP-2026-8492',
      customerName: 'م. أحمد محمود',
      customerPhone: '01092847165',
      vehicleId: 'dfsk-e5-2027',
      vehicleNameAr: 'DFSK E5 REEV',
      vehicleNameEn: 'DFSK E5 REEV',
      branchId: 'BR-13',
      branchNameAr: 'مجمع القطامية',
      branchNameEn: 'Katameya Hub',
      amountEgp: 1294900,
      utmSource: 'meta_ads_egypt',
      utmCampaign: 'dfsk_e5_reev_zero_markup_2027',
      slaElapsedMinutes: 18,
      assignedRep: 'أ. كريم سامي',
      disposition: 'OPEN_QUALIFYING',
      tracks: {
        allocationLocked: true,
        auaTradeInVerified: true,
        leaderInsuranceBound: false,
        fiBankApproved: false,
        pdi24Signed: false,
      },
    },
  ];

  const proposals = generateOperationalAgentActions({
    tickets: INITIAL_PLATFORM_TICKETS,
    dealJackets: jackets,
    lostDemandSignals: [],
    branchAnomalies: anomalies,
  });

  assert.equal(proposals.length, 6, 'All 6 operational AI agents should emit a live proposal');
});
