import React, { useState } from 'react';
import {
  Search,
  FileText,
  AlertCircle,
  Layers,
  MapPin,
  ShieldAlert,
  Database,
  GitBranch,
  CheckCircle2,
  Eye,
  Compass,
} from 'lucide-react';
import {
  BRANCHES_DATA,
  FILE_AUDIT_28,
} from '../data/eltarekIntelligence';

interface BlindSpotInvestigationHubProps {
  lang: 'ar' | 'en';
}

export const BlindSpotInvestigationHub: React.FC<BlindSpotInvestigationHubProps> = ({
  lang,
}) => {
  const isAr = lang === 'ar';
  const [activeSubTab, setActiveSubTab] = useState<
    'big_reveal' | 'root_cause' | 'file_audit_json' | 'branches_reputation'
  >('big_reveal');
  const [branchFilter, setBranchFilter] = useState<string>('ALL');

  const filteredBranches =
    branchFilter === 'ALL'
      ? BRANCHES_DATA
      : BRANCHES_DATA.filter((b) => b.govEn.toUpperCase() === branchFilter);

  return (
    <div className="space-y-8">
      {/* Header & Sub-Navigation */}
      <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
              {isAr
                ? 'التحقيق الاستقصائي المؤسسي · ENTERPRISE INVESTIGATION & BLIND SPOT ENGINE'
                : 'ENTERPRISE INVESTIGATION & BLIND SPOT DISCOVERY ENGINE'}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {isAr
                ? 'ما يراه الجميع مقابل النقطة العمياء الحقيقية (28 ملفاً و72 مصدراً)'
                : 'What Everyone Sees vs. The Deep Structural Blind Spot (28 Files & 72 Sources)'}
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl">
              {isAr
                ? 'تحليل مبني على قراءة جميع ملفات مجلد Google Drive الـ 28 (بما فيها ملفات El_Tarek_Knowledge_Pack.json الثلاثة المرفوعة وسجلات الأدلة S-001..S-072)، مع فصل صارم بين الحقائق الموثقة والبيانات التاريخية والفرضيات.'
                : 'Synthesized from 100% of the 28 Google Drive intelligence files (including the 3 uploaded El_Tarek_Knowledge_Pack.json files and S-001..S-072 Evidence Ledgers).'}
            </p>
          </div>
        </div>

        {/* Interactive Sub-Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
          {[
            {
              id: 'big_reveal' as const,
              ar: '1. الكشف الكبير والمسارات الخمسة (Tracks A–E)',
              en: '1. The Big Reveal & 5 Discovery Tracks (A–E)',
            },
            {
              id: 'root_cause' as const,
              ar: '2. تحليل السبب الجذري (5 Whys & Service Blueprint)',
              en: '2. Root Cause Analysis (5 Whys & Blueprint)',
            },
            {
              id: 'file_audit_json' as const,
              ar: '3. تدقيق الـ 28 ملفاً وحزم JSON وخريطة الأدلة',
              en: '3. 28-File Audit, JSON Knowledge Packs & Evidence Map',
            },
            {
              id: 'branches_reputation' as const,
              ar: '4. تشريح الفروع الـ 15 والكيانات المنتحلة المستبعدة',
              en: '4. 15-Branch Reputation Audit & Rejected Impersonators',
            },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSubTab(t.id)}
              aria-pressed={activeSubTab === t.id}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === t.id
                  ? 'bg-[#D4AF37] text-[#0B0F17]'
                  : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {isAr ? t.ar : t.en}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: THE BIG REVEAL & 5 DISCOVERY TRACKS */}
      {activeSubTab === 'big_reveal' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* What Everyone Sees */}
            <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-slate-400">
                  {isAr ? 'التشخيص السطحي التقليدي' : 'CONVENTIONAL SURFACE DIAGNOSIS'}
                </span>
                <span className="text-xs font-mono text-slate-400">Symptoms Only</span>
              </div>
              <h2 className="text-xl font-bold text-white">
                {isAr ? 'ما يراه الجميع (الأعراض المنفصلة)' : 'What Everyone Sees (Isolated Symptoms)'}
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="p-3 rounded-xl bg-[#0B0F17] border border-white/5">
                  <strong className="text-white block">
                    {isAr ? 'موقع إلكتروني جامد بلا أسعار أو مخزون (S-001 / S-005 / S-040):' : 'Static Main Website With Zero Prices or Stock (S-001 / S-005 / S-040):'}
                  </strong>
                  {isAr
                    ? 'موقع eltarekautomotive.com يعرض 19 شعار علامة دون كتالوج أو أسعار، يعيد خطأ 404 على robots.txt، ويعرض نصوصاً مؤقتة (Intro Intro / Risk Risk) في /terms.'
                    : 'eltarekautomotive.com displays 19 brand logos with zero prices, 404 robots.txt, and "Intro Intro / Risk Risk" placeholder text on /terms.'}
                </li>
                <li className="p-3 rounded-xl bg-[#0B0F17] border border-white/5">
                  <strong className="text-white block">
                    {isAr ? 'مواقع فرعية منعزلة وصفحة عروض فارغة (S-008 / S-010):' : 'Disconnected Microsites & Empty Offers Page (S-008 / S-010):'}
                  </strong>
                  {isAr
                    ? 'موقع dfskegypt.com لا يعرض أسعار الطرازات، وجداول الصيانة PDF موسومة Not Available، وصفحة العروض تقول "لا توجد عروض حصرية".'
                    : 'dfskegypt.com omits official prices, marks periodic maintenance PDFs as Not Available, and shows an empty /offers page.'}
                </li>
                <li className="p-3 rounded-xl bg-[#0B0F17] border border-white/5">
                  <strong className="text-white block">
                    {isAr ? 'تباين تقييمات خرائط جوجل وصفر ردود إدارية (S-028 / S-034):' : 'Google Maps Rating Spread & 0% Owner Replies (S-028 / S-034):'}
                  </strong>
                  {isAr
                    ? '3,697 مراجعة عبر 17 نقطة؛ تفوق في القطامية (4.8★) ونيسان محرم بك (4.5★) مقابل هبوط النقطة المكررة لمول العرب إلى 3.1★.'
                    : '3,697 reviews across 17 pins; strong scores at Katameya (4.8★) and Nissan 3S (4.5★) vs 3.1★ on Mall of Arabia’s duplicate pin.'}
                </li>
              </ul>
            </div>

            {/* What We Discovered (The Blind Spot) */}
            <div className="rounded-2xl border border-[#D4AF37] bg-gradient-to-b from-[#172033] to-[#111726] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-[#D4AF37]">
                  {isAr ? 'الاكتشاف الاستراتيجي العميق' : 'THE STRATEGIC BLIND SPOT REVEAL'}
                </span>
                <span className="text-xs font-mono text-emerald-400">Confirmed by 18+ S-IDs</span>
              </div>
              <h2 className="text-xl font-bold text-white">
                {isAr
                  ? 'ما اكتشفناه: «فجوة قفل الصفقة وتفكك القيمة عبر المجموعة»'
                  : 'What We Discovered: "The Deal-Lock & Cross-Group Value Chasm"'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {isAr
                  ? 'النقطة العمياء ليست ضعف الموقع في حد ذاته؛ بل أن مجموعة الطارق تمتلك 6 أصول استراتيجية فريدة تحت سقف واحد (وكالة DFSK الهجينة REEV + توزيع 20+ علامة + AUA للمستعمل + شركة وساطة تأمينية مرخصة Leader #71 + تأجير تمويلي Incolease + 4 مسارات تمويل وبطاقات IDB/valU/ADIB/NBD)، لكن هذه الأصول مفصولة تماماً عند لحظة قرار المشتري!'
                  : 'The true blind spot is not just a static website—it is that El Tarek owns 6 unmatched group assets under one roof (DFSK REEV agency, 20+ brands, AUA Used Cars, FRA-licensed Leader Insurance #71, Incolease, and 4 finance/card rails), yet leaves them completely disconnected at the buyer decision moment!'}
              </p>
              <div className="space-y-2.5 text-xs text-slate-200">
                <div className="p-3 rounded-xl bg-[#0B0F17]/90 border border-[#D4AF37]/30">
                  <strong className="text-[#D4AF37] block">
                    {isAr ? '1. نزيف الحملات التسويقية عند لحظة الحساب:' : '1. Campaign Conversion Leakage at the Math Moment:'}
                  </strong>
                  {isAr
                    ? 'حملة كاش باك المليون جنيه (26 طرازاً، S-026) أو بطاقة IDB (نوفمبر 2026، S-007) تولد اهتماماً ضخماً، لكن المشتري المقيد بفائدة 21% وسقف عبء الدين (DBR 50%، S-047) لا يجد أداة تحسب كيف يخفض استبدال سيارته (AUA) ووفر بنزين REEV قسطه الشهري.'
                    : 'Campaigns like the 1.135M EGP Cashback (S-026) or IDB Mastercard (S-007) drive high intent, but buyers constrained by 21% rates and the 50% DBR cap (S-047) cannot calculate how AUA trade-in + REEV fuel savings make the monthly payment affordable.'}
                </div>
                <div className="p-3 rounded-xl bg-[#0B0F17]/90 border border-[#D4AF37]/30">
                  <strong className="text-[#D4AF37] block">
                    {isAr ? '2. فجوة الـ 16,000 ج.م وخوف ما بعد العربون:' : '2. The 16,000 EGP Price Conflict & Post-Deposit Fear:'}
                  </strong>
                  {isAr
                    ? 'غياب السعر الرسمي المؤرخ خلق تضارباً بـ 16,000 ج.م على DFSK E5 وأوفر برايس يصل إلى 1.4 مليون ج.م خارجياً (S-024)، مع خوف المشتري من تغيّر السعر بعد الحجز أو استلام سيارة بعيب PDI (S-034).'
                    : 'Missing official price timestamps created a 16,000 EGP conflict on DFSK E5 and 1.4M EGP market overprice listings (S-024), compounded by fear of post-deposit price hikes and PDI defects (S-034).'}
                </div>
              </div>
            </div>
          </div>

          {/* The 5 Discovery Tracks (Tracks A to E) */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                track: 'Track A',
                titleAr: 'الفرص غير المرئية للإدارة',
                titleEn: 'Invisible Group Synergy',
                bodyAr: 'شركة Leader للوساطة التأمينية (ترخيص #71، 125 مليون ج.م أقساط) وبطاقة IDB الجديدة وذراع AUA للمستعمل تعمل كجزر منفصلة بدلاً من دمجها تلقائياً في كل عرض سعر سيارة.',
                bodyEn: 'Leader Insurance (#71, 125M EGP premiums), IDB Mastercard, and AUA Trade-In operate in silos instead of auto-bundling into every car quote.',
                sId: 'S-003 · S-007 · S-018',
              },
              {
                track: 'Track B',
                titleAr: 'المشاكل المعروفة وسببها الجذري',
                titleEn: 'Root Cause of Known Pains',
                bodyAr: 'ازدحام وتدني تقييم نقطة مول العرب (3.1★) وضغط الخط الساخن 19850 سببهما غياب التأهيل المالي المسبق (DBR ≤50%) واضطرار العميل لزيارة المعرض لمجرد معرفة السعر والقسط.',
                bodyEn: 'Mall of Arabia congestion (3.1★ pin) and 19850 overload stem from forcing buyers to visit/call just to get a timestamped price and DBR-compliant quote.',
                sId: 'S-028 · S-034 · S-037',
              },
              {
                track: 'Track C',
                titleAr: 'القيمة المهدرة في التسويق',
                titleEn: 'Leaked Campaign Value',
                bodyAr: 'إطلاق حملة كاش باك حتى 1,135,000 ج.م على 26 طرازاً في الصحافة بينما صفحة العروض الرسمية فارغة والموقع بلا بيكسل تتبع (GA4/Meta Pixel) يهدر ميزانية الاستحواذ.',
                bodyEn: 'Running 1.135M EGP cashback press campaigns while /offers is empty and analytics tags are absent leaks paid media ROI.',
                sId: 'S-010 · S-017 · S-026',
              },
              {
                track: 'Track D',
                titleAr: 'احتكاك رحلة المشتري المصري',
                titleEn: 'Buyer Journey Friction',
                bodyAr: 'المشتري المصري لسيارة 7 مقاعد هجينة (DFSK E5 REEV) يحتاج لرؤية وفر البنزين الشهري مخصوماً من القسط، ويحتاج لضمان عدم تغير السعر بعد العربون وفحص PDI موثق.',
                bodyEn: 'Egyptian family buyers need REEV fuel savings translated into monthly installment relief, plus a binding price-lock and 24-pt PDI guarantee.',
                sId: 'S-009 · S-024 · S-034',
              },
              {
                track: 'Track E',
                titleAr: 'التموضع التنافسي في السوق',
                titleEn: 'Competitive Positioning',
                bodyAr: 'بينما يتفوق الليثي بحاسبة أقساط وأبو غالي بتطبيق 4.8★ وSylndr بتمويل 10 دقائق، تتفوق الطارق بامتلاك الوكالة (DFSK) والتأمين (#71) والمستعمل (AUA) معاً إذا وحّدتها رقمياً.',
                bodyEn: 'While Ellaithy has an AI catalog and Abou Ghaly has a 4.8★ app, El Tarek can leapfrog both by unifying its OEM agency + #71 insurance + AUA trade-in.',
                sId: 'S-048 · S-049 · S-052',
              },
            ].map((tr) => (
              <div
                key={tr.track}
                className="rounded-xl border border-white/10 bg-[#111726] p-4 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-bold text-[#D4AF37]">{tr.track}</div>
                  <h3 className="text-sm font-bold text-white">
                    {isAr ? tr.titleAr : tr.titleEn}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isAr ? tr.bodyAr : tr.bodyEn}
                  </p>
                </div>
                <div className="text-[11px] font-mono text-slate-400 pt-2 border-t border-white/10">
                  {tr.sId}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ROOT CAUSE ANALYSIS (FIVE WHYS, FISHBONE & SERVICE BLUEPRINT) */}
      {activeSubTab === 'root_cause' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Five Whys Chain */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
              <div className="text-xs font-mono text-[#D4AF37]">
                ROOT CAUSE DIAGNOSTIC · FIVE WHYS ANALYSIS
              </div>
              <h2 className="text-lg font-bold text-white">
                {isAr
                  ? 'تحليل الأسباب الخمسة (Five Whys): لماذا تضيع قيمة الحملات التسويقية؟'
                  : 'Five Whys Chain: Why Do High-Intent Marketing Campaigns Leak Value?'}
              </h2>
              <div className="space-y-3">
                {[
                  {
                    w: 'Why #1',
                    ar: 'لماذا يتردد العميل أو يتسرب بعد رؤية إعلانات الطارق (كاش باك المليون جنيه أو DFSK REEV)؟ — لأنه لا يجد سعراً رسمياً موثقاً ولا يعرف صافي قسطه الشهري الحقيقي (تعارض 16,000 ج.م على المنصات الخارجية S-024).',
                    en: 'Why do buyers hesitate after seeing El Tarek campaigns? Because they find no official timestamped price (16k EGP conflict externally, S-024) and cannot calculate their true net monthly burden.',
                  },
                  {
                    w: 'Why #2',
                    ar: 'لماذا لا يستطيع العميل حساب صافي عبئه الشهري ومقدمه أونلاين؟ — لأن الموقع الأم خالٍ من الأسعار والحاسبات، وموقع DFSK خالٍ من العروض وجداول الصيانة (S-001 / S-010).',
                    en: 'Why can’t buyers calculate their net installment online? Because the main site has zero prices/calculators and dfskegypt.com has empty /offers and missing maintenance PDFs (S-001 / S-010).',
                  },
                  {
                    w: 'Why #3',
                    ar: 'لماذا لا تحل مكالمة 19850 أو زيارة معرض مول العرب المشكلة فوراً؟ — لأن المندوب يقدم وعوداً شفهية غير مربوطة آلياً بتقييم استبدال AUA ولا بمقارنة المسارات التمويلية الخمسة تحت سقف DBR 50% ولا بتأمين Leader (#71).',
                    en: 'Why doesn’t calling 19850 or visiting Mall of Arabia solve it? Because quotes are verbal and disconnected from instant AUA trade-in equity, 5-rail DBR<=50% comparison, and Leader (#71) insurance.',
                  },
                  {
                    w: 'Why #4',
                    ar: 'لماذا ينشأ نزاع أو تقييم سلبي (3.1★ في النقطة المكررة لمول العرب) حتى بعد دفع العربون؟ — بسبب غياب شهادة تثبيت سعر مؤرخة وغياب قائمة فحص PDI رقمية ملزمة ومتتبع لأوراق الجمارك والترخيص (S-034 / S-035).',
                    en: 'Why do disputes occur even after paying a booking deposit? Due to the lack of a stock-backed timestamped price lock, mandatory 24-pt digital PDI sign-off, and live licensing tracker (S-034 / S-035).',
                  },
                  {
                    w: 'Root Cause (#5)',
                    ar: 'السبب الجذري المؤسسي: غياب «طبقة قفل صفقة وهيكلة تنقل موحدة» (Deal-Lock & Cross-Group Structuring Layer) تربط وعود التسويق بأذرع المجموعة الستة والامتثال القانوني (181/2018 و151/2020) في جواز صفقة واحد.',
                    en: 'The Structural Root Cause: Absence of a unified Deal-Lock & Cross-Group Structuring Layer connecting marketing campaigns to all 6 group assets and CPA/PDPL compliance in one Deal Passport.',
                  },
                ].map((item) => (
                  <div
                    key={item.w}
                    className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1"
                  >
                    <div className="text-xs font-mono font-bold text-[#D4AF37]">{item.w}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {isAr ? item.ar : item.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Problem Cards & Service Blueprint Comparison */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
                <div className="text-xs font-mono text-sky-400">
                  EVIDENCE CLASSIFICATION · 4 MANDATORY PROBLEM CARD TYPES
                </div>
                <h2 className="text-lg font-bold text-white">
                  {isAr
                    ? 'بطاقات تصنيف المشكلات حسب درجة اليقين الدليلي'
                    : 'Problem Cards Classified by Evidence Certainty'}
                </h2>
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-emerald-500/30">
                    <div className="font-mono font-bold text-emerald-400">
                      [1. Confirmed by evidence · مؤكد بالدليل المباشر]
                    </div>
                    <p className="text-slate-300 mt-1">
                      {isAr
                        ? 'تضارب أسعار DFSK E5 بـ 16,000 ج.م على المنصات الخارجية (S-024)، خلو الموقع الأم من الأسعار مع نص مؤقت في /terms (S-005)، ازدواجية نقاط خرائط جوجل (مول العرب 3.1★/4.1★، S-028)، وعدم دمج Leader (#71) وبطاقة IDB وAUA رقمياً (S-007/S-018).'
                        : '16,000 EGP price conflict on DFSK E5 (S-024), placeholder /terms text (S-005), duplicate Google Maps pins (Mall of Arabia 3.1★, S-028), and zero digital integration of Leader (#71), IDB card, and AUA (S-007/S-018).'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-sky-500/30">
                    <div className="font-mono font-bold text-sky-400">
                      [2. Strongly supported hypothesis · فرضية مدعومة بقوة]
                    </div>
                    <p className="text-slate-300 mt-1">
                      {isAr
                        ? 'تتكرر إعلانات التوظيف لـ 10+ مندوبي مبيعات وتيليسيلز (S-037) مع شكاوى ضعف المتابعة الهاتفية وتضارب الوعود (S-034) نتيجة غياب التوجيه الآلي للـ Leads وإصدار عروض الأسعار المؤرخة.'
                        : 'Continuous hiring for 10+ sales/telesales roles (S-037) alongside VoC complaints on follow-up and price disputes (S-034) indicates manual lead handling and un-governed verbal quoting.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-amber-500/30">
                    <div className="font-mono font-bold text-amber-400">
                      [3. Plausible but unverified hypothesis · فرضية محتملة تتطلب تحققاً داخلياً]
                    </div>
                    <p className="text-slate-300 mt-1">
                      {isAr
                        ? 'مدى جاهزية نظام الـ DMS الداخلي (المذكور في وظيفة 2023، S-006) للربط اللحظي عبر REST APIs، وحجم التراجع الفعلي في المبيعات بسبب سقف عبء الدين المصرفي (GAP-01 / GAP-03).'
                        : 'API readiness of the internal DMS mentioned in job postings (S-006) and exact internal funnel drop-off percentages (marked Baseline: Not Available — GAP-01 / GAP-03).'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-[#D4AF37]/40">
                    <div className="font-mono font-bold text-[#D4AF37]">
                      [4. Opportunity from market/customer gap · فرصة من فجوة السوق والمشتري]
                    </div>
                    <p className="text-slate-300 mt-1">
                      {isAr
                        ? 'تحويل وفر الوقود الكهربائي في طرازات DFSK REEV (87–129 كم يومياً، S-009) + قيمة استبدال السيارة القديمة (AUA) إلى أداة تسويقية تخفض صافي القسط الشهري تحت سقف الـ DBR 50%.'
                        : 'Translating DFSK REEV daily electric fuel savings (87–129 km EV range, S-009) + AUA trade-in equity into an immediate monthly installment offset under the CBE 50% DBR cap.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 28-FILE AUDIT, JSON KNOWLEDGE PACKS & UNIFIED EVIDENCE MAP */}
      {activeSubTab === 'file_audit_json' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {isAr
                    ? 'سجل تدقيق الملفات الـ 28 في مجلد Google Drive (بما فيها ملفات JSON الثلاثة المرفوعة)'
                    : 'Mandatory File Processing Audit — All 28 Google Drive Files (Including the 3 Uploaded JSON Files)'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isAr
                    ? 'توثيق شفاف لكل ملف تم فتحه وقراءته واستخراج بياناته من الرابط الرسمي 1JDs0PfZ_PIOmNF6tu6OgPSwkP5q04BrG.'
                    : 'Complete transparency log of all 28 files read and extracted from folder 1JDs0PfZ_PIOmNF6tu6OgPSwkP5q04BrG.'}
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400">
                28 / 28 Files Inspected · 3 JSON Packs Parsed
              </span>
            </div>

            <div className="space-y-3">
              {FILE_AUDIT_28.map((fa) => (
                <div
                  key={fa.id}
                  className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#D4AF37] font-bold">{fa.id} · {fa.editionGroup}</span>
                    <span className="text-emerald-400">{fa.status}</span>
                  </div>
                  <div className="text-sm font-bold text-white font-mono">{fa.fileName}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isAr ? fa.keyContentsAr : fa.keyContentsEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Reconciled Contradictions & Historical vs Current Data Separation Table */}
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {isAr
                ? 'جدول فض التعارضات وفصل البيانات التاريخية عن البيانات الحديثة (ديسمبر 2026)'
                : 'Contradiction Reconciliation & Historical vs. Current Data Ledger (Dec 2026)'}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 font-mono">
                    <th className="py-2.5 px-3 text-start">{isAr ? 'البند / الموضوع' : 'Dimension'}</th>
                    <th className="py-2.5 px-3 text-start">{isAr ? 'البيان التاريخي أو المتعارض الأول' : 'Historical / Source A'}</th>
                    <th className="py-2.5 px-3 text-start">{isAr ? 'البيان الأحدث أو المتعارض الثاني' : 'Current / Source B'}</th>
                    <th className="py-2.5 px-3 text-start">{isAr ? 'الحكم التحليلي ومعرف المصدر' : 'Resolution & S-ID'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">
                      {isAr ? 'سنة التأسيس' : 'Founding Year'}
                    </td>
                    <td className="py-3 px-3 font-mono">1976 (الموقع الرسمي S-001/S-002)</td>
                    <td className="py-3 px-3 font-mono">1979 (بيان بنك التنمية الصناعية IDB S-007/S-032)</td>
                    <td className="py-3 px-3">
                      {isAr
                        ? 'تعارض موثق غير محسوم بدون مستخرج السجل التجاري (GAP-04).'
                        : 'Documented discrepancy pending commercial registry extract (GAP-04).'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">
                      {isAr ? 'أسعار DFSK E5 REEV' : 'DFSK E5 REEV Pricing'}
                    </td>
                    <td className="py-3 px-3 font-mono">
                      1,144,900 EGP (إطلاق ديسمبر 2025 — تاريخي S-012)
                    </td>
                    <td className="py-3 px-3 font-mono">
                      1,294,900 EGP رسمي 2027 مقابل 1,278,900 EGP (SPARKD-EV) و1,400,000 EGP متوسط السوق (S-024)
                    </td>
                    <td className="py-3 px-3">
                      {isAr
                        ? 'فصل الأسعار التاريخية عن الحالية، وحل تعارض الـ 16,000 ج.م بطابع زمني رسمي في TARIQ PASS.'
                        : 'Separated Dec 2025 historical price from Dec 2026 MY2027 price; resolved 16k EGP conflict via price timestamp.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">
                      {isAr ? 'نطاق العلامات المعتمدة' : 'Authorized OEM Brands'}
                    </td>
                    <td className="py-3 px-3 font-mono">
                      19 شعار علامة معروضة على الموقع الأم (منها أخطاء إملائية porche / chevorlet — S-003)
                    </td>
                    <td className="py-3 px-3 font-mono">
                      تأكيد مستقل في محددات الوكلاء لـ 6 علامات: DFSK (وكيل حصري)، Nissan 3S، Jeep، Renault، GAC، VW
                    </td>
                    <td className="py-3 px-3">
                      {isAr
                        ? 'التمييز بين «وكالة/توزيع مؤكد من العلامة الأم» و«توزيع متعدد العلامات معروض بالموقع».'
                        : 'Distinguished OEM-locator verified authorizations from general multi-brand retail display.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">
                      {isAr ? 'ادعاء الحصة السوقية 16%' : '16% Market Share Claim'}
                    </td>
                    <td className="py-3 px-3 font-mono">
                      نبذة التوظيف على Tanqeeb تدّعي حصة سوقية ~16% في مصر (S-038)
                    </td>
                    <td className="py-3 px-3 font-mono">
                      مبيعات السوق المصري 172,386 سيارة في 2025 و145,748 في 9 أشهر 2026 (AMIC S-041)
                    </td>
                    <td className="py-3 px-3">
                      {isAr
                        ? 'موسوم [Unverified Self-Claim] في جدول التحقق؛ لا يُبنى عليه نموذج القيمة المالي.'
                        : 'Tagged [Unverified Self-Claim] in Verification Table; excluded from financial baseline.'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 15-BRANCH REPUTATION AUDIT & REJECTED IMPERSONATORS */}
      {activeSubTab === 'branches_reputation' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {isAr
                    ? 'تشريح شبكة الفروع ومراكز الخدمة (17 نقطة خرائط جوجل · 3,697 مراجعة · متوسط مرجح 4.17★ — S-028)'
                    : 'Branch & Service Network Diagnostic (17 Google Maps Pins · 3,697 Reviews · 4.17★ Avg — S-028)'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isAr
                    ? 'مستخرج من El_Tarek_Knowledge_Pack (1).json: يوضح التباين بين مراكز الـ 3S الرائدة واختناق النقطة المكررة في مول العرب.'
                    : 'Extracted from El_Tarek_Knowledge_Pack (1).json: contrasts flagship 3S hubs against the duplicate Mall of Arabia bottleneck.'}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {['ALL', 'CAIRO', 'GIZA', 'ALEXANDRIA', 'GHARBIA'].map((gov) => (
                  <button
                    key={gov}
                    type="button"
                    onClick={() => setBranchFilter(gov)}
                    aria-pressed={branchFilter === gov}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
                      branchFilter === gov
                        ? 'bg-[#D4AF37] text-[#0B0F17]'
                        : 'bg-[#0B0F17] text-slate-300 border border-white/10'
                    }`}
                  >
                    {gov}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredBranches.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#D4AF37] font-bold">{b.id} · {isAr ? b.govAr : b.govEn}</span>
                      <span className="text-slate-400">{b.sourceId}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white">
                      {isAr ? b.nameAr : b.nameEn}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {isAr ? b.activityAr : b.activityEn}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">{b.phone}</span>
                      <span
                        className={`font-bold tabular-nums ${
                          b.rating && b.rating >= 4.4
                            ? 'text-emerald-400'
                            : b.rating && b.rating <= 4.1
                            ? 'text-amber-400'
                            : 'text-slate-300'
                        }`}
                      >
                        {b.rating ? `${b.rating}★ (${b.reviews} reviews)` : 'No Public Pin'}
                      </span>
                    </div>
                    {(b.duplicatePinNoteAr || b.duplicatePinNoteEn) && (
                      <div className="text-[11px] text-amber-300/90 bg-amber-500/10 p-2 rounded-lg">
                        {isAr ? b.duplicatePinNoteAr : b.duplicatePinNoteEn}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rejected Lookalike Entities (Identity Lock Protection - S-036) */}
          <div className="rounded-2xl border border-rose-500/30 bg-[#111726] p-6 space-y-3">
            <div className="text-xs font-mono text-rose-400 uppercase">
              IDENTITY LOCK PROTECTION · REJECTED LOOKALIKE ENTITIES (S-036 — JSON KNOWLEDGE PACK)
            </div>
            <h3 className="text-base font-bold text-white">
              {isAr
                ? 'الكيانات المتشابهة المستبعدة لحماية هوية شركة الطارق للسيارات (Entity Disambiguation)'
                : 'Rejected Lookalike Entities Excluded via 4-Anchor Identity Lock (S-036)'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10">
                <div className="font-bold text-white">1. معرض طارق أوتوموتيف (مدينة نصر — ش إسماعيل القباني)</div>
                <div className="text-slate-400 mt-1">
                  {isAr
                    ? 'مستبعد رسمياً (S-036): مكتب تأجير ومعرض مستقل تماماً يرتبط بحساب تيك توك @mohamedtarek000666؛ حذّر مراجعون على خرائط جوجل من الخلط بينه وبين شركة الطارق (19850).'
                    : 'Excluded (S-036): Unaffiliated Nasr City rental/showroom linked to TikTok @mohamedtarek000666; Google reviewers explicitly warn against confusion with El Tarek (19850).'}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10">
                <div className="font-bold text-white">2. Real Deal Auctions (سابقاً الطارق والإسلام — مدينة نصر)</div>
                <div className="text-slate-400 mt-1">
                  {isAr
                    ? 'مستبعد رسمياً (S-036): كيان مزادات وتجارة سيارات مستقل في 69 ش علي أمين، لا يتبع مجموعة م. طارق إسماعيل.'
                    : 'Excluded (S-036): Independent car auction entity at 69 Ali Amin St., Nasr City, unrelated to El Tarek Group.'}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10">
                <div className="font-bold text-white">3. EL-Tarek Service Center (العمرانية) وآل طارق لقطع الغيار (الطالبية)</div>
                <div className="text-slate-400 mt-1">
                  {isAr
                    ? 'مستبعدان رسمياً (S-036): ورشة محلية ومحل قطع غيار كوري مستقلان في الجيزة بلا أي صلة بالخط الساخن 19850 أو الموقع الرسمي.'
                    : 'Excluded (S-036): Unaffiliated local repair shop in Omrania and Korean spare-parts shop in Talbia.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
