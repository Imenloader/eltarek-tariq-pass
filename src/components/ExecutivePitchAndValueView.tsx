import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  Presentation,
  Mic,
  FolderDown,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertTriangle,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import {
  EXECUTIVE_PITCH_SLIDES,
  DELIVERABLES_LIST,
} from '../data/eltarekIntelligence';
import { calculateDynamicValueModel } from '../utils/valueEngine';
import { withBase } from '../utils/assetUrl';

interface ExecutivePitchAndValueViewProps {
  lang: 'ar' | 'en';
}

export const ExecutivePitchAndValueView: React.FC<ExecutivePitchAndValueViewProps> = ({
  lang,
}) => {
  const isAr = lang === 'ar';
  const [subTab, setSubTab] = useState<'value_pilot' | 'pitch_deck' | 'script_qa' | 'deliverables'>(
    'value_pilot'
  );

  // Dynamic Value Model Sliders (All clearly marked SIMULATED DATA with Baseline: Not Available)
  const [eligibleMonthlyOpportunities, setEligibleMonthlyOpportunities] = useState<number>(2400);
  const [improvementRatePct, setImprovementRatePct] = useState<number>(3.5);
  const [valuePerOutcomeEgp, setValuePerOutcomeEgp] = useState<number>(45000);
  const [verifiedLostOpportunities, setVerifiedLostOpportunities] = useState<number>(35);
  const [recoverableSharePct, setRecoverableSharePct] = useState<number>(40);
  const [crossSellAttachLiftPct, setCrossSellAttachLiftPct] = useState<number>(25);
  const [crossSellValuePerDealEgp, setCrossSellValuePerDealEgp] = useState<number>(14500);

  // Executive Pitch Slide Index
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);

  // Candidate Script Customization
  const [candidateName, setCandidateName] = useState<string>('مرشح منصب مدير التسويق — شركة الطارق للسيارات');

  const valueModelResult = useMemo(
    () =>
      calculateDynamicValueModel({
        eligibleMonthlyOpportunities,
        improvementRatePct,
        valuePerOutcomeEgp,
        verifiedLostOpportunities,
        recoverableSharePct,
        crossSellAttachLiftPct,
        crossSellValuePerDealEgp,
      }),
    [
      eligibleMonthlyOpportunities,
      improvementRatePct,
      valuePerOutcomeEgp,
      verifiedLostOpportunities,
      recoverableSharePct,
      crossSellAttachLiftPct,
      crossSellValuePerDealEgp,
    ]
  );

  const currentSlide = EXECUTIVE_PITCH_SLIDES[currentSlideIdx];

  return (
    <div className="space-y-8">
      {/* Header & Sub-Navigation */}
      <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
            {isAr
              ? 'نموذج القيمة، العرض التنفيذي، والمخرجات الثمانية · VALUE MODEL, PITCH & 8 DELIVERABLES'
              : 'VALUE MODEL, 30–60 DAY PILOT, EXECUTIVE PITCH & 8 DELIVERABLES'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {isAr
              ? 'إثبات الأثر الاقتصادي وخطة الـ 60 يوماً وحزمة التسليم الكاملة'
              : 'Proving Commercial Impact, 60-Day Pilot Roadmap & Complete Deliverable Files'}
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl">
            {isAr
              ? 'التزاماً بالشفافية العلمية، جميع خطوط الأساس الداخلية غير المعلنة موسومة صراحة بـ Baseline: Not Available، وتتيح المعادلات التفاعلية للإدارة إدخال أرقامها الفعلية، مع إمكانية تحميل جميع الملفات الـ 8 مباشرة.'
              : 'All undisclosed internal metrics are explicitly marked Baseline: Not Available. Executives can plug in internal numbers into the live equations and download all 8 project files.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
          {[
            {
              id: 'value_pilot' as const,
              ar: '1. نموذج القيمة التفاعلي وخطة التجربة (30–60 يوماً)',
              en: '1. Dynamic Value Model & 30–60 Day Pilot',
            },
            {
              id: 'pitch_deck' as const,
              ar: '2. العرض التنفيذي لمجلس الإدارة (10 شرائح)',
              en: '2. 10-Slide Executive Pitch Deck',
            },
            {
              id: 'script_qa' as const,
              ar: '3. نص عرض المرشح (5 دقائق) ودفاع الأسئلة الحرجة',
              en: '3. Candidate 5-Min Script & Executive Q&A',
            },
            {
              id: 'deliverables' as const,
              ar: '4. مركز تحميل المخرجات الـ 8 (DOCX / CSV / PPTX / XLSX)',
              en: '4. 8-Deliverable Download Center',
            },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                subTab === t.id
                  ? 'bg-[#D4AF37] text-[#0B0F17]'
                  : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {isAr ? t.ar : t.en}
            </button>
          ))}
        </div>
      </div>

      {/* SUBTAB 1: DYNAMIC VALUE MODEL & 30-60 DAY PILOT */}
      {subTab === 'value_pilot' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Value Equations Controls (Left 7 cols) */}
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {isAr
                      ? 'محاكي معادلات القيمة الاقتصادية (Dynamic Value Model Equations)'
                      : 'Interactive Value Model Equations (Plug-In Internal Baselines)'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {isAr
                      ? 'خط الأساس الداخلي الرسمي: Baseline: Not Available (GAP-02 / GAP-03) — الأرقام أدناه محاكاة تفاعلية.'
                      : 'Official Internal Baseline Status: Baseline: Not Available (GAP-02 / GAP-03). Sliders below are SIMULATED DATA.'}
                  </p>
                </div>
                <span className="text-xs font-mono text-amber-400">
                  {valueModelResult.baselineStatus}
                </span>
              </div>

              {/* Equation 1 Inputs */}
              <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
                <div className="text-xs font-mono text-[#D4AF37] font-bold">
                  Equation 1: Potential Value = Eligible Opportunities × Improvement Rate × Value per Outcome
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'الاستفسارات الشهرية المؤهلة:' : 'Monthly Inquiries:'}
                      </span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        {eligibleMonthlyOpportunities.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={6000}
                      step={100}
                      aria-label={isAr ? 'الفرص الشهرية المؤهلة' : 'Eligible monthly opportunities'}
                      value={eligibleMonthlyOpportunities}
                      onChange={(e) => setEligibleMonthlyOpportunities(Number(e.target.value))}
                      className="w-full accent-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'نسبة تحسن التحويل:' : 'Conversion Lift %:'}
                      </span>
                      <span className="font-mono font-bold text-emerald-400 tabular-nums">
                        +{improvementRatePct}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={8}
                      step={0.5}
                      aria-label={isAr ? 'نسبة التحسن' : 'Improvement rate'}
                      value={improvementRatePct}
                      onChange={(e) => setImprovementRatePct(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'هامش المساهمة/سيارة:' : 'Margin / Unit (EGP):'}
                      </span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        {valuePerOutcomeEgp.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20000}
                      max={90000}
                      step={5000}
                      aria-label={isAr ? 'قيمة النتيجة بالجنيه' : 'Value per outcome (EGP)'}
                      value={valuePerOutcomeEgp}
                      onChange={(e) => setValuePerOutcomeEgp(Number(e.target.value))}
                      className="w-full accent-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              {/* Equation 2 Inputs */}
              <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
                <div className="text-xs font-mono text-sky-400 font-bold">
                  Equation 2: Recovered Opportunities = Verified Lost Opportunities × Recoverable Share
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'الحجوزات المفقودة/المتنازع عليها شهرياً:' : 'Monthly At-Risk/Lost Bookings:'}
                      </span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        {verifiedLostOpportunities}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={120}
                      step={5}
                      aria-label={isAr ? 'الفرص الضائعة الموثقة' : 'Verified lost opportunities'}
                      value={verifiedLostOpportunities}
                      onChange={(e) => setVerifiedLostOpportunities(Number(e.target.value))}
                      className="w-full accent-sky-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'الحصة القابلة للاستعادة بتثبيت السعر وPDI:' : 'Recoverable Share %:'}
                      </span>
                      <span className="font-mono font-bold text-sky-400 tabular-nums">
                        {recoverableSharePct}% ({valueModelResult.recoveredOpportunitiesCount} {isAr ? 'صفقة' : 'deals'})
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={80}
                      step={5}
                      aria-label={isAr ? 'نسبة الاسترداد' : 'Recoverable share'}
                      value={recoverableSharePct}
                      onChange={(e) => setRecoverableSharePct(Number(e.target.value))}
                      className="w-full accent-sky-400"
                    />
                  </div>
                </div>
              </div>

              {/* Cross-Group Bundle Lift (Leader #71 + IDB + AUA) */}
              <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
                <div className="text-xs font-mono text-emerald-400 font-bold">
                  Equation 3: Cross-Group Monetization (Leader Insurance #71 + IDB Card + AUA Trade-In)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'زيادة إرفاق التأمين والتمويل:' : 'Cross-Sell Attach Lift %:'}
                      </span>
                      <span className="font-mono font-bold text-emerald-400 tabular-nums">
                        +{crossSellAttachLiftPct}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={60}
                      step={5}
                      aria-label={isAr ? 'زيادة البيع المتقاطع' : 'Cross-sell attach lift'}
                      value={crossSellAttachLiftPct}
                      onChange={(e) => setCrossSellAttachLiftPct(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isAr ? 'عائد المجموعة الإضافي/صفقة (Leader + F&I):' : 'Cross-Group Commission/Deal:'}
                      </span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        {crossSellValuePerDealEgp.toLocaleString()} EGP
                      </span>
                    </div>
                    <input
                      type="range"
                      min={5000}
                      max={35000}
                      step={1500}
                      aria-label={isAr ? 'قيمة البيع المتقاطع لكل صفقة' : 'Cross-sell value per deal (EGP)'}
                      value={crossSellValuePerDealEgp}
                      onChange={(e) => setCrossSellValuePerDealEgp(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Value Model Output Card (Right 5 cols) */}
            <div className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/50 bg-[#111726] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-mono text-[#D4AF37]">
                    SIMULATED VALUE PROJECTION
                  </span>
                  <span className="text-xs font-mono text-amber-400">
                    {valueModelResult.baselineStatus}
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-[#0B0F17] flex justify-between items-center">
                    <span className="text-slate-300">
                      {isAr ? '1. قيمة التحويل الإضافي (Eq. 1):' : '1. Conversion Lift Value (Eq. 1):'}
                    </span>
                    <span className="text-base font-bold text-white tabular-nums">
                      {valueModelResult.potentialConversionValueEgp.toLocaleString()} EGP/m
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0B0F17] flex justify-between items-center">
                    <span className="text-slate-300">
                      {isAr ? '2. قيمة الصفقات المستعادة (Eq. 2):' : '2. Recovered Bookings Value (Eq. 2):'}
                    </span>
                    <span className="text-base font-bold text-sky-400 tabular-nums">
                      {valueModelResult.recoveredOpportunitiesValueEgp.toLocaleString()} EGP/m
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0B0F17] flex justify-between items-center">
                    <span className="text-slate-300">
                      {isAr ? '3. عائد البيع المتقاطع (Leader #71 + IDB):' : '3. Cross-Group Bundle Yield:'}
                    </span>
                    <span className="text-base font-bold text-emerald-400 tabular-nums">
                      {valueModelResult.crossGroupBundleValueEgp.toLocaleString()} EGP/m
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1A2438] border border-[#D4AF37] space-y-1">
                  <div className="text-xs text-[#D4AF37]">
                    {isAr
                      ? 'إجمالي القيمة الشهرية المحاكاة (SIMULATED MONTHLY IMPACT)'
                      : 'Total Simulated Monthly Commercial Value'}
                  </div>
                  <div className="text-2xl font-bold font-mono text-white tabular-nums">
                    {valueModelResult.totalMonthlyPotentialValueEgp.toLocaleString()} EGP / {isAr ? 'شهر' : 'mo'}
                  </div>
                  <div className="text-xs font-mono text-slate-300 tabular-nums">
                    {isAr ? 'القيمة السنوية المحاكاة: ' : 'Annualized Simulated Run-Rate: '}
                    {valueModelResult.totalAnnualizedPotentialValueEgp.toLocaleString()} EGP / {isAr ? 'سنة' : 'yr'}
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono text-amber-400 bg-amber-500/10 p-3 rounded-xl border border-amber-500/30">
                {valueModelResult.simulationDisclaimer} — Requires internal baseline input from 19850 call logs, branch DMS, and Leader Insurance (#71) attach records.
              </div>
            </div>
          </div>

          {/* 4-Stage Execution & 30-60 Day Pilot Plan */}
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">
              {isAr
                ? 'خطة التنفيذ والتجربة الميدانية من 4 مراحل (30–60 Day Pilot Plan — Katameya, Mall of Arabia & Alexandria Automall)'
                : '4-Stage Execution & 30–60 Day Pilot Plan (Katameya DFSK, Mall of Arabia & Alexandria Automall)'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  stage: 'Stage 1 (Days 1–15)',
                  titleAr: 'حوكمة السعر والامتثال الفوري',
                  titleEn: 'Price Master Lock & PDPL Sprint',
                  itemsAr: [
                    'اعتماد جدول الأسعار الرسمي المؤرخ (observed_at) لإنهاء تعارض الـ 16,000 ج.م على DFSK E5.',
                    'إصلاح نص /terms المؤقت ونشر سياسة خصوصية متوافقة مع قانون 151/2020.',
                    'دمج نقاط خرائط جوجل المكررة (خاصة نقطة مول العرب 3.1★).',
                  ],
                  itemsEn: [
                    'Lock daily timestamped Price Master CSV to eliminate 16k EGP DFSK E5 discrepancy.',
                    'Fix /terms placeholder & publish PDPL Law 151/2020 privacy policy.',
                    'Merge duplicate Google Maps pins (Mall of Arabia 3.1★ pin).',
                  ],
                },
                {
                  stage: 'Stage 2 (Days 16–30)',
                  titleAr: 'إطلاق TARIQ PASS في 3 فروع',
                  titleEn: 'TARIQ PASS Pilot in 3 Flagship Hubs',
                  itemsAr: [
                    'ربط حملات DFSK وحملة الكاش باك بمحرك TARIQ PASS.',
                    'تفعيل مقارنة المسارات الـ 5 (IDB/ADIB/valU/NBD/Incolease) وفحص DBR ≤50%.',
                    'تطبيق التجربة في القطامية (4.8★) ومول العرب (4.1★) وأوتومول الإسكندرية (4.2★).',
                  ],
                  itemsEn: [
                    'Route DFSK & Cashback ads directly into TARIQ PASS.',
                    'Activate 5-rail finance comparison with CBE 50% DBR check + Leader #71.',
                    'Go live across Katameya, Mall of Arabia, and Alexandria Automall.',
                  ],
                },
                {
                  stage: 'Stage 3 (Days 31–45)',
                  titleAr: 'تفعيل فحص PDI الرقمي (24 نقطة)',
                  titleEn: '24-Point Digital PDI & Licensing Tracker',
                  itemsAr: [
                    'إلزامية توقيع شهادة فحص PDI الرقمية (24 نقطة) على الأجهزة اللوحية قبل التسليم.',
                    'تشغيل إشعارات واتساب التلقائية لمراحل الإفراج الجمركي وخطاب المرور.',
                    'تفعيل جسر تقييم الاستبدال الفوري لفرع AUA بمصطفى كامل.',
                  ],
                  itemsEn: [
                    'Mandate 24-point tablet PDI customer sign-off before vehicle handover.',
                    'Enable automated WhatsApp alerts for customs & traffic licensing stages.',
                    'Activate AUA Mostafa Kamel instant trade-in bridge.',
                  ],
                },
                {
                  stage: 'Stage 4 (Days 46–60)',
                  titleAr: 'قياس العائد والتعميم على 15 فرعاً',
                  titleEn: 'Attribution Audit & 15-Branch Scale',
                  itemsAr: [
                    'مقارنة معدل تحويل حاملي جواز TARIQ PASS مقابل زوار المعارض التقليديين.',
                    'قياس نسبة إرفاق وثائق Leader (#71) وتفعيل بطاقات IDB.',
                    'اتخاذ قرار الربط ثنائي الاتجاه مع نظام الـ DMS الداخلي.',
                  ],
                  itemsEn: [
                    'Compare Deal Passport conversion rate vs standard walk-in baseline.',
                    'Audit Leader Insurance (#71) and IDB Mastercard attach lift.',
                    'Approve bi-directional DMS API integration across all 15 branches.',
                  ],
                },
              ].map((st) => (
                <div
                  key={st.stage}
                  className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2.5"
                >
                  <div className="text-xs font-mono font-bold text-[#D4AF37]">{st.stage}</div>
                  <div className="text-sm font-bold text-white">
                    {isAr ? st.titleAr : st.titleEn}
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                    {(isAr ? st.itemsAr : st.itemsEn).map((li, i) => (
                      <li key={i}>{li}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: INTERACTIVE 10-SLIDE EXECUTIVE PITCH DECK */}
      {subTab === 'pitch_deck' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-b from-[#172033] to-[#0E1422] p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-lg bg-[#D4AF37] text-[#0B0F17] font-mono font-bold text-xs">
                  SLIDE {currentSlide.slideNum} / {EXECUTIVE_PITCH_SLIDES.length}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  S-IDs: {currentSlide.sourceIds.join(' · ')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentSlideIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentSlideIdx === 0}
                  className="px-3 py-1.5 rounded-lg bg-[#0B0F17] border border-white/15 text-xs text-white disabled:opacity-40"
                >
                  {isAr ? 'الشريحة السابقة' : '← Prev'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentSlideIdx((prev) =>
                      Math.min(EXECUTIVE_PITCH_SLIDES.length - 1, prev + 1)
                    )
                  }
                  disabled={currentSlideIdx === EXECUTIVE_PITCH_SLIDES.length - 1}
                  className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0F17] font-bold text-xs disabled:opacity-40"
                >
                  {isAr ? 'الشريحة التالية' : 'Next →'}
                </button>
                <a
                  href={withBase('/deliverables/ELTAREK_Executive_Pitch.pptx')}
                  download="ELTAREK_Executive_Pitch.pptx"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-xs text-white hover:bg-white/20"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PPTX</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 py-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                {isAr ? currentSlide.titleAr : currentSlide.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-[#D4AF37] font-medium">
                {isAr ? currentSlide.subtitleAr : currentSlide.subtitleEn}
              </p>

              <div className="space-y-3 pt-4">
                {(isAr ? currentSlide.bulletsAr : currentSlide.bulletsEn).map((b, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-[#0B0F17]/90 border border-white/10 flex items-start gap-3"
                  >
                    <span className="font-mono font-bold text-[#D4AF37] text-sm">
                      0{i + 1}
                    </span>
                    <p className="text-sm text-slate-200 leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Thumbnail Bar */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 pt-4 border-t border-white/10">
              {EXECUTIVE_PITCH_SLIDES.map((s, idx) => (
                <button
                  key={s.slideNum}
                  type="button"
                  onClick={() => setCurrentSlideIdx(idx)}
                  aria-current={idx === currentSlideIdx ? 'step' : undefined}
                  className={`py-2 rounded-lg font-mono text-xs font-bold transition ${
                    idx === currentSlideIdx
                      ? 'bg-[#D4AF37] text-[#0B0F17]'
                      : 'bg-[#0B0F17] text-slate-400 hover:text-white'
                  }`}
                >
                  #{s.slideNum}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: CANDIDATE 5-MINUTE PRESENTATION SCRIPT & EXECUTIVE Q&A */}
      {subTab === 'script_qa' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {isAr
                    ? 'نص العرض التقديمي الشفهي للمرشح (5 دقائق — Marketing Manager Interview Script)'
                    : 'Candidate 5-Minute Executive Presentation Script & Board Q&A Defense'}
                </h2>
                <p className="text-xs text-slate-400">
                  {isAr
                    ? 'مصمم بنبرة تنفيذية واثقة، مبنية على الأدلة، وغير اتهامية، لإظهار عقلية قائد النمو والابتكار التجاري.'
                    : 'Crafted in an evidence-led, non-accusatory executive tone demonstrating commercial & digital leadership.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="rounded-lg bg-[#0B0F17] border border-white/15 px-3 py-1.5 text-xs text-white"
                  aria-label="Candidate Name"
                />
                <a
                  href={withBase('/deliverables/ELTAREK_Candidate_Presentation_Script.docx')}
                  download="ELTAREK_Candidate_Presentation_Script.docx"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0F17] font-bold text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>DOCX</span>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  min: isAr ? 'الدقيقة 01: إعادة تعريف المشكلة' : 'Minute 01: Reframing the Opportunity',
                  textAr: `«صباح الخير، أنا ${candidateName}. عندما ينظر أي مسوّق تقليدي لشركة الطارق من الخارج، سيقترح تحديث الموقع الإلكتروني أو تركيب CRM أو الرد على تقييمات جوجل. هذه خطوات أساسية، لكنها تعالج الأعراض فقط. بعد تحليل 28 ملفاً و72 مصدراً موثقاً، وجدت أن أقوى أصل تملكه مجموعة الطارق هو خندقها التنافسي الفريد: وكالة DFSK الهجينة REEV، توزيع 20+ علامة، ذراع المستعمل AUA، شركة الوساطة التأمينية المرخصة Leader رقم 71، ذراع التأجير التمويلي Incolease، و4 مسارات تمويل وبطاقات مصرفية أحدثها بطاقة IDB/Mastercard في نوفمبر 2026.»`,
                  textEn: `"Good morning. A conventional marketer looking at El Tarek from the outside would propose a website redesign, a standard CRM, or replying to Google reviews. Those treat surface symptoms. After auditing 28 intelligence files and 72 sources, I found that El Tarek's greatest untapped asset is its 7-sector structural moat: exclusive DFSK REEV agency, 20+ brands, AUA Trade-In, FRA-licensed Leader Insurance (#71), Incolease, and 4 financing/card rails including the Nov 2026 IDB Mastercard."`,
                },
                {
                  min: isAr ? 'الدقيقة 02: كشف النقطة العمياء' : 'Minute 02: The Blind Spot Reveal',
                  textAr: '«النقطة العمياء هي أنه في اللحظة التي تنجح فيها حملاتنا التسويقية — مثل كاش باك المليون جنيه على 26 طرازاً — في جذب المشتري، تتسرب هذه القيمة لأن أذرع المجموعة الستة تعمل في جزر منعزلة. المشتري لا يجد سعراً رسمياً مؤرخاً (بل يجد تضارباً بـ 16,000 ج.م خارجياً)، ولا يستطيع حساب كيف يخفض استبدال سيارته عبر AUA ووفر بنزين REEV قسطه الشهري تحت سقف عبء الدين المصرفي DBR 50%، ثم يخشى بعد العربون من تغيّر السعر أو ملاحظات فحص التسليم PDI.»',
                  textEn: '"The blind spot is that the moment our marketing campaigns—like the 1.135M EGP Cashback across 26 models—capture buyer interest, value leaks because those 6 group assets are disconnected. Buyers see a 16,000 EGP price conflict on external portals, cannot calculate how AUA trade-in + REEV petrol savings bring their installment under the CBE 50% DBR cap, and hesitate over post-deposit price changes and PDI quality."',
                },
                {
                  min: isAr ? 'الدقيقة 03–04: العرض الحي لمنصة TARIQ PASS' : 'Minutes 03–04: Live Demo of TARIQ PASS',
                  textAr: '«لذلك صممت وبنيت نموذجاً تفاعلياً حياً لمنصة TARIQ PASS (مسار الطارق الموثّق): في 3 خطوات فقط، يختار العميل سيارته ويرى وفر الوقود الكهربائي الشهري، ثم يخصم قيمة سيارته القديمة عبر AUA ويقارن مسارات التمويل الـ 5 ويدمج تأمين Leader (#71)، ليحصل على "جواز صفقة مؤرخ ومقفل السعر لـ 72 ساعة" متوافق مع قانون حماية المستهلك 181/2018 وقانون البيانات 151/2020، ومرفق بشهادة فحص PDI رقمية من 24 نقطة ومتتبع حي لأوراق الجمارك والترخيص.»',
                  textEn: '"That is why I built TARIQ PASS: in 3 steps, a buyer matches their vehicle with live REEV fuel-offset math, structures their deal across AUA trade-in + all 5 finance rails + Leader Insurance (#71) under the 50% DBR cap, and receives a 72-hour stock-backed Deal-Lock Passport with a 24-point digital PDI checklist and customs/licensing tracker."',
                },
                {
                  min: isAr ? 'الدقيقة 05: خطة الـ 60 يوماً والقرار المطلوب' : 'Minute 05: The 60-Day Pilot Ask',
                  textAr: '«لا نحتاج لانتظار تغيير نظام الـ DMS الداخلي. يمكننا إطلاق التجربة خلال 30 إلى 60 يوماً في 3 مواقع فقط: مجمع القطامية (DFSK)، مول العرب (لمعالجة اختناق التقييمات 3.1★)، وأوتومول الإسكندرية، باستخدام جدول أسعار ومخزون يومي محكوم. هكذا يقود مدير التسويق نمو الإيرادات وحماية السمعة عبر المجموعة كاملة.»',
                  textEn: '"We do not need to wait for a heavy DMS overhaul. We can launch a 60-day pilot across Katameya DFSK, Mall of Arabia, and Alexandria Automall on a daily governed price/stock feed—turning Marketing into El Tarek’s cross-group revenue engine."',
                },
              ].map((sec, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1.5"
                >
                  <div className="text-xs font-mono font-bold text-[#D4AF37]">{sec.min}</div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {isAr ? sec.textAr : sec.textEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: 8-DELIVERABLE DOWNLOAD CENTER */}
      {subTab === 'deliverables' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DELIVERABLES_LIST.map((d) => (
            <div
              key={d.fileName}
              className="rounded-2xl border border-white/10 bg-[#111726] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#D4AF37] font-bold">{d.format}</span>
                  <span className="text-emerald-400">Ready for Download</span>
                </div>
                <div className="text-sm font-bold text-white font-mono">{d.fileName}</div>
                <div className="text-xs font-semibold text-slate-200">
                  {isAr ? d.titleAr : d.titleEn}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {isAr ? d.descAr : d.descEn}
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-end">
                <a
                  href={d.href}
                  download={d.fileName}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B0F17] font-bold text-xs hover:bg-[#e3be42] transition"
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? `تحميل ${d.fileName}` : `Download ${d.fileName}`}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
