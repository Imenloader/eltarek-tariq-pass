import { ShowcaseChapterSummary, ShowcaseStep } from './types';

export const SHOWCASE_LOCAL_STORAGE_KEY = 'eltarek_tariq_pass_showcase_seen_v1';

/**
 * 5-Chapter Action-Oriented Executive Walkthrough (~3.8–4.5 minutes total).
 * Preserves the full 28-file research, 72+ sources, 15-opportunity matrix, and 8 deliverables
 * while guiding the audience through real interactive clicks and verified strategic gaps.
 */
export const SHOWCASE_CHAPTERS: ShowcaseChapterSummary[] = [
  {
    chapter: 1,
    titleAr: 'نقطة بداية العميل',
    titleEn: 'Customer Entry Point',
    objectiveAr: 'كيف يبدأ العميل ويكتشف السيارات والأسعار الشاملة من أول شاشة بأقل مجهود.',
    objectiveEn: 'Where a buyer starts, discovers inventory, and filters models with minimal effort.',
    firstStepIndex: 0,
  },
  {
    chapter: 2,
    titleAr: 'من الاكتشاف للقرار',
    titleEn: 'From Discovery to Decision',
    objectiveAr: 'تفاعل حقيقي: اختيار سيارة وفتح المقارنة المباشرة لحسم القرار في شاشة واحدة.',
    objectiveEn: 'Live interaction: select a real vehicle and open side-by-side comparison.',
    firstStepIndex: 2,
  },
  {
    chapter: 3,
    titleAr: 'إزالة عوائق الشراء',
    titleEn: 'Removing Purchase Friction',
    objectiveAr: 'ربط التمويل والاستبدال بتثبيت السعر 72 ساعة وفحص استلام 24 نقطة دون حجز فعلي.',
    objectiveEn: 'Connect 5 finance rails, trade-in, 72h price-lock, and 24-pt PDI safely.',
    firstStepIndex: 5,
  },
  {
    chapter: 4,
    titleAr: 'الفجوات الاستراتيجية',
    titleEn: 'Strategic Blind Spots',
    objectiveAr: 'عرض 3 فجوات موثّقة بالأدلة (ثقة السعر، سمعة الخرائط، ربط AUA والمجموعة).',
    objectiveEn: 'Three high-evidence gaps: pricing trust, Maps reputation, and AUA cross-group value.',
    firstStepIndex: 7,
  },
  {
    chapter: 5,
    titleAr: 'القيمة التنفيذية والتجربة',
    titleEn: 'Executive Value & Pilot',
    objectiveAr: 'ربط تجربة العميل بلوحة العمليات، وخطة 60 يوماً، ومرجع الدراسة والملفات الكاملة.',
    objectiveEn: 'Connect customer actions to operations telemetry, 60-day pilot, and full deliverables.',
    firstStepIndex: 10,
  },
];

