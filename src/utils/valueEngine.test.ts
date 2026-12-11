import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateWeightedOpportunityScore,
  calculateReevFuelOffset,
  calculateMultiRailQuotes,
  calculateDynamicValueModel,
  calculateVehicleFiveYearTco,
  DEFAULT_OPPORTUNITY_WEIGHTS,
} from './valueEngine.ts';

describe('El Tarek Value & Opportunity Engine Pure Logic Tests', () => {
  it('calculates 5-Year Total Cost of Ownership (TCO) and shows REEV advantage over ICE', () => {
    const reevTco = calculateVehicleFiveYearTco({
      officialPriceEgp: 1294900,
      cashbackPromoEgp: 0,
      powertrain: 'REEV',
      evRangeKm: 87,
      batteryKwh: 17.52,
      iceFuelLPer100Km: 8.8,
      dailyCommuteKm: 75,
      hasFourYearFreeMaintenance: true,
    });
    const iceTco = calculateVehicleFiveYearTco({
      officialPriceEgp: 1388900,
      cashbackPromoEgp: 25000,
      powertrain: 'ICE',
      evRangeKm: 0,
      batteryKwh: 0,
      iceFuelLPer100Km: 8.5,
      dailyCommuteKm: 75,
      hasFourYearFreeMaintenance: false,
    });
    assert.ok(
      reevTco.fiveYearEnergyCostEgp < iceTco.fiveYearEnergyCostEgp,
      'REEV 5-year energy cost must be lower than comparable ICE'
    );
    assert.ok(
      reevTco.fiveYearMaintenanceCostEgp < iceTco.fiveYearMaintenanceCostEgp,
      '4Y free maintenance must reduce 5-year maintenance cost'
    );
    assert.ok(reevTco.netFiveYearOwnershipCostEgp > 0);
  });

  it('calculates exact weighted opportunity score using the mandatory 8-factor rubric', () => {
    const score = calculateWeightedOpportunityScore({
      businessImpact: 96,      // * 20 = 1920
      customerImpact: 95,      // * 15 = 1425
      revenuePotential: 94,    // * 15 = 1410
      evidenceStrength: 95,    // * 15 = 1425
      strategicNovelty: 92,    // * 15 = 1380
      feasibility: 85,         // * 10 = 850
      marketingRelevance: 98,  // * 5  = 490
      demoImpact: 98,          // * 5  = 490
    });
    // Total = 9390 / 100 = 93.9
    assert.equal(score, 93.9);
  });

  it('handles zero total weights gracefully without NaN', () => {
    const score = calculateWeightedOpportunityScore(
      {
        businessImpact: 90,
        customerImpact: 90,
        revenuePotential: 90,
        evidenceStrength: 90,
        strategicNovelty: 90,
        feasibility: 90,
        marketingRelevance: 90,
        demoImpact: 90,
      },
      {
        businessImpact: 0,
        customerImpact: 0,
        revenuePotential: 0,
        evidenceStrength: 0,
        strategicNovelty: 0,
        feasibility: 0,
        marketingRelevance: 0,
        demoImpact: 0,
      }
    );
    assert.equal(score, 0);
  });

  it('calculates DFSK E5 REEV monthly and 5-year fuel offset vs petrol SUV', () => {
    const res = calculateReevFuelOffset({
      dailyCommuteKm: 80,
      evPureRangeKm: 87, // DFSK E5 pure electric range (S-009)
      iceFuelLitersPer100Km: 9.0,
      petrolPriceEgpPerLiter: 17.5,
      electricityPriceEgpPerKwh: 1.95,
      batteryCapacityKwh: 17.52,
    });
    assert.equal(res.evCoverageRatioPct, 100);
    assert.ok(res.monthlyNetSavingsEgp > 2000, 'Expected significant monthly savings on 80km daily EV commute');
    assert.equal(res.fiveYearNetSavingsEgp, res.monthlyNetSavingsEgp * 60);
  });

  it('enforces CBE 50% Debt-Burden Ratio (DBR) guardrail and AUA Trade-In offset across 5 rails', () => {
    const quotes = calculateMultiRailQuotes({
      vehicleOfficialPriceEgp: 1294900, // DFSK E5 2027 official price (S-023/S-024)
      promoCashbackEgp: 0,
      auaTradeInEquityEgp: 450000,
      cashDownPaymentEgp: 200000, // Total equity = 650,000 EGP (>50%)
      tenureMonths: 36,
      netMonthlyIncomeEgp: 55000,
      existingMonthlyDebtEgp: 2000,
      includeLeaderInsurance: true,
      monthlyFuelSavingsEgp: 2400,
    });

    assert.equal(quotes.length, 5);
    const adib = quotes.find((q) => q.railId === 'adib_murabaha')!;
    assert.equal(adib.isDownPaymentSufficient, true);
    assert.equal(adib.financedPrincipalEgp, 1294900 - 650000);
    assert.ok(adib.leaderInsuranceAnnualEgp > 0, 'Leader Insurance (#71) should be bundled');
    assert.equal(adib.isDbrCompliant, true, 'DBR should be under 50% for 55,000 EGP monthly income');

    // Now test DBR violation when income is too low
    const lowIncomeQuotes = calculateMultiRailQuotes({
      vehicleOfficialPriceEgp: 1294900,
      promoCashbackEgp: 0,
      auaTradeInEquityEgp: 0,
      cashDownPaymentEgp: 260000,
      tenureMonths: 36,
      netMonthlyIncomeEgp: 30000,
      existingMonthlyDebtEgp: 5000,
      includeLeaderInsurance: true,
      monthlyFuelSavingsEgp: 2400,
    });
    const idbLow = lowIncomeQuotes.find((q) => q.railId === 'idb_mastercard_bank')!;
    assert.equal(idbLow.isDbrCompliant, false, 'DBR must flag non-compliance when total debt > 50% of income');
  });

  it('calculates Dynamic Value Model equations and preserves Baseline: Not Available status', () => {
    const model = calculateDynamicValueModel({
      eligibleMonthlyOpportunities: 2000,
      improvementRatePct: 3.5, // 70 incremental deals
      valuePerOutcomeEgp: 45000, // 3,150,000 EGP
      verifiedLostOpportunities: 40,
      recoverableSharePct: 35, // 14 recovered deals -> 630,000 EGP
      crossSellAttachLiftPct: 25,
      crossSellValuePerDealEgp: 14500,
    });

    assert.equal(model.potentialConversionValueEgp, 3150000);
    assert.equal(model.recoveredOpportunitiesCount, 14);
    assert.equal(model.recoveredOpportunitiesValueEgp, 630000);
    assert.equal(model.baselineStatus, 'Baseline: Not Available');
    assert.equal(model.simulationDisclaimer, 'SIMULATED DATA — FOR CONCEPT DEMONSTRATION ONLY');
    assert.equal(model.totalAnnualizedPotentialValueEgp, model.totalMonthlyPotentialValueEgp * 12);
  });
});
