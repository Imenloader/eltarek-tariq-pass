import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Zap,
  Calculator,
  FileCheck2,
  AlertTriangle,
  CheckCircle2,
  Car,
  ArrowLeftRight,
  Lock,
  Clock,
  MapPin,
  Columns3,
  Check,
  Palette,
  CalendarCheck,
  Sparkles,
  Award,
  Printer,
  Bookmark,
  Plus,
  X,
  TrendingUp,
} from 'lucide-react';
import {
  PDI_24_CHECKLIST,
  VehicleModel,
} from '../data/eltarekIntelligence';
import {
  EXPANDED_VEHICLES_CATALOG,
  LivePlatformTicket,
} from '../data/eltarekOperationsData';
import {
  calculateReevFuelOffset,
  calculateMultiRailQuotes,
  calculateVehicleFiveYearTco,
  FinanceRailId,
} from '../utils/valueEngine';
import {
  solveDbrDealRescue,
  DealRescueOption,
  LostDemandSignal,
} from '../utils/enterpriseEngine';
import { withBase } from '../utils/assetUrl';

interface TariqPassDemoProps {
  lang: 'ar' | 'en';
  managementMode?: boolean;
  vehiclesCatalog?: VehicleModel[];
  onNavigateToMatrix?: () => void;
  onNavigateToTradeIn?: () => void;
  onOpenWebsiteComparison?: () => void;
  externalSelectedVehicleId?: string;
  externalTradeInEquityEgp?: number;
  externalTradeInLabel?: string;
  onCreateTicket?: (ticket: LivePlatformTicket) => void;
  onLogLostDemand?: (signal: LostDemandSignal) => void;
  /** Showcase tour: force the active step (1-3). null/undefined = user-controlled. */
  tourStepOverride?: 1 | 2 | 3 | null;
  /** Showcase tour: force the comparator open/closed. null/undefined = user-controlled. */
  tourComparatorOverride?: boolean | null;
  /** Showcase tour: force brand filter. null/undefined = user-controlled. */
  tourBrandFilterOverride?: string | null;
  /** Showcase tour: force selected vehicle id. null/undefined = user-controlled. */
  tourSelectedVehicleOverride?: string | null;
  /** Optional state mirrors so the Showcase can snapshot the user's pre-tour view. */
  onActiveStepChange?: (step: 1 | 2 | 3) => void;
  onComparatorOpenChange?: (open: boolean) => void;
  onBrandFilterChange?: (filter: string) => void;
  onSelectedVehicleChange?: (vehicleId: string) => void;
}

export const VEHICLE_STUDIO_IMAGES: Record<string, string> = {
  'dfsk-e5-2027': withBase('/src/assets/images/dfsk_e5_plus_reev_studio_1796775678509.jpg'),
  'dfsk-e5-plus-2027': withBase('/src/assets/images/dfsk_e5_plus_reev_studio_1796775678509.jpg'),
  'dfsk-600-2026': withBase('/src/assets/images/peugeot_5008_gt_studio_1796783455566.jpg'),
  'nissan-xtrail-epower': withBase('/src/assets/images/nissan_xtrail_epower_studio_1796783454241.jpg'),
  'nissan-sunny-2026': withBase('/src/assets/images/nissan_xtrail_epower_studio_1796783454241.jpg'),
  'jeep-grand-cherokee-l': withBase('/src/assets/images/jeep_grand_cherokee_studio_1796783455824.jpg'),
  'gac-emkoo-2026': withBase('/src/assets/images/peugeot_5008_gt_studio_1796783455566.jpg'),
  'renault-austral-2026': withBase('/src/assets/images/nissan_xtrail_epower_studio_1796783454241.jpg'),
  'peugeot-5008-gt': withBase('/src/assets/images/peugeot_5008_gt_studio_1796783455566.jpg'),
};

const EXTERIOR_FINISHES = [
  {
    id: 'obsidian',
    ar: 'أسود أوبسيديان ميتاليك',
    en: 'Obsidian Metallic Black',
    hex: '#141821',
  },
  {
    id: 'eltarek_crimson',
    ar: 'أحمر الطارق الملكي',
    en: 'El Tarek Royal Crimson',
    hex: '#AE383C',
  },
  {
    id: 'dfsk_teal',
    ar: 'تركواز REEV الكهربائي',
    en: 'DFSK Electric Teal',
    hex: '#16A3AF',
  },
  {
    id: 'pearl_white',
    ar: 'أبيض لؤلؤي كريستال',
    en: 'Crystal Pearl White',
    hex: '#F3F5F8',
  },
  {
    id: 'titanium',
    ar: 'فضي تيتانيوم شامبين',
    en: 'Titanium Champagne Silver',
    hex: '#A8B0BC',
  },
];

/** Keyboard activation (Enter / Space) for non-<button> interactive cards; ignores events bubbling from nested controls. */
const onActivateKey =
  (action: () => void) =>
  (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

/** Deterministic 64x64 SVG QR-style verification stamp (no external calls). */
const PassportQrStamp: React.FC<{ seed: string }> = ({ seed }) => {
  const cells = useMemo(() => {
    const N = 16;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    const rand = () => {
      h ^= h << 13;
      h >>>= 0;
      h ^= h >>> 17;
      h ^= h << 5;
      h >>>= 0;
      return h / 4294967296;
    };
    const inFinder = (x: number, y: number) =>
      (x < 6 && y < 6) || (x > N - 7 && y < 6) || (x < 6 && y > N - 7);
    const out: Array<[number, number]> = [];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (inFinder(x, y)) continue;
        if (rand() > 0.5) out.push([x, y]);
      }
    }
    return out;
  }, [seed]);

  const finder = (ox: number, oy: number) => (
    <g key={`${ox}-${oy}`}>
      <rect x={ox * 4} y={oy * 4} width={20} height={20} fill="#111" />
      <rect x={ox * 4 + 4} y={oy * 4 + 4} width={12} height={12} fill="#fff" />
      <rect x={ox * 4 + 8} y={oy * 4 + 8} width={4} height={4} fill="#111" />
    </g>
  );

  return (
    <svg
      width={64}
      height={64}
      viewBox="0 0 64 64"
      role="img"
      aria-label="TARIQ PASS verification stamp"
      className="shrink-0 rounded-md bg-white p-0.5"
      shapeRendering="crispEdges"
    >
      <rect width={64} height={64} fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * 4} y={y * 4} width={4} height={4} fill="#111" />
      ))}
      {finder(0, 0)}
      {finder(11, 0)}
      {finder(0, 11)}
    </svg>
  );
};

type ComparatorPriority = 'tco' | 'installment' | 'ev_savings' | 'performance';
type LifestyleFilter = 'ALL' | 'FAMILY_7' | 'HYBRID_EV' | 'BUDGET' | 'PREMIUM_SUV';

