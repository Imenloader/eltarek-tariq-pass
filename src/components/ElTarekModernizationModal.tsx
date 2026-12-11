import React, { useState, useMemo } from 'react';
import {
  Search,
  Sparkles,
  Car,
  MapPin,
  ArrowLeftRight,
  Wrench,
  Presentation,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Sun,
  Moon,
  Layers,
  Zap,
} from 'lucide-react';
import { EXPANDED_VEHICLES_CATALOG } from '../data/eltarekOperationsData';
import { BRANCHES_DATA, OPPORTUNITIES_15, VehicleModel } from '../data/eltarekIntelligence';

export type AppPrimaryTab = 'demo' | 'maps' | 'aua_b2b' | 'aftersales_crm' | 'nexus' | 'strategy';

interface ElTarekModernizationModalProps {
  lang: 'ar' | 'en';
  isOpen: boolean;
  initialMode: 'search' | 'comparison';
  themeMode: 'dark' | 'light';
  vehiclesCatalog?: VehicleModel[];
  onToggleTheme: () => void;
  onClose: () => void;
  onNavigateTab: (tab: AppPrimaryTab) => void;
  onSelectVehicleFromSearch?: (vehicleId: string) => void;
}

export const ElTarekModernizationModal: React.FC<ElTarekModernizationModalProps> = ({
  lang,
  isOpen,
  initialMode,
  themeMode,
  vehiclesCatalog,
  onToggleTheme,
  onClose,
  onNavigateTab,
  onSelectVehicleFromSearch,
}) => {
  const isAr = lang === 'ar';
  const catalog =
    vehiclesCatalog && vehiclesCatalog.length > 0
      ? vehiclesCatalog
      : EXPANDED_VEHICLES_CATALOG;
  const [activeView, setActiveView] = useState<'search' | 'comparison'>(initialMode);
  const [query, setQuery] = useState<string>('');

  React.useEffect(() => {
    setActiveView(initialMode);
  }, [initialMode, isOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const vehicles = catalog.filter((v) =>
      !q
        ? true
        : v.modelAr.toLowerCase().includes(q) ||
          v.modelEn.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          v.powertrain.toLowerCase().includes(q)
    ).slice(0, 5);

    const branches = BRANCHES_DATA.filter((b) =>
      !q
        ? true
        : b.nameAr.toLowerCase().includes(q) ||
          b.nameEn.toLowerCase().includes(q) ||
          b.govAr.toLowerCase().includes(q) ||
          b.govEn.toLowerCase().includes(q)
    ).slice(0, 4);

    const opportunities = OPPORTUNITIES_15.filter((o) =>
      !q
        ? true
        : o.titleAr.toLowerCase().includes(q) ||
          o.titleEn.toLowerCase().includes(q) ||
          o.id.toLowerCase().includes(q)
    ).slice(0, 3);

    return { vehicles, branches, opportunities };
  }, [query, catalog]);

  if (!isOpen) return null;

  const websiteComparisonRows = [
    {
      dimensionAr: 'الهوية اللونية والخطوط الرسمية (Visual DNA)',
      dimensionEn: 'Brand Color Palette & Typography DNA',
      eltarekLiveAr:
        'eltarekautomotive.com: أحمر الطارق (#AE383C) + رمادي داكن (#221F1F) + خلفية فاتحة (#F9F9F9) · dfskegypt.com: تركواز كهربائي (#16A3AF) + خط Cairo.',
      eltarekLiveEn:
        'eltarekautomotive.com: El Tarek Crimson (#AE383C) + Charcoal (#221F1F) + Light (#F9F9F9) · dfskegypt.com: Electric Teal (#16A3AF) + Cairo font.',
      modernizedAr:
        'دمج الهويتين معاً: خط Cairo الرسمي + أحمر الطارق (#AE383C) + تركواز REEV (#16A3AF) + ذهبي تنفيذي (#D4AF37) مع زر تبديل فوري بين الوضع الليلي الفاخر ووضع صالة العرض النهاري (#F9F9F9).',
      modernizedEn:
        'Unified Brand System: Official Cairo typography + El Tarek Crimson (#AE383C) + DFSK REEV Teal (#16A3AF) + Executive Gold (#D4AF37) with instant Dark/Light Showroom theme toggle.',
    },
    {
      dimensionAr: 'تسعير السيارات وحماية المشتري من الأوفر برايس',
      dimensionEn: 'Vehicle Pricing & Zero-Markup Protection',
      eltarekLiveAr:
        'لا توجد أسعار رسمية على الموقع الأم، وتعارض 16,000 ج.م على البوابات الخارجية، وصفحة العروض /offers على موقع DFSK فارغة تماماً.',
      eltarekLiveEn:
        'Zero prices on corporate site, 16k EGP discrepancy across third-party portals, and an empty /offers page on dfskegypt.com despite 1.135M EGP cashback.',
      modernizedAr:
        'كتالوج تفاعلي لـ ' + catalog.length + ' طرازات بالسعر الرسمي الشامل، مع تخصيص اللون والكماليات وإصدار جواز تثبيت السعر الرسمي 72 ساعة (0% أوفر برايس).',
      modernizedEn:
        'Interactive ' + catalog.length + '-model showroom with official sticker prices, live color/trim configurator, and 72-hour QR Price-Lock Passport (0% dealer markup).',
    },
    {
      dimensionAr: 'حاسبة التمويل والاستبدال والتأمين المدمج',
      dimensionEn: 'Multi-Bank F&I, Trade-In & Insurance Integration',
      eltarekLiveAr:
        'خبر ثابت عن شراكة valU بدون أي حاسبة أقساط، وغياب تام لشركة AUA للاستبدال وشركة Leader للتأمين (#71) وبطاقة IDB.',
      eltarekLiveEn:
        'Static news item on valU partnership with zero calculator; AUA trade-in, Leader Insurance (#71), and IDB co-branded card are completely absent.',
      modernizedAr:
        'محرك تمويل فوري يقارن 5 مسارات (IDB، مرابحة ADIB 4.98%، valU، NBD 0%، Incolease) مع خصم فوري لقيمة السيارة المستعملة عبر AUA وفحص حد الـ 50% DBR.',
      modernizedEn:
        'Real-time 5-rail F&I calculator (IDB, ADIB 4.98%, valU, NBD 0%, Incolease) with instant AUA trade-in down-payment deduction & 50% CBE DBR check.',
    },
    {
      dimensionAr: 'حجز تجربة القيادة وخريطة الفروع الـ 14',
      dimensionEn: 'Test-Drive Booking & 14-Branch Network Map',
      eltarekLiveAr:
        'نموذج تقليدي بطيء، وإغفال فروع GAC المعتمدة في مول العرب والإسكندرية، وعدم وجود تنبيه للمعارض المتشابهة في الاسم بمدينة نصر.',
      eltarekLiveEn:
        'Basic static form, missing authorized GAC showrooms at Mall of Arabia & Alexandria, and no warning against lookalike Nasr City showrooms.',
      modernizedAr:
        'حجز فوري لتجربة القيادة (في الفرع أو أمام منزل العميل VIP Doorstep) + خريطة Google Maps التفاعلية لـ 14 فرعاً ومركز 3S مع التحقق الرسمي من الفروع.',
      modernizedEn:
        '1-click Branch or VIP Doorstep Test-Drive scheduler + interactive Google Maps Platform across all 14 verified showrooms & 3S service centers.',
    },
    {
      dimensionAr: 'البنية البرمجية وبيانات SEO المهيكلة (JSON-LD)',
      dimensionEn: 'Technical Architecture & Schema.org JSON-LD',
      eltarekLiveAr:
        'موقع eltarekautomotive.com يعرض خبر «الموقع قيد التطوير منذ 2023»، وموقع dfskegypt.com يحتوي على رقم وهمي (+201234567890) وعنوان نصي تجريبي في JSON-LD.',
      eltarekLiveEn:
        'eltarekautomotive.com still shows "Website Under Development (2023-06-06)", and dfskegypt.com has placeholder "+201234567890" & dummy Arabic address in JSON-LD.',
      modernizedAr:
        'معمارية React 19 + TypeScript + Firebase Firestore + Google Maps مع بحث فوري (Ctrl+K) وحفظ تلقائي وبيانات AutoDealer JSON-LD موثقة بالخط الساخن 19850.',
      modernizedEn:
        'Modern React 19 + TypeScript + Firestore + Google Maps architecture with Ctrl+K Command Palette, localStorage + Cloud sync, and verified 19850 AutoDealer JSON-LD.',
    },
  ];

  const brainstormedUpgrades = [
    {
      titleAr: '1. مخصص السيارة التفاعلي (اللون الخارجي + الفرش الداخلي + باقة الشاحن المنزلي)',
      titleEn: '1. Interactive Vehicle Studio Configurator (Exterior Finish, Cabin Trim & Wallbox)',
      descAr:
        'يسمح للعميل باختيار اللون الرسمي (أحمر الطارق، تركواز REEV، أسود أوبسيديان، أبيض لؤلؤي) وإضافة شاحن منزلي 7kW مع تحديث السعر والقسط الشهري لحظياً.',
      descEn:
        'Lets buyers customize exterior paint (El Tarek Crimson, DFSK Teal, Obsidian Black, Pearl White) and add a 7kW home wallbox with live installment updates.',
      actionTab: 'demo' as AppPrimaryTab,
    },
    {
      titleAr: '2. حجز تجربة قيادة VIP (في الفرع أو توصيل السيارة لباب المنزل)',
      titleEn: '2. 1-Click VIP Test-Drive Scheduler (Showroom or Doorstep Delivery)',
      descAr:
        'بدلاً من النماذج التقليدية، يمكن للعميل حجز تجربة قيادة لطرازات REEV وe-POWER في مجمع القطامية (4.8★) أو طلب توصيل سيارة التجربة إلى منزله.',
      descEn:
        'Replaces static web forms with an instant Showroom or VIP Doorstep REEV test-drive booking flow connected directly to the 19850 concierge queue.',
      actionTab: 'demo' as AppPrimaryTab,
    },
    {
      titleAr: '3. وضع صالة العرض النهاري والليلي المستوحى من موقع الطارق الرسمي',
      titleEn: '3. Official El Tarek Dual-Theme Engine (Dark Obsidian & Showroom Light Mode)',
      descAr:
        'يدمج ألوان موقع eltarekautomotive.com (#AE383C / #F9F9F9) وموقع dfskegypt.com (#16A3AF) مع إمكانية التبديل الفوري بين الوضع الليلي والنهاري.',
      descEn:
        'Blends eltarekautomotive.com (#AE383C / #F9F9F9) and dfskegypt.com (#16A3AF) palettes with 1-click switching between Dark and Light Showroom themes.',
      actionTab: 'demo' as AppPrimaryTab,
    },
    {
      titleAr: '4. محرك البحث الموحد السريع (Ctrl+K Command Palette)',
      titleEn: '4. Instant Global Command Search (Ctrl+K / Quick Jump)',
      descAr:
        'وصول فوري لأي طراز سيارة أو فرع من الـ 14 فرعاً أو مسار تمويل بنكي أو جدول صيانة دورية في أقل من ثانية.',
      descEn:
        'Sub-second search across all ' + catalog.length + ' vehicle models, 14 branches, 5 bank financing rails, and 3S periodic maintenance schedules.',
      actionTab: 'maps' as AppPrimaryTab,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'البحث السريع ومقارنة الموقع' : 'Global Search & Website Comparison'}
        className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#111726] text-white shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#0B0F17]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveView('search')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                activeView === 'search'
                  ? 'bg-[#AE383C] text-white'
                  : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>
                {isAr ? 'البحث السريع الشامل (Ctrl+K)' : 'Global Quick Search (Ctrl+K)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('comparison')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                activeView === 'comparison'
                  ? 'bg-[#16A3AF] text-white'
                  : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'مقارنة موقع الطارق الرسمي والتحديثات الجديدة'
                  : 'El Tarek Website Comparison & Modernization'}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 text-xs font-bold text-slate-200 hover:border-[#D4AF37] flex items-center gap-1.5 cursor-pointer"
            >
              {themeMode === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{isAr ? 'وضع صالة العرض النهاري' : 'Light Showroom Mode'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#16A3AF]" />
                  <span>{isAr ? 'الوضع الليلي الفاخر' : 'Dark Obsidian Mode'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-slate-200 hover:bg-white/20 cursor-pointer"
            >
              {isAr ? 'إغلاق ✕' : 'Close ✕'}
            </button>
          </div>
        </div>

        {/* VIEW 1: INSTANT COMMAND SEARCH */}
        {activeView === 'search' && (
          <div className="p-4 sm:p-6 space-y-5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث عن طراز سيارة (DFSK E5, X-Trail, Jeep)، فرع (القطامية، الإسكندرية)، أو تمويل...'
                    : 'Search vehicles (DFSK E5, X-Trail, Jeep), branches (Katameya, Alex), or financing...'
                }
                className="w-full min-h-[48px] ps-10 pe-4 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white focus:border-[#16A3AF] outline-none"
              />
            </div>

            {query.trim() && searchResults.vehicles.length === 0 && searchResults.branches.length === 0 && (
              <div role="status" className="rounded-xl border border-white/10 bg-[#0B0F17] p-4 text-xs text-slate-300 text-center">
                {isAr
                  ? `لا توجد نتائج لـ «${query.trim()}» — جرّب اسم طراز أو فرع آخر.`
                  : `No vehicles or branches match "${query.trim()}" — try another model or branch name.`}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Vehicles Matches */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#16A3AF] flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5" />
                  <span>
                    {isAr ? 'طرازات السيارات والأسعار الرسمية' : 'Vehicles & Official Prices'}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {searchResults.vehicles.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        if (onSelectVehicleFromSearch) {
                          onSelectVehicleFromSearch(v.id);
                        }
                        onNavigateTab('demo');
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-white/10 hover:border-[#16A3AF] text-start flex items-center justify-between gap-2 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {isAr ? v.modelAr : v.modelEn}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {v.brand} · {v.horsepower}
                        </div>
                      </div>
                      <span
                        className="text-xs font-mono font-bold text-[#D4AF37] shrink-0 tabular-nums"
                        dir="ltr"
                      >
                        {v.officialPriceEgp.toLocaleString('en-US')} EGP
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Branches & Strategic Modules Matches */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#AE383C] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {isAr ? 'الفروع ومراكز خدمة 3S (14 فرعاً)' : 'Showrooms & 3S Centers (14)'}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.branches.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          onNavigateTab('maps');
                          onClose();
                        }}
                        className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-white/10 hover:border-[#AE383C] text-start flex items-center justify-between gap-2 transition cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            {isAr ? b.nameAr : b.nameEn}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {isAr ? b.govAr : b.govEn} · {isAr ? b.activityAr : b.activityEn}
                          </div>
                        </div>
                        <span className="text-xs font-mono text-emerald-400 shrink-0">
                          {b.rating ? `${b.rating}★` : '19850'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Module Shortcuts */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#D4AF37]">
                    {isAr ? 'وصول سريع لأقسام المنصة' : 'Quick Platform Shortcuts'}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateTab('aua_b2b');
                        onClose();
                      }}
                      className="p-2.5 rounded-xl bg-[#0B0F17] border border-white/10 hover:border-[#D4AF37] text-start text-xs font-bold text-slate-200 flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeftRight className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{isAr ? 'تقييم استبدال AUA' : 'AUA Trade-In'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateTab('aftersales_crm');
                        onClose();
                      }}
                      className="p-2.5 rounded-xl bg-[#0B0F17] border border-white/10 hover:border-[#D4AF37] text-start text-xs font-bold text-slate-200 flex items-center gap-2 cursor-pointer"
                    >
                      <Wrench className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>{isAr ? 'حجز صيانة 3S' : '3S Maintenance'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: EL TAREK LIVE WEBSITE COMPARISON & MODERNIZATION AUDIT */}
        {activeView === 'comparison' && (
          <div className="p-4 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Brand DNA Strip */}
            <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#16A3AF]">
                  {isAr
                    ? 'مقارنة مرجعية حية مع eltarekautomotive.com و dfskegypt.com'
                    : 'Live Benchmark Comparison vs. eltarekautomotive.com & dfskegypt.com'}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {isAr
                    ? 'تطبيق الهوية البصرية الرسمية لشركة الطارق (45+ عاماً) مع ترقية الجيل الجديد'
                    : 'Applying El Tarek’s Official 45-Year Brand DNA with Next-Gen Commerce Modernization'}
                </h3>
              </div>

              {/* Extracted Live Brand Swatches */}
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-[#AE383C] text-white font-bold">
                  #AE383C El Tarek Red
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#16A3AF] text-white font-bold">
                  #16A3AF DFSK Teal
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#221F1F] text-white border border-white/20">
                  #221F1F Charcoal
                </span>
              </div>
            </div>

            {/* Side-by-Side Comparison Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 bg-[#0B0F17]">
                    <th className="py-3 px-3 text-start w-48">
                      {isAr ? 'محور المقارنة' : 'Comparison Dimension'}
                    </th>
                    <th className="py-3 px-3 text-start text-rose-300">
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {isAr
                            ? 'المواقع الحالية (eltarekautomotive.com & dfskegypt.com)'
                            : 'Current Live Sites (eltarekautomotive.com & dfskegypt.com)'}
                        </span>
                      </div>
                    </th>
                    <th className="py-3 px-3 text-start text-emerald-300">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {isAr
                            ? 'التطبيق المطوّر الحديث (El Tarek TARIQ PASS 2.0)'
                            : 'Modernized Web App (El Tarek TARIQ PASS 2.0)'}
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {websiteComparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-3 font-bold text-white align-top">
                        {isAr ? row.dimensionAr : row.dimensionEn}
                      </td>
                      <td className="py-3 px-3 text-slate-300 align-top leading-relaxed">
                        {isAr ? row.eltarekLiveAr : row.eltarekLiveEn}
                      </td>
                      <td className="py-3 px-3 text-emerald-200 align-top leading-relaxed font-medium">
                        {isAr ? row.modernizedAr : row.modernizedEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Brainstormed & Implemented Modern Upgrades */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#D4AF37] flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                <span>
                  {isAr
                    ? 'أفكار التطوير المبتكرة التي تم تنفيذها وتفعيلها في التطبيق:'
                    : 'Brainstormed Modernization Upgrades Live in the Application:'}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {brainstormedUpgrades.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-white">
                        {isAr ? item.titleAr : item.titleEn}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {isAr ? item.descAr : item.descEn}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateTab(item.actionTab);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#16A3AF]/20 border border-[#16A3AF]/50 text-[#16A3AF] hover:bg-[#16A3AF] hover:text-white text-xs font-bold transition cursor-pointer"
                      >
                        {isAr ? 'تجربة الميزة الآن ←' : 'Try Feature Now →'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
