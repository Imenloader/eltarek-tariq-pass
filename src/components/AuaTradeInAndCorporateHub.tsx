import React, { useState, useMemo } from 'react';
import {
  ArrowLeftRight,
  Building2,
  CheckCircle2,
  Share2,
  ShieldCheck,
  TrendingUp,
  Car,
  FileSpreadsheet,
} from 'lucide-react';
import { VehicleModel } from '../data/eltarekIntelligence';
import {
  INITIAL_AUA_USED_INVENTORY,
  AuaUsedVehicle,
  LivePlatformTicket,
  EXPANDED_VEHICLES_CATALOG,
} from '../data/eltarekOperationsData';
import { calculateB2bFleetTco } from '../utils/enterpriseEngine';

interface Props {
  lang: 'ar' | 'en';
  vehiclesCatalog?: VehicleModel[];
  onApplyTradeInToDealPass: (equityEgp: number, carLabel: string) => void;
  onCreateTicket: (ticket: LivePlatformTicket) => void;
}

export default function AuaTradeInAndCorporateHub({
  lang,
  vehiclesCatalog,
  onApplyTradeInToDealPass,
  onCreateTicket,
}: Props) {
  const isAr = lang === 'ar';
  const catalog =
    vehiclesCatalog && vehiclesCatalog.length > 0
      ? vehiclesCatalog
      : EXPANDED_VEHICLES_CATALOG;

  // Section 1: AUA Instant Trade-In Valuation Engine
  const [makeModel, setMakeModel] = useState<string>('Hyundai Tucson 1.6 GDI');
  const [carYear, setCarYear] = useState<number>(2021);
  const [mileageKm, setMileageKm] = useState<number>(52000);
  const [conditionTier, setConditionTier] = useState<'excellent' | 'good' | 'fair'>('excellent');
  const [baseBenchmarkEgp, setBaseBenchmarkEgp] = useState<number>(1050000);
  const [voucherAppliedMsg, setVoucherAppliedMsg] = useState<string | null>(null);

  const valuationResult = useMemo(() => {
    const ageYears = Math.max(0, 2026 - carYear);
    const ageFactor = Math.max(0.52, 1 - ageYears * 0.045);
    const expectedKm = Math.max(15000, ageYears * 18000);
    const kmDelta = mileageKm - expectedKm;
    const kmAdjustment = Math.max(-0.15, Math.min(0.08, -(kmDelta / 100000) * 0.1));
    const condMultiplier =
      conditionTier === 'excellent' ? 1.0 : conditionTier === 'good' ? 0.93 : 0.85;

    const midValue = Math.round(
      (baseBenchmarkEgp * (ageFactor + kmAdjustment) * condMultiplier) / 5000
    ) * 5000;
    const lowRange = Math.round((midValue * 0.96) / 5000) * 5000;
    const highRange = Math.round((midValue * 1.04) / 5000) * 5000;
    return { midValue, lowRange, highRange };
  }, [baseBenchmarkEgp, carYear, mileageKm, conditionTier]);

  const handleIssueTradeInVoucher = () => {
    const code = `AUA-2026-${Math.floor(100 + Math.random() * 900)}`;
    const label = `${makeModel} (${carYear}) — AUA Voucher #${code}`;
    onCreateTicket({
      id: code,
      createdAt: isAr ? 'الآن · استبدال AUA' : 'Just now · AUA Trade-In Desk',
      type: 'AUA_TRADE_IN',
      customerName: isAr ? 'عميل استبدال فوري AUA' : 'AUA Trade-In Customer',
      customerPhone: '01099283746',
      branchId: 'BR-07',
      branchNameAr: 'معرض AUA للمستعمل — مصطفى كامل، الإسكندرية (BR-07)',
      branchNameEn: 'AUA Used Cars — Mostafa Kamel, Alexandria (BR-07)',
      summaryAr: `قسيمة استبدال فوري: ${makeModel} (${carYear}) بقيمة ${valuationResult.midValue.toLocaleString()} ج.م مخصومة من مقدم السيارة الجديدة`,
      summaryEn: `Instant Trade-In Equity Voucher: ${makeModel} (${carYear}) valued at ${valuationResult.midValue.toLocaleString()} EGP applied to down payment`,
      amountEgp: valuationResult.midValue,
      status: 'ASSIGNED_SLA_15M',
    });
    onApplyTradeInToDealPass(valuationResult.midValue, label);
    setVoucherAppliedMsg(
      isAr
        ? `تم إصدار قسيمة الاستبدال (${code}) بقيمة ${valuationResult.midValue.toLocaleString()} ج.م وتطبيقها مباشرة على مقدم جواز TARIQ PASS!`
        : `Trade-In Equity Voucher (${code}) for ${valuationResult.midValue.toLocaleString()} EGP issued and applied to TARIQ PASS down payment!`
    );
  };

  // Section 2: Certified Pre-Owned Inventory & 1-Click Portal Syndication (S-027)
  const [inventory, setInventory] = useState<AuaUsedVehicle[]>(INITIAL_AUA_USED_INVENTORY);

  const togglePortalSyndication = (
    carId: string,
    portal: keyof AuaUsedVehicle['syndicatedPortals']
  ) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === carId
          ? {
              ...item,
              syndicatedPortals: {
                ...item.syndicatedPortals,
                [portal]: !item.syndicatedPortals[portal],
              },
            }
          : item
      )
    );
  };

  const syndicateAllPortals = () => {
    setInventory((prev) =>
      prev.map((item) => ({
        ...item,
        syndicatedPortals: {
          contactCars: true,
          hatla2ee: true,
          dubizzle: true,
          yallaMotor: true,
        },
      }))
    );
  };

  // Section 3: Incolease B2B Corporate Fleet Leasing + Leader Insurance (#71) Desk (F-11)
  const [companyName, setCompanyName] = useState<string>('شركة الدلتا للخدمات اللوجستية ش.م.م');
  const [fleetVehicleId, setFleetVehicleId] = useState<string>('dfsk-e5-2027');
  const [fleetUnits, setFleetUnits] = useState<number>(6);
  const [leaseMonths, setLeaseMonths] = useState<number>(48);
  const [avgDailyFleetKm, setAvgDailyFleetKm] = useState<number>(95);
  const [includeFleetInsurance, setIncludeFleetInsurance] = useState<boolean>(true);
  const [b2bProposalCode, setB2bProposalCode] = useState<string | null>(null);

  const selectedFleetVehicle = useMemo(
    () => catalog.find((v) => v.id === fleetVehicleId) || catalog[0],
    [fleetVehicleId, catalog]
  );

  const fleetFinancials = useMemo(
    () =>
      calculateB2bFleetTco({
        vehicle: selectedFleetVehicle,
        fleetUnits,
        leaseMonths,
        includeLeaderFleetInsurance: includeFleetInsurance,
        avgDailyFleetKmPerCar: avgDailyFleetKm,
      }),
    [selectedFleetVehicle, fleetUnits, leaseMonths, includeFleetInsurance, avgDailyFleetKm]
  );

  const handleIssueB2bFleetProposal = () => {
    const code = `B2B-INC-${Math.floor(1000 + Math.random() * 9000)}`;
    onCreateTicket({
      id: code,
      createdAt: isAr ? 'الآن · أساطيل الشركات Incolease' : 'Just now · Incolease B2B Desk',
      type: 'B2B_FLEET',
      customerName: companyName,
      customerPhone: '19850-CORP',
      branchId: 'BR-11',
      branchNameAr: 'مقر القاهرة والشركات — العجوزة / القطامية (BR-11)',
      branchNameEn: 'Cairo Corporate HQ — Agouza / Katameya (BR-11)',
      summaryAr: `عرض تأجير تمويلي Incolease لعدد ${fleetUnits} سيارات (${selectedFleetVehicle.modelAr}) + وثيقة أسطول Leader #71`,
      summaryEn: `Incolease B2B Financial Lease for ${fleetUnits}x ${selectedFleetVehicle.modelEn} + Leader #71 Fleet Policy`,
      amountEgp: fleetFinancials.totalCashCapexEgp,
      status: 'LOCKED_ACTIVE',
      leaderInsuranceBundled: includeFleetInsurance,
    });
    setB2bProposalCode(code);
  };

  return (
    <div data-tour-id="tour-aua-b2b" className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#D4AF37]">
              {isAr
                ? 'استبدال السيارات المستعملة (AUA) وحلول التأجير التمويلي للشركات (Incolease)'
                : 'AUA Certified Used-Car Trade-In & Incolease Corporate Fleet Solutions'}
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
              {isAr
                ? 'قيّم سيارتك المستعملة كمقدم فوري، أو صمّم عقد أسطول شركتك'
                : 'Value Your Current Car as an Instant Down Payment or Structure a Corporate Fleet Lease'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {isAr
                ? 'احصل على قسيمة تقييم فورية لسيارتك الحالية عبر ذراع المستعمل المعتمد (AUA) وخصمها مباشرة من دفعة المقدم، أو احسب عرض التأجير التمويلي لأسطول شركتك عبر شركة Incolease مع تأمين شامل من Leader.'
                : 'Receive an instant trade-in equity voucher via our AUA Used-Car division applied directly to your down payment, or calculate a tax-efficient corporate financial lease via Incolease and Leader Insurance.'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 bg-[#0B0F17] p-3.5 rounded-xl border border-white/10 text-xs shrink-0">
            <div>
              <div className="text-slate-400">
                {isAr ? 'فحص وتقييم استبدال AUA' : 'AUA Trade-In Inspection'}
              </div>
              <div className="text-base font-extrabold text-emerald-400 font-mono tabular-nums mt-0.5" dir="ltr">
                30-Min Appraisal
              </div>
            </div>
            <div>
              <div className="text-slate-400">
                {isAr ? 'تمويل وتأمين الأساطيل' : 'Fleet Leasing & Cover'}
              </div>
              <div className="text-base font-extrabold text-[#D4AF37] font-mono tabular-nums mt-0.5" dir="ltr">
                Incolease + Leader
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Left = AUA Trade-In Bridge + Portal Syndication, Right = Incolease B2B Fleet Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols): AUA Trade-In Valuation & Multi-Portal Syndication */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <h3 className="text-base font-bold text-white">
                  {isAr
                    ? '1. حاسبة التقييم الفوري للسيارة المستعملة وإصدار قسيمة المقدم (AUA)'
                    : '1. Instant Used-Car Trade-In Valuation & Down-Payment Voucher (AUA)'}
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                {isAr ? 'فرع مصطفى كامل والقاهرة' : 'Alexandria & Cairo AUA'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {isAr ? 'طراز سيارة العميل الحالية:' : 'Customer Current Vehicle:'}
                </label>
                <select
                  aria-label={isAr ? 'Customer current vehicle / الطراز الحالي' : 'Customer current vehicle'}
                  value={baseBenchmarkEgp}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setBaseBenchmarkEgp(val);
                    if (val === 620000) setMakeModel('Nissan Sunny Super Saloon');
                    else if (val === 840000) setMakeModel('MG ZS Comfort 1.5L');
                    else if (val === 1050000) setMakeModel('Hyundai Tucson 1.6 GDI');
                    else setMakeModel('Kia Sportage / VW Tiguan');
                  }}
                  className="w-full rounded-lg bg-[#0B0F17] border border-white/15 px-3 py-2 text-xs text-white"
                >
                  <option value={620000}>Nissan Sunny Super Saloon (Base ~620k EGP)</option>
                  <option value={840000}>MG ZS / Chery Tiggo (Base ~840k EGP)</option>
                  <option value={1050000}>Hyundai Tucson 1.6 GDI (Base ~1.05M EGP)</option>
                  <option value={1350000}>Kia Sportage / VW Tiguan (Base ~1.35M EGP)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {isAr ? 'سنة الصنع والحالة الفنية (120 نقطة فحص):' : 'Model Year & Condition Tier:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label={isAr ? 'سنة الصنع' : 'Model year'}
                    value={carYear}
                    onChange={(e) => setCarYear(Number(e.target.value))}
                    className="rounded-lg bg-[#0B0F17] border border-white/15 px-3 py-2 text-xs text-white font-mono"
                  >
                    {[2024, 2023, 2022, 2021, 2020, 2019, 2018].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label={isAr ? 'حالة السيارة' : 'Condition tier'}
                    value={conditionTier}
                    onChange={(e) =>
                      setConditionTier(e.target.value as 'excellent' | 'good' | 'fair')
                    }
                    className="rounded-lg bg-[#0B0F17] border border-white/15 px-3 py-2 text-xs text-white"
                  >
                    <option value="excellent">{isAr ? 'فابريكا بالكامل' : 'Factory Original'}</option>
                    <option value="good">{isAr ? 'حالة جيدة جداً' : 'Good Condition'}</option>
                    <option value="fair">{isAr ? 'رشة خارجي' : 'Fair / Repainted'}</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300">
                  {isAr ? 'عداد الكيلومترات الحالي:' : 'Current Odometer Mileage:'}
                </span>
                <span className="font-mono font-bold text-[#D4AF37]" dir="ltr">
                  {mileageKm.toLocaleString()} km
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={180000}
                step={5000}
                aria-label={isAr ? 'عداد الكيلومترات' : 'Odometer mileage'}
                value={mileageKm}
                onChange={(e) => setMileageKm(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

            {/* Valuation Output Card */}
            <div className="p-4 rounded-xl bg-[#0B0F17] border border-[#D4AF37]/40 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-400">
                  {isAr
                    ? 'نطاق التقييم المبدئي المعتمد من AUA (مشروط بفحص 30 دقيقة):'
                    : 'AUA Conditional Trade-In Valuation Range (30-min physical check):'}
                </div>
                <div className="text-xl font-black font-mono text-emerald-400 mt-1" dir="ltr">
                  {valuationResult.lowRange.toLocaleString()} –{' '}
                  {valuationResult.highRange.toLocaleString()} EGP
                </div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5" dir="ltr">
                  Recommended Down-Payment Equity Credit: {valuationResult.midValue.toLocaleString()} EGP
                </div>
              </div>

              <button
                type="button"
                onClick={handleIssueTradeInVoucher}
                className="px-4 py-2.5 rounded-xl bg-[#D4AF37] text-[#0B0F17] font-bold text-xs hover:bg-[#e3be42] transition cursor-pointer"
              >
                {isAr
                  ? 'إصدار قسيمة الاستبدال وخصمها من مقدم جواز الصفقة'
                  : 'Issue Equity Voucher & Apply to Deal-Lock'}
              </button>
            </div>

            {voucherAppliedMsg && (
              <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 flex items-center justify-between">
                <span>{voucherAppliedMsg}</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
            )}

            {/* F-08: Zero-Cash Historical Equity Upgrade Program for Returning 3S Owners */}
            <div className="p-3.5 rounded-xl bg-[#141E30] border border-[#16A3AF]/40 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="font-extrabold text-[#16A3AF]">
                  {isAr
                    ? 'برنامج «ترقية بدون مقدم نقدي إضافي» لملاك سيارات 2019–2023 (AUA Zero-Cash Upgrade)'
                    : 'AUA "Zero Additional Cash" Equity Upgrade for 2019–2023 Owners'}
                </div>
                <p className="text-[11px] text-slate-300">
                  {isAr
                    ? 'قيمة سيارتك الحالية بعد الفحص المعتمد تغطي 50%+ من سعر DFSK E5 2027 وتؤهلك فوراً لعرض مرابحة ADIB (4.98%) دون دفع جنيه واحد كاش!'
                    : 'Your current car’s appreciated EGP value covers 50%+ of a new DFSK E5 2027, qualifying you instantly for ADIB 4.98% Murabaha with 0 additional cash down.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleIssueTradeInVoucher}
                className="px-3 py-1.5 rounded-lg bg-[#16A3AF] hover:bg-[#11828B] text-white font-bold text-xs shrink-0 cursor-pointer"
              >
                {isAr ? 'احسب ترقيتي بدون كاش ←' : 'Calculate Zero-Cash Upgrade →'}
              </button>
            </div>
          </div>

          {/* Multi-Portal Certified Used Inventory Syndication (ContactCars, Hatla2ee, Dubizzle, YallaMotor) */}
          <div
            data-tour-id="tour-aua-syndication"
            className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4"
          >
            <div
              data-tour-id="tour-aua-header"
              className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-sky-400" />
                  <span>
                    {isAr
                      ? '2. سيارات مستعملة معتمدة بضمان الفحص الشامل (AUA Certified Pre-Owned)'
                      : '2. AUA Certified Pre-Owned Vehicles (120-Point Inspected)'}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isAr
                    ? 'تصفح السيارات المستعملة المفحوصة في فروع الطارق وAUA مع إمكانية التقسيط الفوري.'
                    : 'Browse certified pre-owned vehicles inspected at El Tarek & AUA showrooms with instant financing.'}
                </p>
              </div>
              <button
                type="button"
                onClick={syndicateAllPortals}
                className="px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold hover:bg-sky-500/30 transition cursor-pointer"
              >
                {isAr ? 'نشر الكل على المنصات الـ 4' : 'Syndicate All to 4 Portals'}
              </button>
            </div>

            <div className="space-y-3">
              {inventory.map((car) => (
                <div
                  key={car.id}
                  className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-[#D4AF37]">
                        {car.id} · {car.inspectionScore}
                      </span>
                      <h4 className="text-sm font-bold text-white mt-0.5">
                        {isAr ? car.titleAr : car.titleEn}
                      </h4>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {isAr ? car.branchAr : car.branchEn}
                      </div>
                    </div>
                    <div className="text-end font-mono" dir="ltr">
                      <div className="text-sm font-bold text-white">
                        {car.priceEgp.toLocaleString()} EGP
                      </div>
                      <div className="text-xs text-emerald-400">
                        From {car.monthlyFromEgp.toLocaleString()} EGP/mo
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
                    <span className="text-slate-400">
                      {isAr ? 'قنوات النشر الرقمي المفعلة:' : 'Active Portal Syndication Feeds:'}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          { key: 'contactCars', label: 'ContactCars' },
                          { key: 'hatla2ee', label: 'Hatla2ee' },
                          { key: 'dubizzle', label: 'Dubizzle' },
                          { key: 'yallaMotor', label: 'YallaMotor' },
                        ] as const
                      ).map((p) => {
                        const active = car.syndicatedPortals[p.key];
                        return (
                          <button
                            key={p.key}
                            type="button"
                            onClick={() => togglePortalSyndication(car.id, p.key)}
                            className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold transition cursor-pointer ${
                              active
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-white/5 text-slate-400 border border-white/10'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {p.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Incolease B2B Corporate Fleet Leasing + Leader Insurance (#71) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#111726] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <h3 className="text-base font-bold text-white">
                    {isAr
                      ? '3. عروض أساطيل الشركات والتأجير التمويلي (Incolease B2B Fleet)'
                      : '3. Corporate Fleet Leasing & Insurance Desk (Incolease & Leader)'}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {isAr
                      ? 'حلول تأجير تمويلي وتأمين أساطيل متكاملة للشركات والمؤسسات'
                      : 'Integrated corporate financial leasing and fleet insurance solutions'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {isAr ? 'اسم الشركة / المؤسسة (B2B Account):' : 'Corporate Entity Name:'}
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full rounded-lg bg-[#0B0F17] border border-white/15 px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {isAr ? 'طراز الأسطول المختار:' : 'Select Fleet Vehicle Model:'}
                </label>
                <select
                  aria-label={isAr ? 'طراز الأسطول' : 'Fleet vehicle model'}
                  value={fleetVehicleId}
                  onChange={(e) => setFleetVehicleId(e.target.value)}
                  className="w-full rounded-lg bg-[#0B0F17] border border-white/15 px-3 py-2 text-xs text-white"
                >
                  {catalog.map((v) => (
                    <option key={v.id} value={v.id}>
                      {isAr ? v.modelAr : v.modelEn} ({v.officialPriceEgp.toLocaleString()} EGP)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">
                    {isAr ? 'عدد سيارات الأسطول (Units):' : 'Fleet Quantity (Units):'}
                  </span>
                  <span className="font-mono font-bold text-[#D4AF37]" dir="ltr">
                    {fleetUnits} Units (Discount -{fleetFinancials.fleetDiscountPct}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={50}
                  step={1}
                  value={fleetUnits}
                  onChange={(e) => setFleetUnits(Number(e.target.value))}
                  aria-label={isAr ? 'عدد سيارات الأسطول' : 'Fleet units'}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">
                    {isAr ? 'متوسط تشغيل السيارة يومياً:' : 'Avg Daily Fleet Mileage/Car:'}
                  </span>
                  <span className="font-mono font-bold text-[#16A3AF]" dir="ltr">
                    {avgDailyFleetKm} km/day
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={180}
                  step={5}
                  value={avgDailyFleetKm}
                  onChange={(e) => setAvgDailyFleetKm(Number(e.target.value))}
                  aria-label={isAr ? 'متوسط التشغيل اليومي للأسطول' : 'Average daily fleet km'}
                  className="w-full accent-[#16A3AF] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-300">
                  {isAr ? 'مدة عقد التأجير التمويلي Incolease:' : 'Incolease Contract Term:'}
                </span>
                <div className="flex gap-1.5">
                  {[24, 36, 48, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setLeaseMonths(m)}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                        leaseMonths === m
                          ? 'bg-[#D4AF37] text-[#0B0F17]'
                          : 'bg-[#0B0F17] text-slate-300 border border-white/10'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-300 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeFleetInsurance}
                  onChange={(e) => setIncludeFleetInsurance(e.target.checked)}
                  className="accent-emerald-400 w-4 h-4"
                />
                <span>
                  {isAr
                    ? 'إرفاق وثيقة تأمين أساطيل موحدة عبر شركة المجموعة Leader Insurance (#71)'
                    : 'Bundle Unified Corporate Fleet Policy via Leader Insurance Brokerage (#71)'}
                </span>
              </label>
            </div>

            {/* Financial Output Summary (F-11: Cash vs. Incolease Tax Shield & REEV Fuel Savings) */}
            <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'إجمالي قيمة الأسطول بعد خصم الشركات:' : 'Net Fleet Cash CapEx:'}
                </span>
                <span className="text-white font-bold" dir="ltr">
                  {fleetFinancials.totalCashCapexEgp.toLocaleString()} EGP
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'السيولة النقدية المحفوظة للشركة (80%):' : 'Upfront Cash Preserved (80%):'}
                </span>
                <span className="text-[#16A3AF] font-bold" dir="ltr">
                  {fleetFinancials.netCashPreservedUpfrontEgp.toLocaleString()} EGP
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'قسط التأجير التمويلي الشهري:' : 'Monthly Incolease Rental:'}
                </span>
                <span className="text-white font-bold" dir="ltr">
                  {fleetFinancials.monthlyLeaseRentalEgp.toLocaleString()} EGP/m
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isAr ? 'تأمين الأسطول Leader (#71):' : 'Leader #71 Fleet Cover:'}
                </span>
                <span className="text-emerald-400" dir="ltr">
                  +{fleetFinancials.leaderFleetInsuranceMonthlyEgp.toLocaleString()} EGP/m
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-[#D4AF37] font-sans font-bold">
                  {isAr ? 'إجمالي الدفعة الشهرية للشركة:' : 'Total Monthly B2B Outflow:'}
                </span>
                <span className="text-base font-bold text-[#D4AF37]" dir="ltr">
                  {fleetFinancials.totalMonthlyB2bOutflowEgp.toLocaleString()} EGP/m
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 space-y-1.5 text-[11px]">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-300 font-sans">
                    {isAr
                      ? 'الوفر الضريبي للشركة (22.5% ضريبة أرباح):'
                      : 'Corporate Tax Shield (22.5% deductible):'}
                  </span>
                  <span className="font-bold text-emerald-400" dir="ltr">
                    ~{fleetFinancials.corporateTaxShield225Egp.toLocaleString()} EGP
                  </span>
                </div>
                {fleetFinancials.fiveYearReevFleetFuelSavingsEgp > 0 && (
                  <div className="flex justify-between items-center pt-1 border-t border-emerald-500/20">
                    <span className="text-[#16A3AF] font-sans font-bold">
                      {isAr
                        ? 'وفر وقود أسطول REEV/هجين خلال 5 سنوات:'
                        : '5-Year REEV Fleet Fuel Savings:'}
                    </span>
                    <span className="font-bold text-[#16A3AF]" dir="ltr">
                      +{fleetFinancials.fiveYearReevFleetFuelSavingsEgp.toLocaleString()} EGP
                    </span>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleIssueB2bFleetProposal}
              className="w-full py-2.5 px-4 rounded-xl bg-[#D4AF37] text-[#0B0F17] font-bold text-xs hover:bg-[#e3be42] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              {isAr
                ? 'إصدار عرض تأجير تمويلي رسمي للشركة وإحالته لمكتب Incolease'
                : 'Generate Official B2B Lease Proposal & Dispatch to Incolease Desk'}
            </button>

            {b2bProposalCode && (
              <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 flex items-center justify-between">
                <span>
                  {isAr
                    ? `تم إصدار عرض أسطول الشركات (${b2bProposalCode}) وإدراجه في طابور CRM 19850!`
                    : `Corporate Fleet Proposal (${b2bProposalCode}) issued & logged in 19850 CRM!`}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