export const TariqPassDemo: React.FC<TariqPassDemoProps> = ({
  lang,
  managementMode = false,
  vehiclesCatalog,
  onNavigateToTradeIn,
  onOpenWebsiteComparison,
  externalSelectedVehicleId,
  externalTradeInEquityEgp,
  externalTradeInLabel,
  onCreateTicket,
  onLogLostDemand,
  tourStepOverride = null,
  tourComparatorOverride = null,
  tourBrandFilterOverride = null,
  tourSelectedVehicleOverride = null,
  onActiveStepChange,
  onComparatorOpenChange,
  onBrandFilterChange,
  onSelectedVehicleChange,
}) => {
  const isAr = lang === 'ar';
  const catalog =
    vehiclesCatalog && vehiclesCatalog.length > 0
      ? vehiclesCatalog
      : EXPANDED_VEHICLES_CATALOG;
  const comparatorSectionRef = useRef<HTMLElement | null>(null);
  const [rescueAppliedMessage, setRescueAppliedMessage] = useState<string | null>(null);

  // Step & Persona State
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [viewPersona, setViewPersona] = useState<'customer' | 'showroom'>('customer');
  const [brandFilter, setBrandFilter] = useState<string>('ALL');
  const [lifestyleFilter, setLifestyleFilter] = useState<LifestyleFilter>('ALL');

  // Upgraded World-Class 4-Car Comparator Engine State
  const [showComparator, setShowComparator] = useState<boolean>(false);
  const [comparedIds, setComparedIds] = useState<string[]>([
    'dfsk-e5-2027',
    'dfsk-e5-plus-2027',
    'nissan-xtrail-epower',
  ]);
  const [highlightDifferencesOnly, setHighlightDifferencesOnly] = useState<boolean>(false);
  const [comparatorPriority, setComparatorPriority] = useState<ComparatorPriority>('tco');

  // Saved Garage State
  const [savedGarageIds, setSavedGarageIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('eltarek_saved_garage');
      return raw ? JSON.parse(raw) : ['dfsk-e5-2027'];
    } catch {
      return ['dfsk-e5-2027'];
    }
  });

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    catalog[0].id
  );
  const [dailyCommuteKm, setDailyCommuteKm] = useState<number>(75);
  const [selectedBranchId, setSelectedBranchId] = useState<string>('BR-13');

  // Modernized Studio Configurator & VIP Test-Drive State
  const [selectedColorId, setSelectedColorId] = useState<string>('obsidian');
  const [includeHomeWallbox, setIncludeHomeWallbox] = useState<boolean>(false);
  const [includeCeramicProtection, setIncludeCeramicProtection] = useState<boolean>(false);
  const [testDriveMode, setTestDriveMode] = useState<'showroom' | 'doorstep'>('showroom');
  const [testDriveDate, setTestDriveDate] = useState<string>('غداً · 11:00 صباحاً');
  const [testDriveBookedCode, setTestDriveBookedCode] = useState<string | null>(null);

  // Step 2: Cross-Group Deal Structuring State
  const [monthlyIncomeEgp, setMonthlyIncomeEgp] = useState<number>(65000);
  const [cashDownPaymentEgp, setCashDownPaymentEgp] = useState<number>(300000);
  const [useAuaTradeIn, setUseAuaTradeIn] = useState<boolean>(true);
  const [auaTradeInValueEgp, setAuaTradeInValueEgp] = useState<number>(420000);
  const [tenureMonths, setTenureMonths] = useState<number>(48);
  const [includeLeaderInsurance, setIncludeLeaderInsurance] = useState<boolean>(true);
  const [selectedRailId, setSelectedRailId] = useState<FinanceRailId>('idb_mastercard_bank');

  // Showcase tour controlled overrides. The parent forces a value by changing the prop
  // (applied once per change, so the user stays free to navigate afterwards). On tour exit the
  // parent passes the pre-tour snapshot value and then clears the override back to null.
  useEffect(() => {
    if (tourStepOverride) setActiveStep(tourStepOverride);
  }, [tourStepOverride]);

  useEffect(() => {
    if (tourComparatorOverride !== null && tourComparatorOverride !== undefined) {
      setShowComparator(tourComparatorOverride);
    }
  }, [tourComparatorOverride]);

  useEffect(() => {
    if (tourBrandFilterOverride) {
      setBrandFilter(tourBrandFilterOverride);
      setLifestyleFilter('ALL');
    }
  }, [tourBrandFilterOverride]);

  useEffect(() => {
    if (tourSelectedVehicleOverride) {
      setSelectedVehicleId(tourSelectedVehicleOverride);
    }
  }, [tourSelectedVehicleOverride]);

  // Report live UI state upward so the Showcase can snapshot/restore it accurately.
  useEffect(() => {
    onActiveStepChange?.(activeStep);
  }, [activeStep, onActiveStepChange]);

  useEffect(() => {
    onComparatorOpenChange?.(showComparator);
  }, [showComparator, onComparatorOpenChange]);

  useEffect(() => {
    onBrandFilterChange?.(brandFilter);
  }, [brandFilter, onBrandFilterChange]);

  useEffect(() => {
    onSelectedVehicleChange?.(selectedVehicleId);
  }, [selectedVehicleId, onSelectedVehicleChange]);

  useEffect(() => {
    if (externalSelectedVehicleId) {
      setSelectedVehicleId(externalSelectedVehicleId);
      setActiveStep(1);
    }
  }, [externalSelectedVehicleId]);

  useEffect(() => {
    if (externalTradeInEquityEgp && externalTradeInEquityEgp > 0) {
      setUseAuaTradeIn(true);
      setAuaTradeInValueEgp(externalTradeInEquityEgp);
    }
  }, [externalTradeInEquityEgp]);

  useEffect(() => {
    try {
      window.localStorage.setItem('eltarek_saved_garage', JSON.stringify(savedGarageIds));
    } catch {
      // ignore storage errors
    }
  }, [savedGarageIds]);

  const toggleSaveToGarage = (id: string) => {
    setSavedGarageIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openAndScrollToComparator = () => {
    setShowComparator(true);
    window.setTimeout(() => {
      comparatorSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const filteredCatalog = useMemo(() => {
    let base = catalog;
    if (brandFilter === 'GARAGE') {
      base = base.filter((v) => savedGarageIds.includes(v.id));
    } else if (brandFilter === 'DFSK') {
      base = base.filter((v) => v.brand.includes('DFSK'));
    } else if (brandFilter === 'NISSAN') {
      base = base.filter((v) => v.brand.includes('Nissan'));
    } else if (brandFilter === 'JEEP') {
      base = base.filter((v) => v.brand.includes('Jeep'));
    } else if (brandFilter === 'OTHER') {
      base = base.filter(
        (v) =>
          !v.brand.includes('DFSK') &&
          !v.brand.includes('Nissan') &&
          !v.brand.includes('Jeep')
      );
    }

    if (lifestyleFilter === 'FAMILY_7') {
      base = base.filter((v) => v.seats >= 7);
    } else if (lifestyleFilter === 'HYBRID_EV') {
      base = base.filter(
        (v) =>
          v.evRangeKm > 0 ||
          v.powertrain === 'REEV' ||
          v.powertrain === 'E-POWER' ||
          v.id.includes('austral')
      );
    } else if (lifestyleFilter === 'BUDGET') {
      base = base.filter((v) => v.officialPriceEgp <= 1400000);
    } else if (lifestyleFilter === 'PREMIUM_SUV') {
      base = base.filter((v) => v.officialPriceEgp > 1600000);
    }

    return base;
  }, [brandFilter, lifestyleFilter, savedGarageIds, catalog]);

  const toggleCompareVehicle = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleInstantCompareVehicle = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
    openAndScrollToComparator();
  };

  const handleChangeComparatorSlot = (slotIdx: number, newVehicleId: string) => {
    setComparedIds((prev) => {
      const next = [...prev];
      next[slotIdx] = newVehicleId;
      return next;
    });
  };

  const handleAddComparatorSlot = (specificId?: string) => {
    if (comparedIds.length >= 4) return;
    if (specificId && !comparedIds.includes(specificId)) {
      setComparedIds((prev) => [...prev, specificId]);
      return;
    }
    const candidate = catalog.find((v) => !comparedIds.includes(v.id));
    if (candidate) {
      setComparedIds((prev) => [...prev, candidate.id]);
    }
  };

  const handleRemoveComparatorSlot = (slotIdx: number) => {
    if (comparedIds.length <= 2) return;
    setComparedIds((prev) => prev.filter((_, idx) => idx !== slotIdx));
  };

  // Step 3: Digital PDI & Passport Issuance State
  const [customerName, setCustomerName] = useState<string>('م. أحمد محمود عبد الرحمن');
  const [customerPhone, setCustomerPhone] = useState<string>('01092847165');
  const [pdplConsentGiven, setPdplConsentGiven] = useState<boolean>(true);
  const [pdiCheckedIds, setPdiCheckedIds] = useState<string[]>(
    PDI_24_CHECKLIST.map((item) => item.id)
  );
  const [passportLocked, setPassportLocked] = useState<boolean>(false);
  const [passportCode, setPassportCode] = useState<string>('TP-2026-8492');

  const selectedVehicle: VehicleModel = useMemo(
    () =>
      catalog.find((v) => v.id === selectedVehicleId) ||
      catalog[0],
    [selectedVehicleId, catalog]
  );

  const selectedColorObj =
    EXTERIOR_FINISHES.find((c) => c.id === selectedColorId) || EXTERIOR_FINISHES[0];

  const accessoriesTotalEgp =
    (includeHomeWallbox ? 28500 : 0) + (includeCeramicProtection ? 14500 : 0);

  const totalConfiguredVehiclePriceEgp =
    selectedVehicle.officialPriceEgp + accessoriesTotalEgp;

  const reevOffset = useMemo(
    () =>
      calculateReevFuelOffset({
        dailyCommuteKm,
        evPureRangeKm: selectedVehicle.evRangeKm,
        iceFuelLitersPer100Km: selectedVehicle.iceFuelLPer100Km,
        petrolPriceEgpPerLiter: 17.25,
        electricityPriceEgpPerKwh: 2.15,
        batteryCapacityKwh: selectedVehicle.batteryKwh,
      }),
    [dailyCommuteKm, selectedVehicle]
  );

  const railQuotes = useMemo(
    () =>
      calculateMultiRailQuotes({
        vehicleOfficialPriceEgp: totalConfiguredVehiclePriceEgp,
        promoCashbackEgp: selectedVehicle.cashbackPromoEgp,
        auaTradeInEquityEgp: useAuaTradeIn ? auaTradeInValueEgp : 0,
        cashDownPaymentEgp,
        tenureMonths,
        netMonthlyIncomeEgp: monthlyIncomeEgp,
        existingMonthlyDebtEgp: 0,
        includeLeaderInsurance,
        monthlyFuelSavingsEgp: reevOffset.monthlyNetSavingsEgp,
      }),
    [
      totalConfiguredVehiclePriceEgp,
      selectedVehicle.cashbackPromoEgp,
      cashDownPaymentEgp,
      useAuaTradeIn,
      auaTradeInValueEgp,
      tenureMonths,
      monthlyIncomeEgp,
      includeLeaderInsurance,
      reevOffset.monthlyNetSavingsEgp,
    ]
  );

  const activeRailQuote = useMemo(
    () => railQuotes.find((r) => r.railId === selectedRailId) || railQuotes[0],
    [railQuotes, selectedRailId]
  );

  const netEffectiveMonthlyBurden = activeRailQuote.netEffectiveMonthlyBurdenEgp;

  // F-04: Multi-Bank CBE 50% DBR Waterfall & Deal-Rescue Solver
  const dealRescueAnalysis = useMemo(
    () =>
      solveDbrDealRescue({
        selectedVehicle,
        catalog,
        currentQuote: activeRailQuote,
        netMonthlyIncomeEgp: monthlyIncomeEgp,
        cashDownPaymentEgp,
        auaTradeInEquityEgp: useAuaTradeIn ? auaTradeInValueEgp : 0,
        tenureMonths,
        includeLeaderInsurance,
        dailyCommuteKm,
        accessoriesTotalEgp,
      }),
    [
      selectedVehicle,
      catalog,
      activeRailQuote,
      monthlyIncomeEgp,
      cashDownPaymentEgp,
      useAuaTradeIn,
      auaTradeInValueEgp,
      tenureMonths,
      includeLeaderInsurance,
      dailyCommuteKm,
      accessoriesTotalEgp,
    ]
  );

  const handleApplyDealRescue = (option: DealRescueOption) => {
    setSelectedVehicleId(option.recommendedVehicleId);
    setSelectedRailId(option.recommendedRailId);
    setTenureMonths(option.recommendedTenureMonths);
    if (option.recommendedAuaEquityEgp > 0) {
      setUseAuaTradeIn(true);
      setAuaTradeInValueEgp(option.recommendedAuaEquityEgp);
    }
    setRescueAppliedMessage(
      isAr
        ? `تم تطبيق خطة الإنقاذ الذكية بنجاح — نسبة العبء الآن ${option.resultingDbrPct}% (متوافقة 100% مع البنك المركزي)!`
        : `Smart Deal-Rescue applied — DBR is now ${option.resultingDbrPct}% (100% CBE compliant)!`
    );
    if (onLogLostDemand) {
      onLogLostDemand({
        id: `LD-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: isAr ? 'الآن' : 'Just now',
        triggerType: 'DBR_BREACH',
        vehicleId: selectedVehicle.id,
        vehicleNameAr: selectedVehicle.modelAr,
        vehicleNameEn: selectedVehicle.modelEn,
        branchId: selectedBranchId,
        monthlyIncomeEgp,
        detailsAr: `تم إنقاذ تجاوز حد الـ 50% (${activeRailQuote.dbrRatioPct}%) عبر: ${option.titleAr}`,
        detailsEn: `Rescued CBE 50% DBR breach (${activeRailQuote.dbrRatioPct}%) via: ${option.titleEn}`,
        rescued: true,
      });
    }
  };

  // Compute rich comparison profiles for all compared vehicles
  const comparedProfiles = useMemo(() => {
    return comparedIds
      .map((cid) => catalog.find((v) => v.id === cid))
      .filter((v): v is VehicleModel => Boolean(v))
      .map((car) => {
        const fuel = calculateReevFuelOffset({
          dailyCommuteKm,
          evPureRangeKm: car.evRangeKm,
          iceFuelLitersPer100Km: car.iceFuelLPer100Km,
          petrolPriceEgpPerLiter: 17.25,
          electricityPriceEgpPerKwh: 2.15,
          batteryCapacityKwh: car.batteryKwh,
        });

        const quotes = calculateMultiRailQuotes({
          vehicleOfficialPriceEgp: car.officialPriceEgp,
          promoCashbackEgp: car.cashbackPromoEgp,
          auaTradeInEquityEgp: useAuaTradeIn ? auaTradeInValueEgp : 0,
          cashDownPaymentEgp,
          tenureMonths,
          netMonthlyIncomeEgp: monthlyIncomeEgp,
          existingMonthlyDebtEgp: 0,
          includeLeaderInsurance,
          monthlyFuelSavingsEgp: fuel.monthlyNetSavingsEgp,
        });

        const bestQuote =
          quotes.find((q) => q.railId === selectedRailId) || quotes[0];

        const tco = calculateVehicleFiveYearTco({
          officialPriceEgp: car.officialPriceEgp,
          cashbackPromoEgp: car.cashbackPromoEgp,
          powertrain: car.powertrain,
          evRangeKm: car.evRangeKm,
          batteryKwh: car.batteryKwh,
          iceFuelLPer100Km: car.iceFuelLPer100Km,
          dailyCommuteKm,
          hasFourYearFreeMaintenance: car.id.includes('dfsk-e5'),
        });

        const totalStock = car.branchStockSimulated.reduce(
          (sum, b) => sum + b.availableUnits,
          0
        );

        return {
          car,
          fuel,
          bestQuote,
          tco,
          totalStock,
        };
      });
  }, [
    comparedIds,
    dailyCommuteKm,
    useAuaTradeIn,
    auaTradeInValueEgp,
    cashDownPaymentEgp,
    tenureMonths,
    monthlyIncomeEgp,
    includeLeaderInsurance,
    selectedRailId,
    catalog,
  ]);

  // Determine the winning vehicle ID in the comparator based on user's selected priority
  const recommendedWinnerId = useMemo(() => {
    if (comparedProfiles.length === 0) return '';
    const sorted = [...comparedProfiles];
    if (comparatorPriority === 'tco') {
      sorted.sort(
        (a, b) => a.tco.netFiveYearOwnershipCostEgp - b.tco.netFiveYearOwnershipCostEgp
      );
    } else if (comparatorPriority === 'installment') {
      sorted.sort(
        (a, b) =>
          a.bestQuote.netEffectiveMonthlyBurdenEgp -
          b.bestQuote.netEffectiveMonthlyBurdenEgp
      );
    } else if (comparatorPriority === 'ev_savings') {
      sorted.sort(
        (a, b) => b.fuel.fiveYearNetSavingsEgp - a.fuel.fiveYearNetSavingsEgp
      );
    } else {
      sorted.sort((a, b) => b.car.totalRangeKm - a.car.totalRangeKm);
    }
    return sorted[0].car.id;
  }, [comparedProfiles, comparatorPriority]);

  const branchesForHandover = [
    {
      id: 'BR-13',
      nameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)',
      nameEn: 'Katameya Flagship Hub — Cairo (4.8★)',
      stockUnits: 6,
      slaHours: 'تسليم خلال 4 ساعات',
      slaHoursEn: '4h Fast Handover',
    },
    {
      id: 'BR-01',
      nameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)',
      nameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)',
      stockUnits: 4,
      slaHours: 'تسليم خلال 6 ساعات',
      slaHoursEn: '6h Handover',
    },
    {
      id: 'BR-12',
      nameAr: 'معرض مول العرب — 6 أكتوبر (مسار VIP سريع)',
      nameEn: 'Mall of Arabia — 6th of October (VIP Fast-Track)',
      stockUnits: 3,
      slaHours: 'مسار سريع بدون انتظار',
      slaHoursEn: 'Zero-Wait Fast-Track',
    },
    {
      id: 'BR-15',
      nameAr: 'معرض مول العروبة — طنطا (4.0★)',
      nameEn: 'Orouba Mall — Tanta Delta Hub (4.0★)',
      stockUnits: 2,
      slaHours: 'تسليم خلال 12 ساعة',
      slaHoursEn: '12h Handover',
    },
  ];

  const selectedBranchObj =
    branchesForHandover.find((b) => b.id === selectedBranchId) || branchesForHandover[0];

  const togglePdiItem = (id: string) => {
    setPdiCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBookVipTestDrive = () => {
    const code = `TD-19850-${Math.floor(1000 + Math.random() * 9000)}`;
    setTestDriveBookedCode(code);
    if (onCreateTicket) {
      onCreateTicket({
        id: code,
        createdAt: isAr ? 'الآن · حجز تجربة قيادة' : 'Just now · VIP Test Drive',
        type: 'DEAL_PASSPORT',
        customerName: customerName.trim() || 'عميل تجربة قيادة VIP',
        customerPhone: customerPhone.trim() || '01092847165',
        branchId: selectedBranchObj.id,
        branchNameAr: selectedBranchObj.nameAr,
        branchNameEn: selectedBranchObj.nameEn,
        summaryAr: `تجربة قيادة (${
          testDriveMode === 'doorstep' ? 'توصيل لباب المنزل VIP' : 'في صالة العرض'
        }) · ${selectedVehicle.modelAr} (${selectedColorObj.ar}) · ${testDriveDate}`,
        summaryEn: `Test Drive (${
          testDriveMode === 'doorstep' ? 'VIP Doorstep Delivery' : 'Showroom Visit'
        }) · ${selectedVehicle.modelEn} (${selectedColorObj.en}) · ${testDriveDate}`,
        amountEgp: totalConfiguredVehiclePriceEgp,
        status: 'ASSIGNED_SLA_15M',
        vehicleId: selectedVehicle.id,
      });
    }
  };

  const handleIssuePassport = () => {
    if (!pdplConsentGiven || !customerName.trim() || !customerPhone.trim()) return;
    const generated = `TP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassportCode(generated);
    setPassportLocked(true);
    setActiveStep(3);
    if (onCreateTicket) {
      onCreateTicket({
        id: generated,
        createdAt: isAr ? 'الآن · حجز صالة العرض' : 'Just now · Showroom Deal-Lock',
        type: 'DEAL_PASSPORT',
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        branchId: selectedBranchObj.id,
        branchNameAr: selectedBranchObj.nameAr,
        branchNameEn: selectedBranchObj.nameEn,
        summaryAr: `${selectedVehicle.modelAr} (${selectedColorObj.ar}) · تثبيت السعر ${totalConfiguredVehiclePriceEgp.toLocaleString('en-US')} ج.م · مسار ${activeRailQuote.railNameAr}`,
        summaryEn: `${selectedVehicle.modelEn} (${selectedColorObj.en}) · Price Lock ${totalConfiguredVehiclePriceEgp.toLocaleString('en-US')} EGP · Rail ${activeRailQuote.railNameEn}`,
        amountEgp: totalConfiguredVehiclePriceEgp,
        status: 'LOCKED_ACTIVE',
        dbrPct: activeRailQuote.dbrRatioPct,
        leaderInsuranceBundled: includeLeaderInsurance,
        vehicleId: selectedVehicle.id,
      });
    }
  };

  // PDI points: each of the 6 checklist groups covers 4 inspection points (6 x 4 = 24)
  const pdiPoints = Math.round(
    (pdiCheckedIds.length / Math.max(1, PDI_24_CHECKLIST.length)) * 24
  );

  // TARIQ PASS live 72h countdown (persisted per passport code)
  const [passportExpiryMs, setPassportExpiryMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [summaryCopied, setSummaryCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!passportLocked) {
      setPassportExpiryMs(null);
      return;
    }
    const key = `eltarek_passport_expiry_${passportCode}`;
    let expiry = Date.now() + 72 * 3600 * 1000;
    try {
      const stored = Number(window.localStorage.getItem(key));
      if (Number.isFinite(stored) && stored > Date.now()) {
        expiry = stored;
      } else {
        window.localStorage.setItem(key, String(expiry));
      }
    } catch {
      // ignore storage errors
    }
    setPassportExpiryMs(expiry);
    setNowMs(Date.now());
  }, [passportLocked, passportCode]);

  useEffect(() => {
    if (!passportLocked) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [passportLocked]);

  const passportRemainingMs = passportExpiryMs ? Math.max(0, passportExpiryMs - nowMs) : 72 * 3600 * 1000;
  const passportCountdownLabel = (() => {
    const totalSec = Math.floor(passportRemainingMs / 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(Math.floor(totalSec / 3600))}:${pad(Math.floor((totalSec % 3600) / 60))}:${pad(totalSec % 60)}`;
  })();

  const buildDealSummaryText = () => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const model = isAr ? selectedVehicle.modelAr : selectedVehicle.modelEn;
    const color = isAr ? selectedColorObj.ar : selectedColorObj.en;
    const branch = isAr ? selectedBranchObj.nameAr : selectedBranchObj.nameEn;
    const rail = isAr ? activeRailQuote.railNameAr : activeRailQuote.railNameEn;
    if (isAr) {
      return [
        `🔒 جواز الطارق الرسمي (TARIQ PASS) — ${passportCode}`,
        `المشتري: ${customerName}`,
        `الطراز: ${model} · ${color}`,
        `السعر الرسمي الشامل: ${fmt(totalConfiguredVehiclePriceEgp)} ج.م`,
        accessoriesTotalEgp > 0 ? `الإضافات (شاحن/حماية): +${fmt(accessoriesTotalEgp)} ج.م` : '',
        `مقدم استبدال AUA: -${fmt(useAuaTradeIn ? auaTradeInValueEgp : 0)} ج.م`,
        `الدفعة المقدمة النقدية: -${fmt(cashDownPaymentEgp)} ج.م`,
        `مسار التمويل: ${rail} (${tenureMonths} شهر)`,
        `القسط الشهري الإجمالي: ${fmt(activeRailQuote.grossMonthlyPaymentEgp)} ج.م (نسبة القسط للدخل ${activeRailQuote.dbrRatioPct}%)`,
        `تأمين Leader: ${includeLeaderInsurance ? `${fmt(activeRailQuote.leaderInsuranceMonthlyEgp)} ج.م/شهر` : 'غير مضاف'}`,
        `صافي التكلفة الشهرية الفعلية: ${fmt(netEffectiveMonthlyBurden)} ج.م`,
        `فرع الاستلام: ${branch}`,
        `فحص PDI: ${pdiPoints}/24 نقطة`,
        passportLocked ? `✅ السعر مثبت لمدة 72 ساعة (متبقي ${passportCountdownLabel})` : '⏳ السعر غير مثبت بعد',
        'الخط الساخن: 19850',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      `🔒 El Tarek TARIQ PASS — ${passportCode}`,
      `Buyer: ${customerName}`,
      `Model: ${model} · ${color}`,
      `Configured Sticker Price: ${fmt(totalConfiguredVehiclePriceEgp)} EGP`,
      accessoriesTotalEgp > 0 ? `Wallbox / Protection: +${fmt(accessoriesTotalEgp)} EGP` : '',
      `AUA Trade-In Credit: -${fmt(useAuaTradeIn ? auaTradeInValueEgp : 0)} EGP`,
      `Cash Down Payment: -${fmt(cashDownPaymentEgp)} EGP`,
      `Financing Rail: ${rail} (${tenureMonths} months)`,
      `Total Monthly Outflow: ${fmt(activeRailQuote.grossMonthlyPaymentEgp)} EGP (DBR ${activeRailQuote.dbrRatioPct}%)`,
      `Leader Insurance: ${includeLeaderInsurance ? `${fmt(activeRailQuote.leaderInsuranceMonthlyEgp)} EGP/mo` : 'Not bundled'}`,
      `Net Effective Monthly Cost: ${fmt(netEffectiveMonthlyBurden)} EGP`,
      `Pickup Branch: ${branch}`,
      `PDI Inspection: ${pdiPoints}/24 points`,
      passportLocked ? `✅ Price locked for 72h (${passportCountdownLabel} left)` : '⏳ Price not locked yet',
      'Hotline: 19850',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyDealSummary = async () => {
    const text = buildDealSummaryText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        return;
      }
    }
    setSummaryCopied(true);
    window.setTimeout(() => setSummaryCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(buildDealSummaryText())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* MANAGEMENT PRESENTATION ROI BRIDGE: Shown ONLY when Management Mode is toggled on */}
      {managementMode && (
        <section className="rounded-2xl border border-[#D4AF37]/50 bg-[#141C2E] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs font-extrabold text-[#D4AF37]">
                {isAr
                  ? 'منظور إدارة شركة الطارق: كيف تتحول تجربة العميل المتميزة إلى نمو مباشر في المبيعات والأرباح'
                  : 'El Tarek Management Lens: How Customer Satisfaction Directly Drives Dealership Growth & Margin'}
              </span>
            </div>
            {onOpenWebsiteComparison && (
              <button
                type="button"
                onClick={onOpenWebsiteComparison}
                className="px-3 py-1 rounded-lg bg-[#16A3AF]/20 border border-[#16A3AF]/40 text-[#16A3AF] hover:bg-[#16A3AF] hover:text-white text-xs font-bold transition cursor-pointer"
              >
                {isAr
                  ? 'فتح مصفوفة المقارنة مع الموقع الحالي ←'
                  : 'Open Live Website Comparison Matrix →'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1">
              <div className="font-bold text-emerald-400">
                {isAr
                  ? '1. العميل: تثبيت السعر الرسمي 72 ساعة بدون أوفر برايس'
                  : '1. Customer: 72-Hour Official Price Lock (Zero Markup)'}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {isAr
                  ? 'عائد شركة الطارق: استعادة +35% من العملاء المترددين بسبب تضارب الأسعار على المواقع الخارجية وتحويلهم إلى حجوزات فعلية مؤكدة بالفرع.'
                  : 'El Tarek Benefit: Recovers +35% of leads lost to third-party portal price confusion and converts anonymous web traffic into verified showroom appointments.'}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1">
              <div className="font-bold text-[#16A3AF]">
                {isAr
                  ? '2. العميل: خصم قيمة سيارته القديمة ومقارنة 5 بنوك في دقيقتين'
                  : '2. Customer: Instant Trade-In Credit & 5-Bank Comparison'}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {isAr
                  ? 'عائد شركة الطارق: تعظيم الربحية المجمعة عبر ربط شركات المجموعة (AUA للاستبدال + Leader للتأمين + بطاقة IDB + Incolease) في كل صفقة بيع.'
                  : 'El Tarek Benefit: Maximizes per-unit gross margin by cross-selling group subsidiaries (AUA Trade-In, Leader Insurance, IDB Card, Incolease) in a single checkout.'}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1">
              <div className="font-bold text-[#D4AF37]">
                {isAr
                  ? '3. العميل: محرك مقارنة شامل لـ 5 سنوات وشهادة فحص 24 نقطة'
                  : '3. Customer: 5-Year TCO Comparator & 24-Point PDI Guarantee'}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {isAr
                  ? 'عائد شركة الطارق: إثبات التفوق الاقتصادي لطرازات DFSK REEV ونيسان e-POWER رقمياً، وتخفيض ضغط المكالمات المتكررة على الخط الساخن 19850 بنسبة 40%.'
                  : 'El Tarek Benefit: Digitally proves DFSK REEV & Nissan e-POWER 5-year savings while offloading 40% of repetitive pricing calls from the 19850 call center.'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* CLEAN STOREFRONT HERO: 2-Column Split Incorporating El Tarek Crimson (#AE383C) & DFSK Electric Teal (#16A3AF) */}
      <section
        data-tour-id="tour-hero"
        className="rounded-2xl border border-white/10 bg-[#111726] overflow-hidden relative"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#AE383C] via-[#16A3AF] to-[#D4AF37]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Hero Copy & Primary Controls */}
          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#D4AF37]">
                {isAr
                  ? 'مجموعة الطارق للسيارات (45+ عاماً من الثقة · 19850) · الوكيل الحصري لـ DFSK والموزع المعتمد لنيسان وجيب وGAC ورينو وبيجو'
                  : 'El Tarek Automotive Group (45+ Years of Trust · 19850) · Exclusive DFSK Importer & Authorized Multi-Brand Distributor'}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {isAr
                  ? 'قارن سيارتك، ثبّت السعر الرسمي 72 ساعة، واحسب قسطك الفوري عبر 5 بنوك'
                  : 'Compare Vehicles, Lock Your Official Price for 72 Hours & Calculate Instant 5-Bank Financing'}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {isAr
                  ? 'صالة العرض الرقمية الموحدة لشركة الطارق للسيارات (19850): أسعار رسمية شاملة الضريبة بدون أي أوفر برايس، محرك مقارنة ذكي لتكلفة الامتلاك خلال 5 سنوات، واستبدال فوري لسيارتك الحالية كمقدم عبر AUA مع تأمين شامل عبر Leader.'
                  : 'El Tarek Automotive’s (19850) official digital showroom: tax-inclusive sticker prices with zero markup, an intelligent 5-year Total Cost of Ownership comparator, instant AUA trade-in credit, and comprehensive Leader insurance.'}
              </p>
            </div>

            {/* Clean Unboxed Trust Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
              <div>
                <div className="text-slate-400">
                  {isAr ? 'حماية السعر الرسمي' : 'Official Price Lock'}
                </div>
                <div className="text-sm sm:text-base font-bold text-white tabular-nums mt-0.5">
                  {isAr ? '72 ساعة (0% أوفر برايس)' : '72 Hours (Zero Markup)'}
                </div>
              </div>
              <div>
                <div className="text-slate-400">
                  {isAr ? 'ضمان المصنع المعتمد' : 'Factory Warranty'}
                </div>
                <div className="text-sm sm:text-base font-bold text-[#16A3AF] tabular-nums mt-0.5">
                  {isAr ? 'حتى 7 سنوات / 150 ألف كم' : 'Up to 7Y / 150,000 km'}
                </div>
              </div>
              <div>
                <div className="text-slate-400">
                  {isAr ? 'مسارات التمويل الفوري' : 'Financing Options'}
                </div>
                <div className="text-sm sm:text-base font-bold text-emerald-400 tabular-nums mt-0.5">
                  {isAr ? '5 بنوك وشركات تمويل' : '5 Instant Bank Rails'}
                </div>
              </div>
              <div>
                <div className="text-slate-400">
                  {isAr ? 'كاش باك وعروض حصرية' : 'Exclusive Cashback'}
                </div>
                <div className="text-sm sm:text-base font-bold text-[#D4AF37] tabular-nums mt-0.5">
                  {isAr ? 'حتى 1,135,000 ج.م' : 'Up to 1,135,000 EGP'}
                </div>
              </div>
            </div>

            {/* Quick Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (showComparator) {
                    setShowComparator(false);
                  } else {
                    openAndScrollToComparator();
                  }
                }}
                className="eltarek-fancy-btn min-h-[44px] px-4 py-2 rounded-xl border border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#D4AF37] hover:bg-[#D4AF37]/25 text-xs font-extrabold transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Columns3 className="w-4 h-4 shrink-0" />
                <span>
                  {showComparator
                    ? isAr
                      ? 'إخفاء جدول المقارنة'
                      : 'Hide Comparison Matrix'
                    : isAr
                    ? `افتح محرك مقارنة السيارات الآن (${comparedIds.length} طرازات)`
                    : `Open Smart Car Comparator Now (${comparedIds.length} Models)`}
                </span>
              </button>

              {onNavigateToTradeIn && (
                <button
                  type="button"
                  onClick={onNavigateToTradeIn}
                  className="eltarek-fancy-btn min-h-[44px] px-4 py-2 rounded-xl border border-white/15 bg-[#0B0F17] text-slate-200 hover:border-[#16A3AF] text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeftRight className="w-4 h-4 text-[#16A3AF] shrink-0" />
                  <span>
                    {isAr ? 'تقييم سيارتك المستعملة للاستبدال' : 'Value Your Car for Trade-In'}
                  </span>
                </button>
              )}

              <div className="inline-flex rounded-xl bg-[#0B0F17] p-1 border border-white/15 ms-auto">
                <button
                  type="button"
                  onClick={() => {
                    setViewPersona('customer');
                    setActiveStep(1);
                  }}
                  aria-pressed={viewPersona === 'customer'}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    viewPersona === 'customer'
                      ? 'bg-[#AE383C] text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Car className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'وضع المشتري' : 'Buyer Mode'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewPersona('showroom');
                    setActiveStep(3);
                  }}
                  aria-pressed={viewPersona === 'showroom'}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    viewPersona === 'showroom'
                      ? 'bg-[#16A3AF] text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'وضع المستلم PDI' : 'PDI Receiver Mode'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] bg-[#080B11] border-t lg:border-t-0 lg:border-s border-white/10">
            <img
              src={withBase('/src/assets/images/eltarek_flagship_automall_hero_1796775675886.jpg')}
              alt="El Tarek Automotive Flagship Showroom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="hero-photo-overlay absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/30 to-transparent flex flex-col justify-end p-5">
              <div className="text-xs font-bold text-[#D4AF37]">
                {isAr
                  ? '14 فرعاً ومركز خدمة 3S في القاهرة والإسكندرية والدلتا'
                  : '14 Showrooms & 3S Service Centers Across Cairo, Alexandria & Delta'}
              </div>
              <div className="text-xs text-slate-200 mt-1">
                {isAr
                  ? 'مجمع القطامية (4.8★) · أوتومول الإسكندرية (4.2★) · محرم بك نيسان 3S (4.5★) · مول العرب (4.1★)'
                  : 'Katameya Hub (4.8★) · Alexandria Auto Mall (4.2★) · Moharam Bek 3S (4.5★) · Mall of Arabia (4.1★)'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPGRADED WORLD-CLASS 4-CAR AUTOMOTIVE INTELLIGENCE COMPARATOR ENGINE */}
      {showComparator && (
        <section
          ref={comparatorSectionRef}
          id="smart-car-comparator"
          data-tour-id="tour-comparator"
          className="rounded-2xl border-2 border-[#D4AF37]/60 bg-[#111726] p-4 sm:p-6 space-y-5 shadow-2xl scroll-mt-20"
        >
          {/* Comparator Header & Smart Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-xs text-[#16A3AF] font-bold flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isAr
                    ? 'محرك المقارنة الذكي الشامل (المواصفات · التمويل الفوري · تكلفة الامتلاك لـ 5 سنوات TCO)'
                    : 'Intelligent Automotive Comparator (Specs · Live 5-Bank Financing · 5-Year TCO & Resale)'}
                </span>
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-white mt-1">
                {isAr
                  ? 'قارن حتى 4 طرازات جنباً إلى جنب واكتشف السيارة الأنسب لاستخدامك وميزانيتك'
                  : 'Compare Up to 4 Models Side-by-Side & Discover Your Best Match'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Smart Recommendation Priority Selector */}
              <div className="flex items-center gap-1.5 bg-[#0B0F17] p-1 rounded-xl border border-white/10">
                {(
                  [
                    {
                      id: 'tco',
                      ar: 'الأوفر لـ 5 سنوات',
                      en: 'Best 5Y TCO',
                    },
                    {
                      id: 'installment',
                      ar: 'أقل قسط شهري',
                      en: 'Lowest Monthly',
                    },
                    {
                      id: 'ev_savings',
                      ar: 'أعلى وفر وقود',
                      en: 'Best Fuel Save',
                    },
                    {
                      id: 'performance',
                      ar: 'أطول مدى سفر',
                      en: 'Max Range',
                    },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setComparatorPriority(p.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                      comparatorPriority === p.id
                        ? 'bg-[#16A3AF] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isAr ? p.ar : p.en}
                  </button>
                ))}
              </div>

              {/* Highlight Differences Toggle */}
              <button
                type="button"
                onClick={() => setHighlightDifferencesOnly((prev) => !prev)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  highlightDifferencesOnly
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'border-white/15 bg-[#0B0F17] text-slate-300 hover:text-white'
                }`}
              >
                {isAr ? 'إبراز الفروق فقط' : 'Highlight Differences'}
              </button>

              {/* Add Slot Button (if < 4 cars) */}
              {comparedIds.length < 4 && (
                <button
                  type="button"
                  onClick={() => handleAddComparatorSlot()}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إضافة سيارة رابعة' : 'Add 4th Car'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowComparator(false)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-slate-200 hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'إغلاق ✕' : 'Close ✕'}
              </button>
            </div>
          </div>

          {/* 1-Click Popular Customer Comparisons + Plain-Language Smart Verdict */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center bg-[#0B0F17] p-3.5 rounded-xl border border-white/10">
            <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-300">
                {isAr ? 'مقارنات سريعة جاهزة:' : 'Popular Head-to-Head Presets:'}
              </span>
              {[
                {
                  ar: 'مقارنة الهجينة 7 مقاعد (DFSK E5 vs E5 Plus vs X-Trail)',
                  en: 'Hybrid 7-Seaters (DFSK E5 vs E5 Plus vs X-Trail)',
                  ids: ['dfsk-e5-2027', 'dfsk-e5-plus-2027', 'nissan-xtrail-epower'],
                },
                {
                  ar: 'مقارنة العائلية 7 مقاعد (DFSK 600 vs Peugeot 5008 vs Jeep)',
                  en: 'Family 7-Seaters (DFSK 600 vs Peugeot 5008 vs Jeep)',
                  ids: ['dfsk-600-2026', 'peugeot-5008-gt', 'jeep-grand-cherokee-l'],
                },
                {
                  ar: 'مقارنة الاقتصادية والكروس أوفر (Sunny vs Emkoo vs Austral)',
                  en: 'Sedan & Crossovers (Sunny vs Emkoo vs Austral)',
                  ids: ['nissan-sunny-2026', 'gac-emkoo-2026', 'renault-austral-2026'],
                },
              ].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setComparedIds(preset.ids)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#111726] border border-white/15 hover:border-[#16A3AF] text-[11px] font-bold text-slate-200 transition cursor-pointer"
                >
                  {isAr ? preset.ar : preset.en}
                </button>
              ))}
            </div>

            {/* Plain-Language Customer Verdict Box */}
            {comparedProfiles.length > 0 && (
              <div className="lg:col-span-5 p-3 rounded-lg bg-[#16A3AF]/15 border border-[#16A3AF]/40 text-xs">
                {(() => {
                  const winner =
                    comparedProfiles.find((p) => p.car.id === recommendedWinnerId) ||
                    comparedProfiles[0];
                  return (
                    <div className="space-y-1">
                      <div className="font-extrabold text-[#16A3AF] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>
                          {isAr
                            ? `ترشيحنا الذكي لك: ${winner.car.modelAr}`
                            : `Smart Recommendation: ${winner.car.modelEn}`}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-200 leading-relaxed">
                        {isAr
                          ? `تمنحك صافي تكلفة شهرية فعلية (${winner.bestQuote.netEffectiveMonthlyBurdenEgp.toLocaleString('en-US')} ج.م/شهر) وتوفير وقود يصل إلى ${winner.fuel.fiveYearNetSavingsEgp.toLocaleString('en-US')} ج.م خلال 5 سنوات.`
                          : `Delivers a net effective monthly cost of ${winner.bestQuote.netEffectiveMonthlyBurdenEgp.toLocaleString('en-US')} EGP/mo and up to ${winner.fuel.fiveYearNetSavingsEgp.toLocaleString('en-US')} EGP in 5-year fuel savings.`}
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Interactive Comparison Matrix Table */}
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full text-xs border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-white/10 align-top">
                  <th className="py-3 px-3 text-start w-48 text-slate-400 font-semibold">
                    <div className="space-y-1.5">
                      <div>{isAr ? 'اختر الطرازات للمقارنة' : 'Select Models to Compare'}</div>
                      <div className="text-[11px] text-slate-400 font-normal">
                        {isAr
                          ? `محسوبة على مشوار ${dailyCommuteKm} كم/يوم ومدة ${tenureMonths} شهراً`
                          : `Based on ${dailyCommuteKm} km/day commute & ${tenureMonths}m tenure`}
                      </div>
                    </div>
                  </th>
                  {comparedProfiles.map((prof, slotIdx) => {
                    const { car } = prof;
                    const isWinner = car.id === recommendedWinnerId;
                    const studioImg =
                      VEHICLE_STUDIO_IMAGES[car.id] ||
                      withBase('/src/assets/images/dfsk_e5_plus_reev_studio_1796775678509.jpg');

                    return (
                      <th
                        key={`${car.id}-${slotIdx}`}
                        className={`py-3 px-3 text-start align-top rounded-t-xl ${
                          isWinner ? 'bg-[#16A3AF]/10 ring-1 ring-[#16A3AF]/40' : ''
                        }`}
                      >
                        <div className="space-y-2.5">
                          {/* Winner Recommendation Ribbon */}
                          <div className="flex items-center justify-between gap-1">
                            {isWinner ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#16A3AF] text-white text-[10px] font-extrabold">
                                <Award className="w-3 h-3" />
                                {isAr ? 'الترشيح الأفضل لك' : 'Top Smart Match'}
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-400 font-mono">
                                {car.brand} · {car.year}
                              </span>
                            )}
                            {comparedIds.length > 2 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveComparatorSlot(slotIdx)}
                                title={isAr ? 'إزالة من المقارنة' : 'Remove slot'}
                                className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-rose-400 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          {/* Studio Thumbnail */}
                          <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-[#080B11] border border-white/10">
                            <img
                              src={studioImg}
                              alt={isAr ? car.modelAr : car.modelEn}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Dynamic Slot Dropdown Switcher */}
                          <select
                            value={car.id}
                            onChange={(e) => handleChangeComparatorSlot(slotIdx, e.target.value)}
                            aria-label={isAr ? 'تغيير السيارة في هذا العمود' : 'Switch vehicle model'}
                            className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#0B0F17] border border-white/15 text-xs font-bold text-white focus:border-[#16A3AF] outline-none cursor-pointer"
                          >
                            {catalog.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {isAr ? opt.modelAr : opt.modelEn}
                              </option>
                            ))}
                          </select>

                          {/* 1-Click Select & Configure CTA */}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedVehicleId(car.id);
                              setShowComparator(false);
                            }}
                            className={`w-full min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                              selectedVehicle.id === car.id
                                ? 'bg-[#AE383C] text-white'
                                : 'bg-[#D4AF37] text-[#0B0F17] hover:bg-[#e3be42]'
                            }`}
                          >
                            {selectedVehicle.id === car.id
                              ? isAr
                                ? 'السيارة المختارة حالياً ✓'
                                : 'Currently Selected ✓'
                              : isAr
                              ? 'اختيار وتخصيص هذه السيارة'
                              : 'Select & Configure This Car'}
                          </button>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {/* 1. Official Sticker Price */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr ? 'السعر الرسمي الشامل الضريبة' : 'Official Tax-Inclusive Price'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono font-bold text-white tabular-nums"
                      dir="ltr"
                    >
                      {p.car.officialPriceEgp.toLocaleString('en-US')} EGP
                    </td>
                  ))}
                </tr>

                {/* 2. Instant Cashback Voucher */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr ? 'عرض الكاش باك النقدي الفوري' : 'Instant Cashback Promo'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono font-bold text-emerald-400 tabular-nums"
                      dir="ltr"
                    >
                      {p.car.cashbackPromoEgp > 0
                        ? `-${p.car.cashbackPromoEgp.toLocaleString('en-US')} EGP`
                        : isAr
                        ? 'صيانة مجانية 4 سنوات'
                        : '4Y Free Service Included'}
                    </td>
                  ))}
                </tr>

                {/* 3. Live Monthly Installment */}
                <tr className="bg-white/[0.02]">
                  <td className="py-3 px-3 text-white font-bold">
                    {isAr
                      ? 'القسط الشهري (شامل خصم المقدم والاستبدال)'
                      : 'Monthly Installment (with Down Payment & Trade-In)'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono font-extrabold text-[#D4AF37] tabular-nums"
                      dir="ltr"
                    >
                      {p.bestQuote.grossMonthlyPaymentEgp.toLocaleString('en-US')} EGP/mo
                    </td>
                  ))}
                </tr>

                {/* 4. Net Effective Monthly Cost After EV Fuel Offset */}
                <tr className="bg-[#16A3AF]/10">
                  <td className="py-3 px-3 text-[#16A3AF] font-bold">
                    {isAr
                      ? 'صافي التكلفة الشهرية بعد وفر الوقود الكهربائي'
                      : 'Net Monthly Cost After EV Fuel Savings'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono font-extrabold text-emerald-400 tabular-nums"
                      dir="ltr"
                    >
                      {p.bestQuote.netEffectiveMonthlyBurdenEgp.toLocaleString('en-US')} EGP/mo
                    </td>
                  ))}
                </tr>

                {/* 5. Powertrain & Output */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr ? 'منظومة الحركة والقوة الحصانية' : 'Powertrain & Horsepower'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td key={idx} className="py-3 px-3 text-slate-200 font-medium">
                      <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[11px] me-1.5">
                        {p.car.powertrain}
                      </span>
                      {p.car.horsepower}
                    </td>
                  ))}
                </tr>

                {/* 6. Seating Capacity (Hidden if highlightDifferencesOnly and all equal) */}
                {(!highlightDifferencesOnly ||
                  new Set(comparedProfiles.map((p) => p.car.seats)).size > 1) && (
                  <tr>
                    <td className="py-3 px-3 text-slate-400 font-medium">
                      {isAr ? 'عدد المقاعد المقصورة' : 'Cabin Seating Capacity'}
                    </td>
                    {comparedProfiles.map((p, idx) => (
                      <td key={idx} className="py-3 px-3 text-white font-bold">
                        {isAr ? `${p.car.seats} مقاعد` : `${p.car.seats} Seats`}
                      </td>
                    ))}
                  </tr>
                )}

                {/* 7. Pure EV Range & Total Combined Range */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr ? 'المدى الكهربائي الصافي / المدى الإجمالي' : 'Pure EV / Total Combined Range'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono font-bold text-[#16A3AF] tabular-nums"
                      dir="ltr"
                    >
                      {p.car.evRangeKm > 0
                        ? `${p.car.evRangeKm} km EV / ${p.car.totalRangeKm} km Total`
                        : `${p.car.totalRangeKm} km Highway`}
                    </td>
                  ))}
                </tr>

                {/* 8. 5-Year Fuel Savings */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr ? 'وفر الوقود المتوقع خلال 5 سنوات' : 'Projected 5-Year Fuel Savings'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono font-bold text-emerald-400 tabular-nums"
                      dir="ltr"
                    >
                      {p.fuel.fiveYearNetSavingsEgp > 0
                        ? `+${p.fuel.fiveYearNetSavingsEgp.toLocaleString('en-US')} EGP`
                        : 'Baseline ICE'}
                    </td>
                  ))}
                </tr>

                {/* 9. Factory Warranty & Free Maintenance */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr ? 'الضمان المعتمد والصيانة المجانية' : 'Factory Warranty & Free Maintenance'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td key={idx} className="py-3 px-3 text-slate-200 leading-relaxed">
                      {isAr ? p.car.warrantyAr : p.car.warrantyEn}
                    </td>
                  ))}
                </tr>

                {/* 10. Estimated 5-Year Resale Retention */}
                <tr>
                  <td className="py-3 px-3 text-slate-400 font-medium">
                    {isAr
                      ? 'القيمة الاستردادية المتوقعة بعد 5 سنوات (إعادة البيع)'
                      : 'Estimated 5-Year Resale Value Retention'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3 px-3 font-mono text-slate-200 tabular-nums"
                      dir="ltr"
                    >
                      {p.tco.estimatedFiveYearResaleValueEgp.toLocaleString('en-US')} EGP (
                      {p.tco.resaleRetentionPct}%)
                    </td>
                  ))}
                </tr>

                {/* 11. Net 5-Year Total Cost of Ownership (TCO) */}
                <tr className="bg-[#D4AF37]/10 border-t-2 border-[#D4AF37]/40">
                  <td className="py-3.5 px-3 text-[#D4AF37] font-extrabold">
                    {isAr
                      ? 'صافي تكلفة الامتلاك الشاملة لـ 5 سنوات (5-Year TCO)'
                      : 'Net 5-Year Total Cost of Ownership (5-Year TCO)'}
                  </td>
                  {comparedProfiles.map((p, idx) => (
                    <td
                      key={idx}
                      className="py-3.5 px-3 font-mono font-extrabold text-white tabular-nums"
                      dir="ltr"
                    >
                      <div>{p.tco.netFiveYearOwnershipCostEgp.toLocaleString('en-US')} EGP</div>
                      <div className="text-[11px] text-[#D4AF37]">
                        ({p.tco.effectiveMonthlyOwnershipCostEgp.toLocaleString('en-US')} EGP/mo
                        net TCO)
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 3-STEP HORIZONTAL PROGRESS STEPPER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          {
            step: 1 as const,
            titleAr: '1. اختيار وتخصيص السيارة',
            titleEn: '1. Select & Configure Vehicle',
            subAr: `${catalog.length} طرازات وتخصيص اللون وحجز تجربة القيادة`,
            subEn: `${catalog.length} models, paint studio & VIP test drive`,
            icon: Car,
          },
          {
            step: 2 as const,
            titleAr: '2. التمويل والاستبدال والتأمين',
            titleEn: '2. Finance, Trade-In & Insurance',
            subAr: 'مقارنة 5 مسارات تمويل ومقدم استبدال AUA',
            subEn: 'Compare 5 financing rails & AUA trade-in',
            icon: Calculator,
          },
          {
            step: 3 as const,
            titleAr: '3. تثبيت السعر وفحص الاستلام',
            titleEn: '3. 72h Price-Lock & 24-Pt PDI',
            subAr: 'إصدار جواز الحجز الرسمي وشهادة الفحص',
            subEn: 'Issue official booking pass & PDI check',
            icon: FileCheck2,
          },
        ].map((s) => {
          const Icon = s.icon;
          const isCurrent = activeStep === s.step;
          return (
            <button
              key={s.step}
              type="button"
              data-tour-id={`tour-stepper-${s.step}`}
              onClick={() => {
                setActiveStep(s.step);
                if (s.step === 1 || s.step === 2) {
                  setViewPersona('customer');
                }
              }}
              className={`min-h-[64px] text-start p-4 rounded-xl border transition flex items-start gap-3.5 cursor-pointer ${
                isCurrent
                  ? viewPersona === 'showroom' && s.step === 3
                    ? 'border-[#16A3AF] bg-[#13232E]'
                    : 'border-[#AE383C] bg-[#161F33]'
                  : 'border-white/10 bg-[#111726] hover:border-white/25'
              }`}
            >
              <div
                className={`p-2.5 rounded-lg shrink-0 ${
                  isCurrent
                    ? viewPersona === 'showroom' && s.step === 3
                      ? 'bg-[#16A3AF] text-white'
                      : 'bg-[#AE383C] text-white'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  {isAr ? s.titleAr : s.titleEn}
                </div>
                <div className="text-xs text-slate-400 mt-0.5 truncate">
                  {isAr ? s.subAr : s.subEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* MAIN WORKSPACE + CONTIGUOUS DEAL PASSPORT SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT/MAIN WORKSPACE (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {activeStep === 1 && (
            <div
              data-tour-id="tour-catalog"
              className="rounded-2xl border border-white/10 bg-[#111726] p-4 sm:p-6 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {isAr
                      ? `كتالوج السيارات المتاحة للحجز الفوري (${catalog.length} طرازات)`
                      : `Official Vehicle Catalog Available for Immediate Booking (${catalog.length} Models)`}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {isAr
                      ? 'جميع الأسعار رسمية شاملة الضريبة ومحمية من الأوفر برايس لمدة 72 ساعة.'
                      : 'All sticker prices are tax-inclusive and protected for 72 hours with zero dealer markup.'}
                  </p>
                </div>

                {/* Brand & Saved Garage Filter Segmented Controls */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                  {[
                    {
                      id: 'ALL',
                      ar: `الكل (${catalog.length})`,
                      en: `All (${catalog.length})`,
                    },
                    {
                      id: 'DFSK',
                      ar: `DFSK (${catalog.filter((v) => v.brand.includes('DFSK')).length})`,
                      en: `DFSK (${catalog.filter((v) => v.brand.includes('DFSK')).length})`,
                    },
                    {
                      id: 'NISSAN',
                      ar: `نيسان (${catalog.filter((v) => v.brand.includes('Nissan')).length})`,
                      en: `Nissan (${catalog.filter((v) => v.brand.includes('Nissan')).length})`,
                    },
                    {
                      id: 'JEEP',
                      ar: `جيب (${catalog.filter((v) => v.brand.includes('Jeep')).length})`,
                      en: `Jeep (${catalog.filter((v) => v.brand.includes('Jeep')).length})`,
                    },
                    { id: 'OTHER', ar: 'GAC / رينو / بيجو', en: 'GAC / Renault / Peugeot' },
                    {
                      id: 'GARAGE',
                      ar: `جراجي (${savedGarageIds.length})`,
                      en: `My Garage (${savedGarageIds.length})`,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      data-tour-id={`tour-filter-${tab.id.toLowerCase()}`}
                      onClick={() => setBrandFilter(tab.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                        brandFilter === tab.id
                          ? 'bg-[#AE383C] text-white'
                          : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:border-white/25'
                      }`}
                    >
                      {isAr ? tab.ar : tab.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* 15-SECOND CUSTOMER LIFESTYLE & BUDGET ADVISOR ("ساعدني أختار سيارتي") */}
              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-[#16A3AF] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>
                      {isAr
                        ? 'مستشار اختيار السيارة الذكي — حدّد أولويتك وسنرشّح لك الأنسب فوراً:'
                        : 'Smart Car Finder — Pick Your #1 Priority for Instant Matching:'}
                    </span>
                  </div>
                  {lifestyleFilter !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setLifestyleFilter('ALL')}
                      className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer"
                    >
                      {isAr
                        ? `عرض جميع الطرازات (${catalog.length})`
                        : `Show All Models (${catalog.length})`}
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      {
                        id: 'ALL',
                        ar: `جميع الاستخدامات (${catalog.length})`,
                        en: `All Lifestyles (${catalog.length})`,
                      },
                      {
                        id: 'FAMILY_7',
                        ar: 'عائلية 7 مقاعد واسعة',
                        en: '7-Seater Family SUV',
                      },
                      {
                        id: 'HYBRID_EV',
                        ar: 'هجينة وتوفير بنزين (REEV / e-POWER)',
                        en: 'Hybrid & Fuel Saver (REEV / e-POWER)',
                      },
                      {
                        id: 'BUDGET',
                        ar: 'اقتصادية بأقل قسط شهري',
                        en: 'Budget Friendly & Lowest Installment',
                      },
                      {
                        id: 'PREMIUM_SUV',
                        ar: 'دفع رباعي وأوروبية فاخرة',
                        en: 'Luxury 4x4 & European SUV',
                      },
                    ] as const
                  ).map((lf) => (
                    <button
                      key={lf.id}
                      type="button"
                      onClick={() => setLifestyleFilter(lf.id)}
                      className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                        lifestyleFilter === lf.id
                          ? 'bg-[#16A3AF] text-white'
                          : 'bg-[#111726] text-slate-300 border border-white/10 hover:border-white/25'
                      }`}
                    >
                      {isAr ? lf.ar : lf.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* INLINE INTERACTIVE COMPARISON TRAY ("صندوق المقارنة الفورية") */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-[#141E30] via-[#111726] to-[#141E30] border border-[#D4AF37]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#D4AF37]">
                    <Columns3 className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? `صندوق المقارنة الذكية (${comparedIds.length} من 4 سيارات مختارة):`
                        : `Smart Comparison Tray (${comparedIds.length} of 4 Cars Selected):`}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {comparedIds.map((cid, idx) => {
                      const carObj = catalog.find((c) => c.id === cid);
                      if (!carObj) return null;
                      return (
                        <span
                          key={cid}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B0F17] border border-white/15 text-xs font-bold text-white"
                        >
                          <span className="truncate max-w-[150px]">
                            {isAr ? carObj.modelAr.split(' (')[0] : carObj.modelEn.split(' (')[0]}
                          </span>
                          {comparedIds.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveComparatorSlot(idx)}
                              title={isAr ? 'إزالة من المقارنة' : 'Remove from comparison'}
                              className="text-slate-400 hover:text-rose-400 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </span>
                      );
                    })}

                    {comparedIds.length < 4 && (
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) {
                            handleAddComparatorSlot(e.target.value);
                          }
                        }}
                        aria-label={isAr ? 'إضافة سيارة أخرى للمقارنة' : 'Add another car to compare'}
                        className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#0B0F17] border border-dashed border-[#16A3AF]/60 text-xs font-bold text-[#16A3AF] outline-none cursor-pointer"
                      >
                        <option value="">
                          {isAr ? '+ أضف سيارة أخرى للمقارنة...' : '+ Add another car to compare...'}
                        </option>
                        {catalog.filter((c) => !comparedIds.includes(c.id)).map(
                          (c) => (
                            <option key={c.id} value={c.id}>
                              {isAr ? c.modelAr : c.modelEn}
                            </option>
                          )
                        )}
                      </select>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openAndScrollToComparator}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#e3be42] text-[#0B0F17] font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-lg"
                >
                  <Columns3 className="w-4 h-4 shrink-0" />
                  <span>
                    {isAr
                      ? `قارن السيارات المختارة الآن (${comparedIds.length}) ←`
                      : `Compare Selected Cars Now (${comparedIds.length}) →`}
                  </span>
                </button>
              </div>

              {/* Vehicle Product Grid — Leads with Studio Photography, Live Monthly Installment & Instant Compare */}
              <div data-tour-id="tour-catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredCatalog.length === 0 && (
                  <div
                    role="status"
                    className="col-span-full rounded-2xl border border-dashed border-white/20 bg-[#0B0F17] p-8 text-center space-y-3"
                  >
                    <Car className="w-8 h-8 text-slate-500 mx-auto" />
                    <div className="text-sm font-bold text-white">
                      {isAr
                        ? 'لا توجد سيارات مطابقة للفلاتر الحالية'
                        : 'No vehicles match your current filters'}
                    </div>
                    <p className="text-xs text-slate-400">
                      {isAr
                        ? 'جرّب تغيير الفلاتر أو أعد ضبطها لعرض كامل الكتالوج.'
                        : 'Try changing the filters, or reset them to see the full catalog.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setBrandFilter('ALL');
                        setLifestyleFilter('ALL');
                      }}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-[#AE383C] hover:bg-[#c2444a] text-white text-xs font-extrabold transition cursor-pointer"
                    >
                      {isAr ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
                    </button>
                  </div>
                )}
                {filteredCatalog.map((v) => {
                  const isSelected = v.id === selectedVehicle.id;
                  const isCompared = comparedIds.includes(v.id);
                  const isSaved = savedGarageIds.includes(v.id);
                  const studioImg =
                    VEHICLE_STUDIO_IMAGES[v.id] ||
                    withBase('/src/assets/images/dfsk_e5_plus_reev_studio_1796775678509.jpg');

                  // Calculate live monthly installment for this card so the customer sees both cash & monthly price immediately
                  const cardFuelOffset = calculateReevFuelOffset({
                    dailyCommuteKm,
                    evPureRangeKm: v.evRangeKm,
                    iceFuelLitersPer100Km: v.iceFuelLPer100Km,
                    petrolPriceEgpPerLiter: 17.25,
                    electricityPriceEgpPerKwh: 2.15,
                    batteryCapacityKwh: v.batteryKwh,
                  });
                  const cardQuotes = calculateMultiRailQuotes({
                    vehicleOfficialPriceEgp: v.officialPriceEgp,
                    promoCashbackEgp: v.cashbackPromoEgp,
                    auaTradeInEquityEgp: useAuaTradeIn ? auaTradeInValueEgp : 0,
                    cashDownPaymentEgp,
                    tenureMonths,
                    netMonthlyIncomeEgp: monthlyIncomeEgp,
                    existingMonthlyDebtEgp: 0,
                    includeLeaderInsurance,
                    monthlyFuelSavingsEgp: cardFuelOffset.monthlyNetSavingsEgp,
                  });
                  const cardBestQuote =
                    cardQuotes.find((q) => q.railId === selectedRailId) || cardQuotes[0];

                  return (
                    <div
                      key={v.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedVehicleId(v.id)}
                      onKeyDown={onActivateKey(() => setSelectedVehicleId(v.id))}
                      className={`group rounded-2xl border overflow-hidden transition flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'border-[#AE383C] bg-[#182238] ring-1 ring-[#AE383C]/50'
                          : 'border-white/10 bg-[#0B0F17] hover:border-white/25'
                      }`}
                    >
                      {/* Top Studio Image Container */}
                      <div className="relative aspect-[16/9] bg-[#080B11] overflow-hidden">
                        <img
                          src={studioImg}
                          alt={isAr ? v.modelAr : v.modelEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                        />
                        <div className="hero-photo-overlay absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-black/30" />

                        {/* Save to Garage & Add/Remove Compare Buttons in top corner */}
                        <div className="absolute top-3 end-3 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSaveToGarage(v.id);
                            }}
                            title={isAr ? 'حفظ في جراجي' : 'Save to My Garage'}
                            className={`min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-bold backdrop-blur-md flex items-center gap-1 transition cursor-pointer ${
                              isSaved
                                ? 'bg-[#16A3AF] text-white'
                                : 'bg-black/60 text-white border border-white/20 hover:bg-black/80'
                            }`}
                          >
                            <Bookmark className="w-3 h-3" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCompareVehicle(v.id);
                            }}
                            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold backdrop-blur-md flex items-center gap-1 transition cursor-pointer ${
                              isCompared
                                ? 'bg-[#D4AF37] text-[#0B0F17]'
                                : 'bg-black/60 text-white border border-white/20 hover:bg-black/80'
                            }`}
                          >
                            {isCompared ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Plus className="w-3 h-3" />
                            )}
                            <span>
                              {isCompared
                                ? isAr
                                  ? 'في المقارنة'
                                  : 'In Compare'
                                : isAr
                                ? 'أضف للمقارنة'
                                : 'Add to Compare'}
                            </span>
                          </button>
                        </div>

                        {/* Cashback Tag if applicable */}
                        {v.cashbackPromoEgp > 0 && (
                          <div className="absolute bottom-2.5 start-3 text-[11px] font-semibold text-emerald-300 bg-black/70 backdrop-blur-sm px-2.5 py-0.5 rounded-md">
                            {isAr
                              ? `كاش باك حتى ${v.cashbackPromoEgp.toLocaleString('en-US')} ج.م`
                              : `Up to ${v.cashbackPromoEgp.toLocaleString('en-US')} EGP Cashback`}
                          </div>
                        )}
                      </div>

                      {/* Card Content: Unboxed Metadata + Customer Spec Badges + Cash & Monthly Price */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <div className="text-[11px] text-slate-400">
                            <span>{v.brand}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{isAr ? v.categoryAr : v.categoryEn}</span>
                          </div>
                          <h3 className="text-sm sm:text-base font-bold text-white">
                            {isAr ? v.modelAr : v.modelEn}
                          </h3>

                          {/* Customer-Friendly Quick Spec Badges (Seats, Range, Powertrain) */}
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-200 font-semibold">
                              {isAr ? `${v.seats} مقاعد` : `${v.seats} Seats`}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#16A3AF]/15 border border-[#16A3AF]/30 text-[#16A3AF] font-bold">
                              {v.evRangeKm > 0
                                ? isAr
                                  ? `${v.evRangeKm} كم كهرباء / ${v.totalRangeKm} كم مدى`
                                  : `${v.evRangeKm}km EV / ${v.totalRangeKm}km Range`
                                : isAr
                                ? `مدى ${v.totalRangeKm} كم`
                                : `${v.totalRangeKm}km Range`}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-semibold">
                              {isAr ? 'استلام فوري' : 'Ready Delivery'}
                            </span>
                          </div>

                          <p className="text-xs text-slate-300">
                            {v.horsepower} · {isAr ? v.warrantyAr : v.warrantyEn}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/10 space-y-3">
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <div className="text-[11px] text-slate-400">
                                {isAr ? 'السعر النقدي الرسمي الشامل' : 'Official Cash Price'}
                              </div>
                              <div
                                className="text-base sm:text-lg font-extrabold font-mono text-[#D4AF37] tabular-nums"
                                dir="ltr"
                              >
                                {v.officialPriceEgp.toLocaleString('en-US')} EGP
                              </div>
                            </div>

                            <div className="text-end">
                              <div className="text-[11px] text-slate-400">
                                {isAr ? 'أو قسط شهري يبدأ من' : 'Or Monthly From'}
                              </div>
                              <div
                                className="text-sm font-extrabold font-mono text-emerald-400 tabular-nums"
                                dir="ltr"
                              >
                                {cardBestQuote.netEffectiveMonthlyBurdenEgp.toLocaleString('en-US')}{' '}
                                EGP/mo
                              </div>
                            </div>
                          </div>

                          {/* Explicit 2-Action Footer: 1-Click Compare Now + Select Model */}
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              data-tour-id={`tour-btn-compare-${v.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleInstantCompareVehicle(v.id);
                              }}
                              className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#111726] border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0F17] text-xs font-extrabold transition flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Columns3 className="w-3.5 h-3.5 shrink-0" />
                              <span>{isAr ? 'قارن الآن' : 'Compare Now'}</span>
                            </button>

                            <button
                              type="button"
                              data-tour-id={`tour-btn-select-${v.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedVehicleId(v.id);
                              }}
                              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                                isSelected
                                  ? 'bg-[#AE383C] text-white'
                                  : 'bg-white/10 text-white hover:bg-white/20'
                              }`}
                            >
                              {isSelected
                                ? isAr
                                  ? 'تم الاختيار ✓'
                                  : 'Selected ✓'
                                : isAr
                                ? 'اختر السيارة'
                                : 'Select Model'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* INTERACTIVE VEHICLE STUDIO CONFIGURATOR (PAINT & WALLBOX) */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-[#16A3AF] shrink-0" />
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {isAr
                        ? 'استوديو تخصيص السيارة (اللون الخارجي والكماليات المعتمدة)'
                        : 'Interactive Vehicle Studio Configurator (Exterior Finish & Accessories)'}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#16A3AF]">
                    {isAr ? selectedColorObj.ar : selectedColorObj.en}
                  </span>
                </div>

                {/* Exterior Paint Swatches */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {EXTERIOR_FINISHES.map((finish) => {
                    const isColorSelected = finish.id === selectedColorId;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedColorId(finish.id)}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                          isColorSelected
                            ? 'border-[#16A3AF] bg-[#16A3AF]/15 text-white'
                            : 'border-white/10 bg-[#111726] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                          style={{ backgroundColor: finish.hex }}
                        />
                        <span>{isAr ? finish.ar : finish.en}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Factory & Dealer Accessories */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <label className="p-3 rounded-xl bg-[#111726] border border-white/10 flex items-center justify-between gap-2 text-xs cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includeHomeWallbox}
                        onChange={(e) => setIncludeHomeWallbox(e.target.checked)}
                        className="w-4 h-4 accent-[#16A3AF]"
                      />
                      <span className="font-bold text-white">
                        {isAr
                          ? 'شاحن منزلي سريع 7kW Wallbox + التركيب'
                          : '7kW Home Wallbox Charger + Installation'}
                      </span>
                    </div>
                    <span className="font-mono text-[#16A3AF] font-bold shrink-0" dir="ltr">
                      +28,500 EGP
                    </span>
                  </label>

                  <label className="p-3 rounded-xl bg-[#111726] border border-white/10 flex items-center justify-between gap-2 text-xs cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includeCeramicProtection}
                        onChange={(e) => setIncludeCeramicProtection(e.target.checked)}
                        className="w-4 h-4 accent-[#16A3AF]"
                      />
                      <span className="font-bold text-white">
                        {isAr
                          ? 'حماية نانو سيراميك وعازل حراري 3M معتمد'
                          : 'Certified 3M Nano-Ceramic & Thermal Tint'}
                      </span>
                    </div>
                    <span className="font-mono text-[#16A3AF] font-bold shrink-0" dir="ltr">
                      +14,500 EGP
                    </span>
                  </label>
                </div>
              </div>

              {/* REEV / Hybrid Fuel Savings Calculator */}
              <div
                data-tour-id="tour-reev-calc"
                className="p-4 sm:p-5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {isAr
                        ? 'حاسبة وفر الوقود الشهري (تقنية المدى الممتد REEV والهجين)'
                        : 'Monthly Fuel-to-Installment Savings Calculator (REEV & Hybrid)'}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">
                    {selectedVehicle.evRangeKm > 0
                      ? `${selectedVehicle.evRangeKm} km Pure EV Range`
                      : `${selectedVehicle.totalRangeKm} km Total Range`}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-300">
                      {isAr
                        ? 'متوسط مشوارك اليومي (ذهاب وعودة بالكم/يوم):'
                        : 'Average Daily Commute (Round-trip km/day):'}
                    </span>
                    <span className="font-mono font-bold text-[#D4AF37] tabular-nums" dir="ltr">
                      {dailyCommuteKm} km/day ({dailyCommuteKm * 26} km/mo)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={180}
                    step={5}
                    value={dailyCommuteKm}
                    onChange={(e) => setDailyCommuteKm(Number(e.target.value))}
                    aria-label={isAr ? 'متوسط المسافة اليومية' : 'Average daily commute km'}
                    className="w-full h-2 accent-[#16A3AF] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                  <div className="p-3 rounded-lg bg-[#111726] border border-white/5">
                    <div className="text-slate-400">
                      {isAr ? 'تغطية القيادة الكهربائية' : 'Pure EV Trip Coverage'}
                    </div>
                    <div className="text-base font-mono font-bold text-emerald-400 tabular-nums mt-1">
                      {selectedVehicle.evRangeKm > 0 ? `${reevOffset.evCoverageRatioPct}%` : 'ICE'}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#111726] border border-white/5">
                    <div className="text-slate-400">
                      {isAr ? 'تكلفة بنزين SUV تقليدية' : 'Conventional SUV Fuel/Mo'}
                    </div>
                    <div
                      className="text-base font-mono font-bold text-slate-200 tabular-nums mt-1"
                      dir="ltr"
                    >
                      {reevOffset.monthlyPetrolCostIceEgp.toLocaleString('en-US')} EGP
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#111726] border border-emerald-500/30">
                    <div className="text-emerald-300">
                      {isAr ? 'الوفر الشهري المباشر' : 'Monthly Fuel Savings'}
                    </div>
                    <div
                      className="text-base font-mono font-bold text-emerald-400 tabular-nums mt-1"
                      dir="ltr"
                    >
                      +{reevOffset.monthlyNetSavingsEgp.toLocaleString('en-US')} EGP/mo
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#111726] border border-[#D4AF37]/30">
                    <div className="text-[#D4AF37]">
                      {isAr ? 'إجمالي وفر 5 سنوات' : '5-Year Total Fuel Savings'}
                    </div>
                    <div
                      className="text-base font-mono font-bold text-[#D4AF37] tabular-nums mt-1"
                      dir="ltr"
                    >
                      {reevOffset.fiveYearNetSavingsEgp.toLocaleString('en-US')} EGP
                    </div>
                  </div>
                </div>
              </div>

              {/* Branch Selection + VIP TEST DRIVE SCHEDULER */}
              <div className="space-y-4">
                <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#AE383C]" />
                  <span>
                    {isAr
                      ? 'اختر فرع المعاينة والاستلام المفضل لديك:'
                      : 'Select Your Preferred Showroom for Inspection & Handover:'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {branchesForHandover.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBranchId(b.id)}
                      className={`min-h-[56px] p-3.5 rounded-xl border text-start transition flex items-center justify-between gap-2 cursor-pointer ${
                        selectedBranchId === b.id
                          ? 'border-[#AE383C] bg-[#182238]'
                          : 'border-white/10 bg-[#0B0F17] hover:border-white/20'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {isAr ? b.nameAr : b.nameEn}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {isAr ? b.slaHours : b.slaHoursEn}
                        </div>
                      </div>
                      <div className="text-end shrink-0">
                        <div className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                          {isAr ? `${b.stockUnits} سيارات متاحة` : `${b.stockUnits} Available`}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* VIP Test-Drive Concierge Card */}
                <div className="p-4 rounded-xl bg-[#0B0F17] border border-[#16A3AF]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#16A3AF] flex items-center gap-1.5">
                      <CalendarCheck className="w-4 h-4" />
                      <span>
                        {isAr
                          ? 'حجز تجربة قيادة فورية (في الفرع أو توصيل لباب المنزل VIP)'
                          : 'Instant VIP Test-Drive Scheduler (Showroom or Doorstep Delivery)'}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setTestDriveMode('showroom')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                          testDriveMode === 'showroom'
                            ? 'bg-[#16A3AF] text-white'
                            : 'bg-[#111726] text-slate-300 border border-white/10'
                        }`}
                      >
                        {isAr ? 'تجربة في الفرع المختار' : 'At Selected Showroom'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTestDriveMode('doorstep')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                          testDriveMode === 'doorstep'
                            ? 'bg-[#16A3AF] text-white'
                            : 'bg-[#111726] text-slate-300 border border-white/10'
                        }`}
                      >
                        {isAr ? 'توصيل سيارة التجربة لمنزلي VIP' : 'VIP Doorstep Delivery'}
                      </button>
                      <select
                        value={testDriveDate}
                        onChange={(e) => setTestDriveDate(e.target.value)}
                        aria-label={isAr ? 'موعد تجربة القيادة' : 'Test drive slot'}
                        className="px-2.5 py-1 rounded-lg bg-[#111726] border border-white/15 text-[11px] text-white outline-none"
                      >
                        <option value="غداً · 11:00 صباحاً">
                          {isAr ? 'غداً · 11:00 صباحاً' : 'Tomorrow · 11:00 AM'}
                        </option>
                        <option value="غداً · 4:00 مساءً">
                          {isAr ? 'غداً · 4:00 مساءً' : 'Tomorrow · 4:00 PM'}
                        </option>
                        <option value="الجمعة القادمة · 2:00 ظهراً">
                          {isAr ? 'الجمعة القادمة · 2:00 ظهراً' : 'This Friday · 2:00 PM'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookVipTestDrive}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#16A3AF] hover:bg-[#11828B] text-white font-bold text-xs transition shrink-0 cursor-pointer"
                  >
                    {testDriveBookedCode
                      ? isAr
                        ? `تم الحجز ✓ (${testDriveBookedCode})`
                        : `Booked ✓ (${testDriveBookedCode})`
                      : isAr
                      ? 'تأكيد تجربة القيادة 19850'
                      : 'Book 19850 Test Drive'}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#AE383C] text-white font-extrabold text-xs sm:text-sm hover:bg-[#942d31] transition cursor-pointer"
                >
                  {isAr
                    ? 'متابعة إلى الخطوة 2: حساب القسط وخيارات التمويل ←'
                    : 'Continue to Step 2: Calculate Installments & Trade-In →'}
                </button>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div
              data-tour-id="tour-finance-rails"
              className="rounded-2xl border border-white/10 bg-[#111726] p-4 sm:p-6 space-y-6"
            >
              <div className="border-b border-white/10 pb-4">
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  {isAr
                    ? 'حاسبة التمويل الموحدة ومقارنة البنوك والشركات'
                    : 'Multi-Bank Financing Calculator & Trade-In Equity'}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  {isAr
                    ? 'اضبط قيمة المقدم ومدة التقسيط وقسيمة استبدال سيارتك القديمة لمقارنة عروض التمويل الـ 5 فوراً.'
                    : 'Adjust your down payment, tenure, and trade-in credit to compare 5 instant financing offers side by side.'}
                </p>
              </div>

              {/* Financial Sliders & Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">
                      {isAr ? 'صافي الدخل الشهري (ج.م):' : 'Net Monthly Income (EGP):'}
                    </span>
                    <span className="font-mono font-bold text-white tabular-nums" dir="ltr">
                      {monthlyIncomeEgp.toLocaleString('en-US')} EGP
                    </span>
                  </div>
                  <input
                    type="range"
                    min={25000}
                    max={250000}
                    step={5000}
                    value={monthlyIncomeEgp}
                    onChange={(e) => setMonthlyIncomeEgp(Number(e.target.value))}
                    aria-label={isAr ? 'صافي الدخل الشهري' : 'Net Monthly Income'}
                    className="w-full h-2 accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="text-[11px] text-slate-400 flex justify-between">
                    <span>
                      {isAr
                        ? 'الحد الأقصى المريح للقسط الشهري (50% من الدخل):'
                        : 'Recommended Max Monthly Installment (50% DBR):'}
                    </span>
                    <span className="font-mono text-[#D4AF37] tabular-nums" dir="ltr">
                      {Math.round(monthlyIncomeEgp * 0.5).toLocaleString('en-US')} EGP/mo
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">
                      {isAr ? 'الدفعة المقدمة النقدية (ج.م):' : 'Cash Down Payment (EGP):'}
                    </span>
                    <span className="font-mono font-bold text-white tabular-nums" dir="ltr">
                      {cashDownPaymentEgp.toLocaleString('en-US')} EGP
                    </span>
                  </div>
                  <input
                    type="range"
                    min={100000}
                    max={Math.round(totalConfiguredVehiclePriceEgp * 0.8)}
                    step={25000}
                    value={cashDownPaymentEgp}
                    onChange={(e) => setCashDownPaymentEgp(Number(e.target.value))}
                    aria-label={isAr ? 'الدفعة المقدمة النقدية' : 'Cash Down Payment'}
                    className="w-full h-2 accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[11px] text-slate-400">
                      {isAr ? 'مدة التقسيط:' : 'Installment Tenure:'}
                    </span>
                    <div className="flex gap-1.5">
                      {[12, 24, 36, 48, 60].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setTenureMonths(m)}
                          className={`min-h-[32px] px-2.5 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                            tenureMonths === m
                              ? 'bg-[#AE383C] text-white'
                              : 'bg-[#111726] text-slate-300 border border-white/10'
                          }`}
                        >
                          {m}m
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* AUA Trade-In Bridge & Leader Insurance Toggle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 text-xs font-bold text-white cursor-pointer">
                      <input
                        type="checkbox"
                        checked={useAuaTradeIn}
                        onChange={(e) => setUseAuaTradeIn(e.target.checked)}
                        className="w-4 h-4 accent-[#16A3AF]"
                      />
                      <ArrowLeftRight className="w-4 h-4 text-[#16A3AF] shrink-0" />
                      <span>
                        {isAr
                          ? 'خصم قيمة سيارتي المستعملة كمقدم (AUA)'
                          : 'Apply Used-Car Trade-In Credit (AUA)'}
                      </span>
                    </label>
                    <span className="text-xs font-mono text-emerald-400 tabular-nums" dir="ltr">
                      {useAuaTradeIn ? `-${auaTradeInValueEgp.toLocaleString('en-US')} EGP` : '0 EGP'}
                    </span>
                  </div>
                  {externalTradeInLabel && useAuaTradeIn && (
                    <div className="px-2.5 py-1.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
                      ✓ {externalTradeInLabel}
                    </div>
                  )}
                  {useAuaTradeIn && (
                    <div className="space-y-1.5">
                      <input
                        type="range"
                        min={150000}
                        max={900000}
                        step={25000}
                        value={auaTradeInValueEgp}
                        onChange={(e) => setAuaTradeInValueEgp(Number(e.target.value))}
                        aria-label={isAr ? 'قيمة السيارة المستعملة' : 'Used car trade-in value'}
                        className="w-full h-2 accent-emerald-400 cursor-pointer"
                      />
                      <div className="text-[11px] text-slate-400">
                        {isAr
                          ? 'تُخصم قيمة سيارتك المستعملة مباشرة من المبلغ الممول لتقليل القسط الشهري.'
                          : 'Your trade-in value is deducted directly from the financed principal.'}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 text-xs font-bold text-white cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeLeaderInsurance}
                        onChange={(e) => setIncludeLeaderInsurance(e.target.checked)}
                        className="w-4 h-4 accent-[#16A3AF]"
                      />
                      <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>
                        {isAr
                          ? 'تأمين شامل مدمج عبر شركة Leader'
                          : 'Comprehensive Auto Insurance via Leader'}
                      </span>
                    </label>
                    <span className="text-[11px] font-mono text-sky-400">
                      {isAr ? 'تغطية شاملة معتمدة' : 'Certified Coverage'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isAr
                      ? 'تغطية تأمينية شاملة مع إصلاح مباشر داخل مراكز خدمة الطارق المعتمدة وتقسيط مدمج مع القسط الشهري.'
                      : 'Full comprehensive coverage with direct claim repairs inside El Tarek 3S centers bundled into your monthly payment.'}
                  </p>
                </div>
              </div>

              {/* 5 Financing Rails Comparison */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-300">
                  {isAr
                    ? 'اختر مسار التمويل الأنسب لك (5 عروض معتمدة):'
                    : 'Choose Your Preferred Financing Rail (5 Verified Offers):'}
                </div>
                <div className="space-y-2.5">
                  {railQuotes.map((q) => {
                    const isSelected = q.railId === selectedRailId;
                    return (
                      <div
                        key={q.railId}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedRailId(q.railId)}
                        onKeyDown={onActivateKey(() => setSelectedRailId(q.railId))}
                        className={`p-4 rounded-xl border transition cursor-pointer ${
                          isSelected
                            ? 'border-[#AE383C] bg-[#182238]'
                            : 'border-white/10 bg-[#0B0F17] hover:border-white/25'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-bold text-white">
                                {isAr ? q.railNameAr : q.railNameEn}
                              </span>
                              <span
                                className={`text-[11px] font-semibold ${
                                  q.isDbrCompliant ? 'text-emerald-400' : 'text-amber-400'
                                }`}
                              >
                                {q.isDbrCompliant
                                  ? isAr
                                    ? `· متوافق مع الدخل (${q.dbrRatioPct}%)`
                                    : `· Income Compatible (${q.dbrRatioPct}%)`
                                  : isAr
                                  ? `· القسط ${q.dbrRatioPct}% من الدخل`
                                  : `· DBR ${q.dbrRatioPct}%`}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 mt-1">
                              {isAr ? q.specialPerksAr : q.specialPerksEn}
                            </p>
                          </div>

                          <div className="text-end" dir="ltr">
                            <div className="text-lg font-mono font-extrabold text-[#D4AF37] tabular-nums">
                              {q.grossMonthlyPaymentEgp.toLocaleString('en-US')} EGP/mo
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                              Financed: {q.financedPrincipalEgp.toLocaleString('en-US')} EGP ·{' '}
                              {q.annualRatePct}%
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* F-04: SMART CBE 50% DBR DEAL-RESCUE ENGINE (Triggers automatically on DBR > 50% or Down-Payment Shortfall) */}
              {dealRescueAnalysis.needsRescue && (
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/25 border-2 border-amber-400/60 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold text-amber-300">
                          {isAr
                            ? 'خطة إنقاذ التمويل الذكية — نضبط لك القسط ليوافق شروط البنك المركزي (50%)'
                            : 'Smart Financing Rescue Plan — Auto-Adjust to Meet CBE 50% Approval Rules'}
                        </h3>
                        <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                          {isAr
                            ? `القسط المختار حالياً (${activeRailQuote.grossMonthlyPaymentEgp.toLocaleString('en-US')} ج.م · ${activeRailQuote.dbrRatioPct}% من الدخل) يتجاوز الحد البنكي المسموح (${dealRescueAnalysis.maxAllowedMonthlyDebtEgp.toLocaleString('en-US')} ج.م/شهر). اختر حلاً بضغطة واحدة للحصول على موافقة فورية:`
                            : `Your selected installment (${activeRailQuote.grossMonthlyPaymentEgp.toLocaleString('en-US')} EGP · ${activeRailQuote.dbrRatioPct}% DBR) exceeds the CBE 50% cap (${dealRescueAnalysis.maxAllowedMonthlyDebtEgp.toLocaleString('en-US')} EGP/mo). Apply a 1-click compliant solution:`}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {dealRescueAnalysis.options.map((opt) => (
                      <div
                        key={opt.id}
                        className="p-3.5 rounded-xl bg-[#0B0F17] border border-emerald-500/40 flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                            <span className="text-emerald-400 font-bold">
                              ✓ {isAr ? `العبء ${opt.resultingDbrPct}%` : `DBR ${opt.resultingDbrPct}%`}
                            </span>
                            <span className="text-[#D4AF37] font-bold" dir="ltr">
                              {opt.resultingMonthlyPaymentEgp.toLocaleString('en-US')} EGP/mo
                            </span>
                          </div>
                          <div className="text-xs font-extrabold text-white">
                            {isAr ? opt.titleAr : opt.titleEn}
                          </div>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            {isAr ? opt.rationaleAr : opt.rationaleEn}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleApplyDealRescue(opt)}
                          className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#0B0F17] font-extrabold text-xs transition cursor-pointer"
                        >
                          {isAr ? 'تطبيق خطة الإنقاذ الآن ✓' : 'Apply Rescue Plan ✓'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {rescueAppliedMessage && !dealRescueAnalysis.needsRescue && (
                <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{rescueAppliedMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRescueAppliedMessage(null)}
                    className="text-emerald-300 hover:text-white font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/15 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  {isAr ? '→ الرجوع لاختيار السيارة' : '← Back to Vehicle Selection'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#AE383C] text-white font-extrabold text-xs sm:text-sm hover:bg-[#942d31] transition cursor-pointer"
                >
                  {isAr
                    ? 'متابعة إلى الخطوة 3: تثبيت السعر وإصدار الحجز ←'
                    : 'Continue to Step 3: Lock Price & Issue Pass →'}
                </button>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div
              data-tour-id="tour-passport-pdi"
              className={`rounded-2xl border p-4 sm:p-6 space-y-6 ${
                viewPersona === 'showroom'
                  ? 'border-[#16A3AF]/60 bg-[#111726]'
                  : 'border-white/10 bg-[#111726]'
              }`}
            >
              {/* PDI Receiver Mode Dedicated Header Banner */}
              {viewPersona === 'showroom' ? (
                <div className="p-4 sm:p-5 rounded-xl bg-[#13232E] border border-[#16A3AF]/50 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold text-[#16A3AF] flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4" />
                        <span>
                          {isAr
                            ? 'وضع المستلم ومهندس التسليم (PDI Receiver & Handover Inspection Mode)'
                            : 'PDI Receiver & Showroom Handover Inspection Mode'}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                        {isAr
                          ? `محضر فحص واستلام السيارة (24 نقطة معتمدة) — ${selectedVehicle.modelAr}`
                          : `Official 24-Point Vehicle Handover & PDI Protocol — ${selectedVehicle.modelEn}`}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setViewPersona('customer');
                        setActiveStep(1);
                      }}
                      className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#AE383C] text-white text-xs font-bold hover:bg-[#942d31] transition cursor-pointer whitespace-nowrap"
                    >
                      {isAr
                        ? '← العودة لوضع المشتري وكتالوج السيارات'
                        : '← Return to Buyer Mode & Catalog'}
                    </button>
                  </div>

                  {/* Live PDI Telemetry Cards (VIN, Paint Microns, Battery/Engine Health, Handover Bay) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="p-3 rounded-lg bg-[#0B0F17] border border-white/10">
                      <div className="text-slate-400">
                        {isAr ? 'رقم الشاسيه المخصص (VIN)' : 'Allocated VIN / Chassis'}
                      </div>
                      <div className="font-mono font-bold text-white mt-1" dir="ltr">
                        LJD-{selectedVehicle.id.toUpperCase().slice(0, 6)}-8492
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0B0F17] border border-white/10">
                      <div className="text-slate-400">
                        {isAr ? 'فحص سُمك طلاء المصنع' : 'Factory Paint Micron Test'}
                      </div>
                      <div className="font-mono font-bold text-emerald-400 mt-1">
                        {isAr ? '118 μm (أصلي 100%)' : '118 μm (100% OEM)'}
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0B0F17] border border-white/10">
                      <div className="text-slate-400">
                        {isAr ? 'كفاءة البطارية والمحرك' : 'Battery & Powertrain Health'}
                      </div>
                      <div className="font-mono font-bold text-[#16A3AF] mt-1">
                        {selectedVehicle.evRangeKm > 0
                          ? 'SOH 100% · SOC 96%'
                          : isAr
                          ? 'فحص OBD-II سليم 100%'
                          : 'OBD-II 100% Pass'}
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0B0F17] border border-white/10">
                      <div className="text-slate-400">
                        {isAr ? 'مهندس الفحص والتسليم' : 'Lead PDI Engineer'}
                      </div>
                      <div className="font-bold text-[#D4AF37] mt-1 truncate">
                        {isAr ? 'م. طارق الحسيني · 19850' : 'Eng. Tarek El-Hosseini'}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border-b border-white/10 pb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-white">
                      {isAr
                        ? 'إصدار جواز تثبيت السعر (72 ساعة) وشهادة الفحص قبل التسليم'
                        : 'Issue 72-Hour Official Price-Lock Pass & 24-Point PDI Certificate'}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      {isAr
                        ? 'أدخل بياناتك لإصدار جواز الحجز الرسمي الموجه مباشرة إلى الفرع المختار وفريق الاستقبال.'
                        : 'Confirm your details to issue your official price-locked booking pass routed directly to your selected showroom.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewPersona('showroom')}
                    className="px-3 py-1.5 rounded-lg bg-[#16A3AF]/15 border border-[#16A3AF]/40 text-xs font-bold text-[#16A3AF] hover:bg-[#16A3AF] hover:text-white transition cursor-pointer"
                  >
                    {isAr ? 'تفعيل وضع المستلم PDI ←' : 'Switch to PDI Receiver Mode →'}
                  </button>
                </div>
              )}

              {/* Customer Info & Consent */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    {isAr ? 'الاسم الكامل للمشتري / المستلم:' : 'Customer / Receiver Full Name:'}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/15 text-xs text-white focus:border-[#16A3AF] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    {isAr ? 'رقم الهاتف المحمول (واتساب):' : 'Mobile Phone (WhatsApp):'}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/15 text-xs text-white font-mono focus:border-[#16A3AF] outline-none"
                  />
                </div>
              </div>

              {/* Privacy Consent */}
              <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2">
                <label className="flex items-start gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pdplConsentGiven}
                    onChange={(e) => setPdplConsentGiven(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#16A3AF] shrink-0"
                  />
                  <span>
                    {isAr
                      ? 'أوافق على مشاركة بيانات الحجز والتمويل ومحضر الاستلام مع شركة الطارق للسيارات والجهة التمويلية المختارة وشركة Leader للتأمين.'
                      : 'I consent to sharing my booking, financing, and PDI handover details with El Tarek Automotive, my selected financing provider, and Leader Insurance.'}
                  </span>
                </label>
                {!pdplConsentGiven && (
                  <div className="text-[11px] text-rose-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? 'يرجى الموافقة على إشعار الخصوصية لإصدار جواز الحجز ومحضر الاستلام.'
                        : 'Please accept the privacy consent to issue your Deal Passport & PDI Certificate.'}
                    </span>
                  </div>
                )}
              </div>

              {/* 24-Point Digital Pre-Delivery Inspection (PDI) Checklist with Quick Actions & Progress Bar */}
              <div
                data-tour-id="tour-pdi-preview"
                className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-white">
                      {isAr
                        ? 'قائمة فحص ما قبل التسليم الموثقة (24 نقطة فحص PDI)'
                        : 'Certified Pre-Delivery Inspection Checklist (24-Point Digital PDI)'}
                    </span>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {isAr
                        ? 'اضغط على أي بند لتأكيد فحصه ومطابقته لمعايير التسليم في صالة عرض الطارق.'
                        : 'Click any item to verify or toggle its inspection status prior to vehicle handover.'}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPdiCheckedIds(PDI_24_CHECKLIST.map((i) => i.id))}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
                    >
                      {isAr ? 'اعتماد الكل (24/24)' : 'Verify All (24/24)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdiCheckedIds([])}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300 hover:text-white cursor-pointer"
                    >
                      {isAr ? 'إعادة ضبط' : 'Reset'}
                    </button>
                    <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                      {pdiCheckedIds.length}/{PDI_24_CHECKLIST.length} (
                      {Math.round((pdiCheckedIds.length / PDI_24_CHECKLIST.length) * 100)}%)
                    </span>
                  </div>
                </div>

                {/* Live PDI Completion Progress Bar */}
                <div className="w-full h-2 rounded-full bg-[#111726] overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-[#16A3AF] to-emerald-400 transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (pdiCheckedIds.length / PDI_24_CHECKLIST.length) * 100
                      )}%`,
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                  {PDI_24_CHECKLIST.map((item) => {
                    const checked = pdiCheckedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => togglePdiItem(item.id)}
                        className={`min-h-[44px] p-2.5 rounded-lg border text-start text-xs flex items-center gap-2 transition cursor-pointer ${
                          checked
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                            : 'border-white/10 bg-[#111726] text-slate-400'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            checked ? 'text-emerald-400' : 'text-slate-600'
                          }`}
                        />
                        <span>{isAr ? item.itemAr : item.itemEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Showroom Advisor Handover Queue Card */}
              {viewPersona === 'showroom' && (
                <div className="p-4 rounded-xl bg-[#182238] border border-[#D4AF37]/40 space-y-2">
                  <div className="text-xs font-bold text-[#D4AF37]">
                    {isAr
                      ? 'اعتماد بوابة التسليم بفرع الطارق (Showroom Handover Queue)'
                      : 'Showroom Sales Advisor & PDI Handover Queue'}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isAr
                      ? `تم ربط محضر الفحص (${pdiPoints}/24 نقطة · ${pdiCheckedIds.length}/${PDI_24_CHECKLIST.length} بنود) بجواز الحجز (${passportCode}) في فرع (${selectedBranchObj.nameAr}) لتسليم السيارة وتفعيل الضمان الرسمي فوراً.`
                      : `PDI Inspection (${pdiPoints}/24 points · ${pdiCheckedIds.length}/${PDI_24_CHECKLIST.length} groups) is linked to Deal Passport (${passportCode}) at (${selectedBranchObj.nameEn}) for immediate handover and warranty activation.`}
                  </p>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (viewPersona === 'showroom') {
                      setViewPersona('customer');
                      setActiveStep(1);
                    } else {
                      setActiveStep(2);
                    }
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/15 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  {viewPersona === 'showroom'
                    ? isAr
                      ? '→ الرجوع لوضع المشتري'
                      : '← Return to Buyer Mode'
                    : isAr
                    ? '→ الرجوع لحاسبة التمويل'
                    : '← Back to Financing Calculator'}
                </button>
                <button
                  type="button"
                  disabled={!pdplConsentGiven || !customerName.trim() || !customerPhone.trim()}
                  onClick={handleIssuePassport}
                  className={`min-h-[48px] px-6 py-3 rounded-xl text-white font-extrabold text-xs sm:text-sm disabled:opacity-40 transition flex items-center justify-center gap-2 cursor-pointer ${
                    viewPersona === 'showroom'
                      ? 'bg-[#16A3AF] hover:bg-[#128791]'
                      : 'bg-[#AE383C] hover:bg-[#942d31]'
                  }`}
                >
                  {viewPersona === 'showroom' ? (
                    <FileCheck2 className="w-4 h-4" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                  <span>
                    {viewPersona === 'showroom'
                      ? isAr
                        ? 'اعتماد محضر الاستلام PDI وإصدار شهادة التسليم النهائية'
                        : 'Approve 24-Point PDI & Issue Final Handover Certificate'
                      : isAr
                      ? 'تأكيد الحجز وتثبيت السعر الرسمي لمدة 72 ساعة'
                      : 'Confirm Booking & Lock Official Price for 72 Hours'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: CONTIGUOUS PURCHASE & DEAL PASSPORT MODULE (4 Cols) */}
        <aside
          id="deal-passport-print-area"
          data-tour-id="tour-passport-card"
          aria-label={isAr ? 'جواز الصفقة الرسمي' : 'Official Deal Passport'}
          className="lg:col-span-4 lg:sticky lg:top-20 space-y-4"
        >
          <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#111726] p-5 space-y-4 overflow-hidden relative">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#AE383C] via-[#16A3AF] to-[#D4AF37]" />
            <div
              data-tour-id="tour-passport-price-badge"
              className="flex items-center justify-between border-b border-white/10 pb-3 pt-1"
            >
              <div>
                <div className="text-[11px] font-mono text-[#D4AF37]">
                  EL TAREK · OFFICIAL DEAL PASSPORT
                </div>
                <div className="text-base font-extrabold text-white mt-0.5 font-mono">
                  {passportCode}
                </div>
              </div>
              <div className="text-end flex flex-col items-end gap-1">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                  <Clock className="w-3.5 h-3.5" />
                  {isAr ? 'مقفل السعر 72 ساعة' : '72h Price-Locked'}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-[#D4AF37] cursor-pointer"
                >
                  <Printer className="w-3 h-3" />
                  <span>{isAr ? 'طباعة عرض السعر' : 'Print Official Quote'}</span>
                </button>
              </div>
            </div>

            {/* TARIQ PASS Verification Stamp + Live 72h Countdown */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0B0F17] border border-white/10">
              <PassportQrStamp seed={`${passportCode}|${selectedVehicle.id}`} />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-[11px] font-bold text-slate-300">
                  {isAr ? 'ختم التحقق الرقمي للجواز' : 'Digital Pass Verification Stamp'}
                </div>
                <div className="text-[10px] font-mono text-slate-500 truncate" dir="ltr">
                  {passportCode} · {selectedVehicle.id}
                </div>
                {passportLocked ? (
                  <div
                    role="timer"
                    aria-live="off"
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-mono font-extrabold tabular-nums ${
                      passportRemainingMs > 0
                        ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-500/15 border border-rose-500/40 text-rose-300'
                    }`}
                    dir="ltr"
                  >
                    <Clock className="w-3 h-3" />
                    <span>{passportCountdownLabel}</span>
                    <span className="font-sans font-semibold text-[10px] opacity-80">
                      {passportRemainingMs > 0
                        ? isAr
                          ? 'متبقي للسعر'
                          : 'left on price'
                        : isAr
                        ? 'انتهت المدة'
                        : 'expired'}
                    </span>
                  </div>
                ) : (
                  <div className="text-[10px] text-slate-500">
                    {isAr
                      ? 'يبدأ عداد 72 ساعة عند تثبيت السعر'
                      : '72h countdown starts when the price is locked'}
                  </div>
                )}
              </div>
            </div>

            {/* Selected Vehicle Studio Preview */}
            <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#080B11]">
              <img
                src={
                  VEHICLE_STUDIO_IMAGES[selectedVehicle.id] ||
                  withBase('/src/assets/images/tariq_pass_deal_lock_verification_1796775680811.jpg')
                }
                alt={isAr ? selectedVehicle.modelAr : selectedVehicle.modelEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="hero-photo-overlay absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent flex items-end justify-between p-3">
                <span className="text-[11px] font-bold text-white truncate max-w-[70%]">
                  {isAr ? selectedBranchObj.nameAr : selectedBranchObj.nameEn}
                </span>
                <span className="text-[11px] font-mono text-[#D4AF37] flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/40 inline-block"
                    style={{ backgroundColor: selectedColorObj.hex }}
                  />
                  {isAr ? 'جاهزة للاستلام' : 'Ready Stock'}
                </span>
              </div>
            </div>

            {/* Itemized Summary Breakdown */}
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">
                  {isAr ? 'المشتري المسجل:' : 'Registered Buyer:'}
                </span>
                <span className="font-bold text-white truncate">{customerName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">
                  {isAr ? 'الطراز واللون المختار:' : 'Model & Finish:'}
                </span>
                <span className="font-bold text-[#D4AF37] text-end">
                  {isAr ? selectedVehicle.modelAr : selectedVehicle.modelEn} ·{' '}
                  {isAr ? selectedColorObj.ar : selectedColorObj.en}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'السعر الرسمي الشامل:' : 'Configured Sticker Price:'}
                </span>
                <span className="font-mono font-bold text-white tabular-nums" dir="ltr">
                  {totalConfiguredVehiclePriceEgp.toLocaleString('en-US')} EGP
                </span>
              </div>
              {accessoriesTotalEgp > 0 && (
                <div className="flex justify-between text-[#16A3AF]">
                  <span>
                    {isAr ? 'باقة الشاحن / الحماية المضافة:' : 'Bundled Wallbox / Protection:'}
                  </span>
                  <span className="font-mono font-bold tabular-nums" dir="ltr">
                    +{accessoriesTotalEgp.toLocaleString('en-US')} EGP
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'مقدم استبدال AUA:' : 'AUA Trade-In Credit:'}
                </span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums" dir="ltr">
                  -{useAuaTradeIn ? auaTradeInValueEgp.toLocaleString('en-US') : '0'} EGP
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'الدفعة المقدمة النقدية:' : 'Cash Down Payment:'}
                </span>
                <span className="font-mono text-slate-200 tabular-nums" dir="ltr">
                  -{cashDownPaymentEgp.toLocaleString('en-US')} EGP
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">
                  {isAr ? 'مسار التمويل:' : 'Financing Rail:'}
                </span>
                <span className="font-semibold text-sky-300 text-end">
                  {isAr ? activeRailQuote.railNameAr : activeRailQuote.railNameEn}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'تأمين Leader الشامل:' : 'Leader Insurance:'}
                </span>
                <span className="font-mono text-slate-200 tabular-nums" dir="ltr">
                  {includeLeaderInsurance
                    ? `${activeRailQuote.leaderInsuranceMonthlyEgp.toLocaleString('en-US')} EGP/mo`
                    : 'Not Bundled'}
                </span>
              </div>

              <div className="border-t border-white/10 pt-2.5 flex justify-between items-center">
                <span className="text-slate-300 font-bold">
                  {isAr ? 'القسط الشهري الإجمالي:' : 'Total Monthly Outflow:'}
                </span>
                <span
                  className="text-base font-mono font-extrabold text-white tabular-nums"
                  dir="ltr"
                >
                  {activeRailQuote.grossMonthlyPaymentEgp.toLocaleString('en-US')} EGP /{' '}
                  {tenureMonths}m
                </span>
              </div>

              {selectedVehicle.evRangeKm > 0 && (
                <div className="flex justify-between items-center text-emerald-400">
                  <span>{isAr ? 'وفر الوقود الكهربائي الشهري:' : 'Monthly EV Fuel Offset:'}</span>
                  <span className="font-mono font-bold tabular-nums" dir="ltr">
                    -{reevOffset.monthlyNetSavingsEgp.toLocaleString('en-US')} EGP/mo
                  </span>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-[#D4AF37]/40 flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-[#D4AF37]">
                    {isAr ? 'صافي التكلفة الشهرية الفعلية' : 'Net Effective Monthly Cost'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {activeRailQuote.isDbrCompliant
                      ? isAr
                        ? `متوافق مع الدخل (${activeRailQuote.dbrRatioPct}%)`
                        : `Within 50% DBR (${activeRailQuote.dbrRatioPct}%)`
                      : isAr
                      ? `نسبة القسط للدخل ${activeRailQuote.dbrRatioPct}%`
                      : `DBR ${activeRailQuote.dbrRatioPct}%`}
                  </div>
                </div>
                <div
                  className="text-lg font-mono font-extrabold text-emerald-400 tabular-nums"
                  dir="ltr"
                >
                  {netEffectiveMonthlyBurden.toLocaleString('en-US')} EGP
                </div>
              </div>
            </div>

            {/* Instant Customer CTA Buttons right inside the Deal Passport Sidebar */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleIssuePassport}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#AE383C] hover:bg-[#942d31] text-white font-extrabold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 shrink-0" />
                <span>
                  {passportLocked
                    ? isAr
                      ? `تم تثبيت السعر ✓ (${passportCode})`
                      : `Price Locked ✓ (${passportCode})`
                    : isAr
                    ? 'تثبيت هذا السعر الرسمي 72 ساعة الآن'
                    : 'Lock This Official Price for 72 Hours'}
                </span>
              </button>

              <div className="no-print grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyDealSummary}
                  className="min-h-[38px] px-2 py-2 rounded-xl bg-[#0B0F17] border border-white/15 text-slate-200 hover:border-[#16A3AF] hover:text-[#16A3AF] font-bold text-[11px] transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {summaryCopied ? (
                    <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>
                    {summaryCopied
                      ? isAr
                        ? 'تم النسخ ✓'
                        : 'Copied ✓'
                      : isAr
                      ? 'نسخ ملخص الجواز'
                      : 'Copy Deal Summary'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="min-h-[38px] px-2 py-2 rounded-xl bg-[#128C7E]/20 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-[#0B0F17] font-bold text-[11px] transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'مشاركة عبر واتساب' : 'Share via WhatsApp'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={openAndScrollToComparator}
                className="w-full min-h-[38px] px-3 py-2 rounded-xl bg-[#0B0F17] border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/15 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Columns3 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isAr
                    ? `مقارنة هذه السيارة مع المنافسين (${comparedIds.length})`
                    : `Compare With Rivals (${comparedIds.length})`}
                </span>
              </button>
            </div>

            {passportLocked && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {isAr
                    ? `تم تأكيد الحجز (${passportCode}) وإرساله لفرع الاستلام ومركز 19850!`
                    : `Booking (${passportCode}) confirmed & dispatched to showroom and 19850!`}
                </span>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* STICKY FLOATING COMPARISON BAR: Always accessible at the bottom when comparator is closed */}
      {!showComparator && comparedIds.length > 0 && (
        <div className="sticky bottom-16 lg:bottom-4 z-20 mx-auto max-w-5xl rounded-2xl border border-[#D4AF37]/60 bg-[#0B0F17]/95 backdrop-blur-md p-3 sm:px-5 shadow-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#D4AF37] flex items-center gap-1.5">
              <Columns3 className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `جاهز للمقارنة (${comparedIds.length} سيارات):`
                  : `Ready to Compare (${comparedIds.length} Cars):`}
              </span>
            </span>
            <div className="hidden sm:flex flex-wrap items-center gap-1.5">
              {comparedIds.map((cid) => {
                const c = catalog.find((v) => v.id === cid);
                if (!c) return null;
                return (
                  <span
                    key={cid}
                    className="px-2 py-0.5 rounded-md bg-white/10 text-[11px] font-bold text-white"
                  >
                    {isAr ? c.modelAr.split(' (')[0] : c.modelEn.split(' (')[0]}
                  </span>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={openAndScrollToComparator}
            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#e3be42] text-[#0B0F17] font-extrabold text-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            <span>
              {isAr
                ? `افتح جدول المقارنة جنباً إلى جنب (${comparedIds.length}) ←`
                : `Open Side-by-Side Comparison (${comparedIds.length}) →`}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