export const SHOWCASE_STEPS: ShowcaseStep[] = [
  // =========================================================================
  // CHAPTER 1 — THE CUSTOMER ENTRY POINT (2 scenes)
  // =========================================================================
  {
    id: 'ch1_entry_filter',
    order: 1,
    chapter: 1,
    chapterTitleAr: 'الفصل ١: نقطة بداية العميل',
    chapterTitleEn: 'Chapter 1: Customer Entry Point',
    estimatedSeconds: 18,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'ALL',
      demoSelectedVehicleId: 'dfsk-e5-2027',
      tourId: 'tour-hero',
    },
    badgeAr: 'الفصل ١ / ٥ • نقطة البداية',
    badgeEn: 'Chapter 1 / 5 • Entry Point',
    titleAr: 'نجرّب المنصة سوا: تصفية السيارات المتاحة',
    titleEn: 'Using Tariq Pass Together: Live Brand Filtering',
    narrationAr:
      'أهلاً بحضراتكم في طارق باس. بدل ما نتكلم نظرياً، خلينا نستخدم المنصة سوا كعميل بيدوّر على عربية. اضغط هنا لتصفية سيارات D F S K.',
    narrationEn:
      'Welcome to Tariq Pass. Instead of talking theory, let us use the platform together as a buyer, starting by filtering D F S K models. Click here.',
    interaction: {
      clickTourId: 'tour-filter-dfsk',
      calloutAr: 'اضغط هنا · فلترة DFSK',
      calloutEn: 'Click here · Filter DFSK',
      timing: 'after-narration',
      glideMs: 650,
      settleMs: 700,
    },
  },
  {
    id: 'ch1_catalog_clarity',
    order: 2,
    chapter: 1,
    chapterTitleAr: 'الفصل ١: نقطة بداية العميل',
    chapterTitleEn: 'Chapter 1: Customer Entry Point',
    estimatedSeconds: 15,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      tourId: 'tour-catalog-grid',
    },
    badgeAr: 'الفصل ١ / ٥ • وضوح الاختيار',
    badgeEn: 'Chapter 1 / 5 • Immediate Clarity',
    titleAr: 'سعر رسمي وقسط فوري في أول خطوة',
    titleEn: 'Official Sticker Price & Monthly Estimate Upfront',
    narrationAr:
      'من أول لحظة، العميل بيشوف الطرازات المتاحة بالسعر الرسمي الشامل والقسط التقريبي جنب بعض — من غير ما يضيع وقته بين مصادر متفرقة.',
    narrationEn:
      'Right away, buyers see available models with tax-inclusive prices and estimated monthly payments side by side — eliminating scattered searching.',
  },

  // =========================================================================
  // CHAPTER 2 — FROM DISCOVERY TO DECISION (3 scenes)
  // =========================================================================
  {
    id: 'ch2_select_vehicle',
    order: 3,
    chapter: 2,
    chapterTitleAr: 'الفصل ٢: من الاكتشاف للقرار',
    chapterTitleEn: 'Chapter 2: From Discovery to Decision',
    estimatedSeconds: 12,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-2027',
      tourId: 'tour-btn-select-dfsk-e5-plus-2027',
    },
    badgeAr: 'الفصل ٢ / ٥ • اختيار السيارة',
    badgeEn: 'Chapter 2 / 5 • Select Model',
    titleAr: 'اختيار طراز DFSK E5 Plus من الكتالوج',
    titleEn: 'Selecting DFSK E5 Plus Directly in Catalog',
    narrationAr:
      'دلوقتي خلينا نختار طراز D F S K E5 Plus مباشرة من الكتالوج. اضغط هنا على اختر السيارة.',
    narrationEn:
      'Now let us select the D F S K E5 Plus directly from the catalog. Click Select Model here.',
    interaction: {
      clickTourId: 'tour-btn-select-dfsk-e5-plus-2027',
      calloutAr: 'اضغط هنا · اختر السيارة',
      calloutEn: 'Click · Select Model',
      timing: 'after-narration',
      glideMs: 650,
      settleMs: 750,
    },
  },
  {
    id: 'ch2_open_comparator',
    order: 4,
    chapter: 2,
    chapterTitleAr: 'الفصل ٢: من الاكتشاف للقرار',
    chapterTitleEn: 'Chapter 2: From Discovery to Decision',
    estimatedSeconds: 12,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-plus-2027',
      tourId: 'tour-btn-compare-dfsk-e5-plus-2027',
    },
    badgeAr: 'الفصل ٢ / ٥ • فتح المقارنة',
    badgeEn: 'Chapter 2 / 5 • Open Comparison',
    titleAr: 'تشغيل محرك المقارنة الذكي بنقرة واحدة',
    titleEn: 'Launching the Side-by-Side Comparator',
    narrationAr:
      'وعشان العميل يقارن الفئات من غير حيرة أو حسابات ذهنية، نفتح المقارنة الآن. اضغط هنا.',
    narrationEn:
      'To turn buyer hesitation into quick conviction without mental math, let us open comparison. Click Compare Now.',
    interaction: {
      clickTourId: 'tour-btn-compare-dfsk-e5-plus-2027',
      calloutAr: 'اضغط هنا · قارن الآن',
      calloutEn: 'Click · Compare Now',
      timing: 'after-narration',
      glideMs: 650,
      settleMs: 750,
    },
  },
  {
    id: 'ch2_comparator_result',
    order: 5,
    chapter: 2,
    chapterTitleAr: 'الفصل ٢: من الاكتشاف للقرار',
    chapterTitleEn: 'Chapter 2: From Discovery to Decision',
    estimatedSeconds: 17,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: true,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-plus-2027',
      tourId: 'tour-comparator',
    },
    badgeAr: 'الفصل ٢ / ٥ • نتيجة المقارنة',
    badgeEn: 'Chapter 2 / 5 • Comparison Result',
    titleAr: 'مقارنة السعر والضمان وتكلفة 5 سنوات في شاشة واحدة',
    titleEn: 'Specs, Warranty & 5-Year Cost Aligned Side-by-Side',
    narrationAr:
      'لاحظ اللي ظهر: السعر والمدى والضمان وتكلفة خمس سنين في شاشة واحدة، وده بيخلي العميل يحسم اختياره بثقة جوه الموقع بدل ما يخرج يبحث بره.',
    narrationEn:
      'Notice the result: price, range, warranty, and five-year cost appear side by side, helping shoppers decide inside the site instead of walking away.',
  },

  // =========================================================================
  // CHAPTER 3 — REMOVING FRICTION FROM THE PURCHASE JOURNEY (2 scenes)
  // =========================================================================
  {
    id: 'ch3_finance_tradein',
    order: 6,
    chapter: 3,
    chapterTitleAr: 'الفصل ٣: إزالة عوائق الشراء',
    chapterTitleEn: 'Chapter 3: Removing Purchase Friction',
    estimatedSeconds: 22,
    target: {
      tab: 'demo',
      demoStep: 2,
      demoComparatorOpen: false,
      tourId: 'tour-finance-rails',
    },
    badgeAr: 'الفصل ٣ / ٥ • التمويل والاستبدال',
    badgeEn: 'Chapter 3 / 5 • Finance & Trade-In',
    titleAr: '5 مسارات تمويل مع الاستبدال وسقف البنك المركزي 50%',
    titleEn: '5 Finance Rails, AUA Trade-In & 50% CBE Guardrail',
    narrationAr:
      'انتقلنا للتمويل. هنا العميل بيقارن خمس مسارات بنكية وتمويلية، ويقدر يخصم قيمة عربيته المستعملة كمقدم مع التأمين، والنظام بيتأكد تلقائياً إن القسط ضمن سقف خمسين في المية من الدخل عشان الصفقة ما تترفضش متأخر عند البنك.',
    narrationEn:
      'Now we moved to Step 2. Shoppers compare five financing rails, deduct trade-in credit into their down payment with insurance, and automatically stay within the 50% debt-burden limit before bank submission.',
    interaction: {
      clickTourId: 'tour-stepper-2',
      calloutAr: 'الانتقال · ٢ التمويل والاستبدال',
      calloutEn: 'Go to Step 2 · Finance',
      timing: 'before-narration',
      resultTourId: 'tour-finance-rails',
      glideMs: 650,
      settleMs: 650,
    },
  },
  {
    id: 'ch3_lock_pdi',
    order: 7,
    chapter: 3,
    chapterTitleAr: 'الفصل ٣: إزالة عوائق الشراء',
    chapterTitleEn: 'Chapter 3: Removing Purchase Friction',
    estimatedSeconds: 22,
    target: {
      tab: 'demo',
      demoStep: 3,
      demoComparatorOpen: false,
      tourId: 'tour-pdi-preview',
    },
    badgeAr: 'الفصل ٣ / ٥ • تثبيت السعر وPDI',
    badgeEn: 'Chapter 3 / 5 • Price-Lock & PDI',
    titleAr: 'حماية السعر 72 ساعة وفحص استلام رقمي من 24 نقطة',
    titleEn: '72-Hour Price-Lock Concept & 24-Point Digital PDI',
    narrationAr:
      'وفي الخطوة التالتة — بدون إرسال أي حجز فعلي — العميل بيشوف ميزة تثبيت السعر اتنين وسبعين ساعة وقائمة فحص استلام من أربعة وعشرين نقطة. ده بيطمن المشتري قبل زيارة الفرع وبيقلل خلافات التسليم.',
    narrationEn:
      'In Step 3 — without submitting a live booking — buyers preview the 72-hour price-lock pass and 24-point handover checklist, giving price certainty before visiting a branch and reducing delivery disputes.',
    interaction: {
      clickTourId: 'tour-stepper-3',
      calloutAr: 'الانتقال · ٣ تثبيت السعر وPDI',
      calloutEn: 'Go to Step 3 · Price-Lock',
      timing: 'before-narration',
      resultTourId: 'tour-pdi-preview',
      glideMs: 650,
      settleMs: 650,
    },
  },

  // =========================================================================
  // CHAPTER 4 — THE STRATEGIC BLIND SPOTS (3 high-evidence gaps)
  // =========================================================================
  {
    id: 'ch4_gap_pricing',
    order: 8,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: الفجوات الاستراتيجية',
    chapterTitleEn: 'Chapter 4: Strategic Blind Spots',
    estimatedSeconds: 23,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'ALL',
      tourId: 'tour-passport-card',
    },
    badgeAr: 'الفصل ٤ / ٥ • الفجوة ١: ثقة السعر',
    badgeEn: 'Chapter 4 / 5 • Gap 1: Price Trust',
    titleAr: 'ثقة السعر: حوكمة تواريخ السريان وتوحيد المرجع الرسمي',
    titleEn: 'Pricing Trust: Governing Validity Dates & Official Parity',
    narrationAr:
      'قوة المنصة إنها بتحل تلات فجوات موثّقة. أولاً ثقة السعر: المراجعة في المصادر S-024 و S-072 رصدت أسعاراً منشورة بدون تواريخ سريان وتضارب ستاشر ألف جنيه على مواقع خارجية، مما يقلق المشتري. هنا الكتالوج المؤرخ وجواز تثبيت السعر 72 ساعة بيرفعوا تحويل الاستفسارات لزيارات جادة.',
    narrationEn:
      'Platform value comes from fixing three documented gaps. First, price trust: S-024 and S-072 observed prices published without effective dates and a 16,000 EGP external conflict, eroding buyer confidence. Our dated catalog and 72-hour lock target higher showroom-visit conversion.',
  },
  {
    id: 'ch4_gap_maps',
    order: 9,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: الفجوات الاستراتيجية',
    chapterTitleEn: 'Chapter 4: Strategic Blind Spots',
    estimatedSeconds: 24,
    target: {
      tab: 'maps',
      tourId: 'tour-branch-BR-12',
    },
    badgeAr: 'الفصل ٤ / ٥ • الفجوة ٢: سمعة الفروع',
    badgeEn: 'Chapter 4 / 5 • Gap 2: Branch Reputation',
    titleAr: 'سمعة الخرائط: 17 بطاقة لـ 14 فرع وتكرار مول العرب (3.1★)',
    titleEn: 'Google Maps: 17 Listings Across 14 Sites & Duplicate Pins',
    narrationAr:
      'تاني فجوة في خرائط جوجل. المصادر S-028 لحد S-036 رصدت سبعتاشر بطاقة لـ أربعتاشر فرع فعلي، منها بطاقة مكررة لمول العرب بتقييم تلاتة وواحد من عشرة من خمسة وسبعين مراجعة وصفر ردود إدارية. توحيد البطاقات والرد خلال أربعة وعشرين ساعة بيستهدف رفع التقييم وثقة الزوار.',
    narrationEn:
      'Second, Google Maps reputation: S-028 through S-036 documented 17 listings across 14 physical sites, including a duplicate Mall of Arabia pin at 3.1 stars across 75 reviews with 0% owner replies. Consolidating pins and replying within 24 hours aims to lift branch trust and footfall.',
    interaction: {
      clickTourId: 'tour-branch-BR-12',
      calloutAr: 'فحص فرع · مول العرب (بطاقة مكررة)',
      calloutEn: 'Inspect · Mall of Arabia Pin',
      timing: 'before-narration',
      resultTourId: 'tour-branch-BR-12',
      glideMs: 650,
      settleMs: 550,
    },
  },
  {
    id: 'ch4_gap_aua',
    order: 10,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: الفجوات الاستراتيجية',
    chapterTitleEn: 'Chapter 4: Strategic Blind Spots',
    estimatedSeconds: 23,
    target: {
      tab: 'aua_b2b',
      tourId: 'tour-aua-syndication',
    },
    badgeAr: 'الفصل ٤ / ٥ • الفجوة ٣: AUA والمجموعة',
    badgeEn: 'Chapter 4 / 5 • Gap 3: AUA & Cross-Group',
    titleAr: 'ربط المستعمل AUA بالمجموعة: قنوات نشر مهيّأة وتكامل إنكوليس وليدر 71',
    titleEn: 'AUA Visibility & Cross-Selling with Incolease & Leader #71',
    narrationAr:
      'الفجوة التالتة في قطاع المستعمل AUA. الأدلة S-003 و S-027 رصدت ضعف تغطية القنوات الرقمية وقلة ربط التقييم الفوري بالبيع. المنصة بتعرض نموذج لقنوات نشر مُهيّأة وربط الاستبدال بالتأجير التمويلي إنكوليس وتأمين ليدر قيد رقم 71 لرفع معدل الاستبدال والبيع المتقاطع.',
    narrationEn:
      'Third, AUA used-car integration: S-003 and S-027 found low unified portal coverage and disconnected trade-in funnels. This prototype connects instant appraisals with configured listing feeds, Incolease fleet leasing, and Leader Insurance FRA #71 to grow cross-group attach.',
  },

  // =========================================================================
  // CHAPTER 5 — THE EXECUTIVE VALUE & PILOT CLOSING (2 scenes)
  // =========================================================================
  {
    id: 'ch5_nexus_ops',
    order: 11,
    chapter: 5,
    chapterTitleAr: 'الفصل ٥: القيمة التنفيذية والتجربة',
    chapterTitleEn: 'Chapter 5: Executive Value & Pilot',
    estimatedSeconds: 22,
    target: {
      tab: 'nexus',
      requiresManagementMode: true,
      nexusSubTab: 'command',
      tourId: 'tour-nexus-radar',
    },
    badgeAr: 'الفصل ٥ / ٥ • منظور الإدارة والعمليات',
    badgeEn: 'Chapter 5 / 5 • Operations Prototype',
    titleAr: 'نموذج لوحة العمليات: متابعة الفروع والطلب المفقود ومصادر الإعلانات',
    titleEn: 'Operations Prototype: Branch Adherence, Lost Demand & UTM Attribution',
    narrationAr:
      'دلوقتي بنشوف منظور الإدارة: نموذج مقترح لغرفة العمليات بيربط تجربة العميل برادار الطلب المفقود ومعدلات استجابة الفروع وعائد الحملات الإعلانية. ده بيدي الإدارة رؤية مبكرة للفرص قبل ما تتسرب من المجموعة.',
    narrationEn:
      'From the executive view, this proposed operations prototype connects customer journeys to lost-demand alerts, branch SLA adherence, and campaign attribution — giving leadership visibility before opportunities leak.',
    interaction: {
      clickTourId: 'tour-nav-management',
      calloutAr: 'تشغيل · وضع الإدارة',
      calloutEn: 'Switch · Management Mode',
      timing: 'before-narration',
      resultTourId: 'tour-nexus-radar',
      glideMs: 600,
      settleMs: 650,
    },
  },
  {
    id: 'ch5_pilot_study',
    order: 12,
    chapter: 5,
    chapterTitleAr: 'الفصل ٥: القيمة التنفيذية والتجربة',
    chapterTitleEn: 'Chapter 5: Executive Value & Pilot',
    estimatedSeconds: 25,
    target: {
      tab: 'strategy',
      requiresManagementMode: true,
      strategySubTab: 'pitch_value',
      tourId: 'tour-strategy-roi',
    },
    badgeAr: 'الفصل ٥ / ٥ • خطة 60 يوماً والدراسة الكاملة',
    badgeEn: 'Chapter 5 / 5 • 60-Day Pilot & Full Study',
    titleAr: 'تجربة محكومة 60 يوماً في 3 فروع والوصول للدراسة والمصفوفة الكاملة',
    titleEn: 'Controlled 60-Day 3-Branch Pilot & Full 15-Opportunity Research',
    narrationAr:
      'وختاماً، التوصية هي تجربة عملية ستين يوم في تلات فروع لقياس التحسّن بأرقام حقيقية. محاكي العائد هنا أرقام محاكاة ويوضح صراحة إن خط الأساس الداخلي غير متاح حالياً. وكل مصفوفة الخمستاشر فرصة، وسجل الأدلة، والملفات التمانية موجودة هنا بالكامل لمراجعة حضراتكم.',
    narrationEn:
      'Finally, we propose a controlled 60-day pilot across three branches to measure real gains. The value simulator displays simulated figures and clearly states Baseline: Not Available until internal metrics are entered. The full 15-opportunity matrix, evidence ledger, and eight deliverables remain right here for your review.',
    interaction: {
      clickTourId: 'tour-nav-strategy',
      calloutAr: 'فتح · الدراسة والعائد',
      calloutEn: 'Open · Strategy & Study',
      timing: 'before-narration',
      resultTourId: 'tour-strategy-roi',
      glideMs: 600,
      settleMs: 650,
    },
  },
];
