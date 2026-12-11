import { ShowcaseChapterSummary, ShowcaseStep } from './types';

export const SHOWCASE_LOCAL_STORAGE_KEY = 'eltarek_tariq_pass_showcase_seen_v1';

/**
 * 5-Chapter Action-Oriented Loom-Style Executive Walkthrough (~3.2 minutes total).
 * Features 100% full Arabic Tashkeel (`spokenAr`) for accurate neural TTS pronunciation,
 * crisp visual pointer actions ("Click here -> See what happened"), and preserved access to
 * the full 15-opportunity matrix, evidence ledger, and 8 deliverables.
 */
export const SHOWCASE_CHAPTERS: ShowcaseChapterSummary[] = [
  {
    chapter: 1,
    titleAr: 'بداية العميل',
    titleEn: 'Entry Point',
    objectiveAr: 'كيف يصفّي العميل السيارات ويرى الأسعار والأقساط من أول لحظة.',
    objectiveEn: 'Live brand filtering with transparent cash and monthly prices upfront.',
    firstStepIndex: 0,
  },
  {
    chapter: 2,
    titleAr: 'الاكتشاف والقرار',
    titleEn: 'Decision',
    objectiveAr: 'تفاعل عملي: اختيار السيارة وفتح المقارنة المباشرة في شاشة واحدة.',
    objectiveEn: 'Click Select Model and Compare Now to view 5-year ownership side by side.',
    firstStepIndex: 2,
  },
  {
    chapter: 3,
    titleAr: 'إزالة العوائق',
    titleEn: 'Purchase Flow',
    objectiveAr: 'خطوة التمويل والاستبدال وسقف 50%، ثم معاينة تثبيت السعر 72 ساعة و24 نقطة PDI.',
    objectiveEn: 'Preview 5 finance rails, trade-in credit, 72h price-lock, and 24-pt PDI safely.',
    firstStepIndex: 5,
  },
  {
    chapter: 4,
    titleAr: 'الفجوات الموثقة',
    titleEn: 'Blind Spots',
    objectiveAr: 'عرض 3 فجوات رئيسية بالأمثلة الحية: ثقة السعر، خرائط جوجل، وربط AUA والمجموعة.',
    objectiveEn: 'Three high-evidence gaps: price trust, Maps duplicates, and AUA cross-group value.',
    firstStepIndex: 7,
  },
  {
    chapter: 5,
    titleAr: 'القيمة والتجربة',
    titleEn: 'Executive ROI',
    objectiveAr: 'وضع الإدارة ولوحة العمليات المقترحة، ثم خطة الـ 60 يوماً والوصول للدراسة الكاملة.',
    objectiveEn: 'Management Mode ops prototype, 60-day pilot, and link to the complete study.',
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
    estimatedSeconds: 9,
    durationArSec: 9,
    durationEnSec: 8,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'ALL',
      demoSelectedVehicleId: 'dfsk-e5-2027',
      tourId: 'tour-hero',
    },
    badgeAr: 'الفصل ١ / ٥ • ادخل وجرّب',
    badgeEn: 'Ch 1 / 5 • Interactive Filter',
    titleAr: 'تصفية السيارات المتاحة بنقرة واحدة',
    titleEn: 'Filter Available Vehicles in One Click',
    narrationAr:
      'أهلاً بكم في طارق باس. خلينا نستخدم المنصة سوا كعميل — اضغط هنا لتصفية سيارات DFSK.',
    spokenAr:
      'أَهْلاً بِكُمْ فِي طَارِقْ بَاسْ. خَلِّينَا نَسْتَخْدِمْ المَنَصَّةَ سَوَا كَعَمِيلٍ، اِضْغَطْ هُنَا لِتَصْفِيَةِ سَيَّارَاتِ دِي إِفْ إِسْ كِيهْ.',
    narrationEn:
      'Welcome to Tariq Pass. Let us walk through it as a buyer — click here to filter D F S K models.',
    interaction: {
      clickTourId: 'tour-filter-dfsk',
      pointerMode: 'click',
      calloutAr: 'اضغط هنا · فلترة DFSK',
      calloutEn: 'Click · Filter DFSK',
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
    estimatedSeconds: 7,
    durationArSec: 7,
    durationEnSec: 7,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      tourId: 'tour-catalog-grid',
    },
    badgeAr: 'الفصل ١ / ٥ • النتيجة الحية',
    badgeEn: 'Ch 1 / 5 • Clear Pricing',
    titleAr: 'ظهرت السيارات بالأسعار الرسمية والقسط فوراً',
    titleEn: 'Instant Tax-Inclusive Cash & Monthly Pricing',
    narrationAr:
      'بمجرد الضغط، ظهرت الطرازات المتاحة بالسعر الرسمي الشامل والقسط التقديري فوراً من غير تشتيت.',
    spokenAr:
      'بِمُجَرَّدِ الضَّغْطِ، ظَهَرَتِ الطِّرَازَاتُ المُتَاحَةُ بِالسِّعْرِ الرَّسْمِيِّ الشَّامِلِ وَالقِسْطِ التَّقْدِيرِيِّ فَوْراً مِنْ غَيْرِ تَشْتِيتٍ.',
    narrationEn:
      'Right away, buyers see available models with official tax-inclusive prices and estimated monthly payments.',
    interaction: {
      clickTourId: 'tour-catalog-grid',
      pointerMode: 'focus',
      calloutAr: 'لاحظ النتيجة · ٣ طرازات',
      calloutEn: 'Result · 3 Filtered Models',
      timing: 'before-narration',
      resultTourId: 'tour-catalog-grid',
      glideMs: 550,
      settleMs: 250,
    },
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
    estimatedSeconds: 7,
    durationArSec: 7,
    durationEnSec: 7,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-2027',
      tourId: 'tour-btn-select-dfsk-e5-plus-2027',
    },
    badgeAr: 'الفصل ٢ / ٥ • اختيار السيارة',
    badgeEn: 'Ch 2 / 5 • Select Model',
    titleAr: 'اختيار طراز DFSK E5 Plus مباشرة',
    titleEn: 'Select DFSK E5 Plus from the Catalog',
    narrationAr:
      'دلوقتي نختار طراز DFSK E5 Plus من الكتالوج. اضغط هنا.',
    spokenAr:
      'دِلْوَقْتِي نَخْتَارُ طِرَازَ دِي إِفْ إِسْ كِيهْ إِي فَايْفْ بْلَسْ مِنَ الكَتَالُوجِ. اِضْغَطْ هُنَا.',
    narrationEn:
      'Now let us select D F S K E5 Plus straight from the catalog. Click here.',
    interaction: {
      clickTourId: 'tour-btn-select-dfsk-e5-plus-2027',
      pointerMode: 'click',
      calloutAr: 'اضغط هنا · اختر السيارة',
      calloutEn: 'Click · Select Model',
      timing: 'after-narration',
      glideMs: 650,
      settleMs: 700,
    },
  },
  {
    id: 'ch2_open_comparator',
    order: 4,
    chapter: 2,
    chapterTitleAr: 'الفصل ٢: من الاكتشاف للقرار',
    chapterTitleEn: 'Chapter 2: From Discovery to Decision',
    estimatedSeconds: 7,
    durationArSec: 7,
    durationEnSec: 6,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-plus-2027',
      tourId: 'tour-btn-compare-dfsk-e5-plus-2027',
    },
    badgeAr: 'الفصل ٢ / ٥ • فتح المقارنة',
    badgeEn: 'Ch 2 / 5 • Open Comparison',
    titleAr: 'تشغيل المقارنة المباشرة',
    titleEn: 'Launch Side-by-Side Comparison',
    narrationAr:
      'وعشان العميل يقارن الفئات في شاشة واحدة، نفتح المقارنة. اضغط هنا.',
    spokenAr:
      'وَعَشَانْ العَمِيلُ يُقَارِنَ الفِئَاتِ فِي شَاشَةٍ وَاحِدَةٍ، نَفْتَحُ المُقَارَنَةَ. اِضْغَطْ هُنَا.',
    narrationEn:
      'To compare trims on a single screen, let us open the comparator. Click here.',
    interaction: {
      clickTourId: 'tour-btn-compare-dfsk-e5-plus-2027',
      pointerMode: 'click',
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
    estimatedSeconds: 8,
    durationArSec: 8,
    durationEnSec: 8,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: true,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-plus-2027',
      tourId: 'tour-comparator',
    },
    badgeAr: 'الفصل ٢ / ٥ • نتيجة المقارنة',
    badgeEn: 'Ch 2 / 5 • Comparison Result',
    titleAr: 'السعر والضمان وتكلفة 5 سنوات جنب بعض',
    titleEn: 'Price, Warranty & 5-Year Cost Side by Side',
    narrationAr:
      'شوف اللي ظهر: السعر والضمان وتكلفة خمس سنين جنب بعض، فيحسم العميل قراره جوه الموقع.',
    spokenAr:
      'شُوفِ اللِّي ظَهَرَ: السِّعْرُ وَالضَّمَانُ وَتَكْلِفَةُ خَمْسِ سِنِينَ جَنْبَ بَعْضٍ، فَيَحْسِمُ العَمِيلُ قَرَارَهُ جُوَّةَ المَوْقِعِ.',
    narrationEn:
      'See the result: price, warranty, and five-year cost appear side by side so buyers decide without leaving.',
    interaction: {
      clickTourId: 'tour-comparator',
      pointerMode: 'focus',
      calloutAr: 'النتيجة · مقارنة واضحة',
      calloutEn: 'Result · Side-by-Side',
      timing: 'before-narration',
      resultTourId: 'tour-comparator',
      glideMs: 550,
      settleMs: 250,
    },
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
    estimatedSeconds: 9,
    durationArSec: 9,
    durationEnSec: 9,
    target: {
      tab: 'demo',
      demoStep: 2,
      demoComparatorOpen: false,
      tourId: 'tour-finance-rails',
    },
    badgeAr: 'الفصل ٣ / ٥ • التمويل والاستبدال',
    badgeEn: 'Ch 3 / 5 • Finance & Trade-In',
    titleAr: '5 مسارات تمويل مع الاستبدال وسقف 50%',
    titleEn: '5 Finance Rails, Trade-In & 50% DBR Check',
    narrationAr:
      'ندخل على التمويل: يقارن العميل خمس مسارات بنكية ويخصم قيمة المستعمل مع فحص تلقائي لسقف خمسين في المئة من الدخل.',
    spokenAr:
      'نَدْخُلُ عَلَى التَّمْوِيلِ: يُقَارِنُ العَمِيلُ خَمْسَ مَسَارَاتٍ بَنْكِيَّةٍ وَيَخْصِمُ قِيمَةَ المُسْتَعْمَلِ مَعَ فَحْصٍ تِلْقَائِيٍّ لِسَقْفِ خَمْسِينَ فِي المِئَةِ مِنَ الدَّخْلِ.',
    narrationEn:
      'Next is Step 2: buyers compare five bank rails, deduct trade-in equity, and auto-check the 50% debt-burden limit.',
    interaction: {
      clickTourId: 'tour-stepper-2',
      pointerMode: 'click',
      calloutAr: 'اضغط هنا · ٢ التمويل',
      calloutEn: 'Click · Step 2 Finance',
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
    estimatedSeconds: 9,
    durationArSec: 9,
    durationEnSec: 9,
    target: {
      tab: 'demo',
      demoStep: 3,
      demoComparatorOpen: false,
      tourId: 'tour-pdi-preview',
    },
    badgeAr: 'الفصل ٣ / ٥ • تثبيت السعر وPDI',
    badgeEn: 'Ch 3 / 5 • Price-Lock & PDI',
    titleAr: 'معاينة تثبيت السعر 72 ساعة وفحص 24 نقطة',
    titleEn: 'Preview 72h Price-Lock & 24-Point PDI',
    narrationAr:
      'وفي الخطوة التالتة — دون إرسال حجز فعلي — يعاين العميل تثبيت السعر اتنين وسبعين ساعة وقائمة فحص أربعة وعشرين نقطة.',
    spokenAr:
      'وَفِي الخُطْوَةِ التَّالْتَةِ، دُونَ إِرْسَالِ حَجْزٍ فِعْلِيٍّ، يُعَايِنُ العَمِيلُ تَثْبِيتَ السِّعْرِ اثْنَيْنِ وَسَبْعِينَ سَاعَةً وَقَائِمَةَ فَحْصِ أَرْبَعَةٍ وَعِشْرِينَ نُقْطَةً.',
    narrationEn:
      'In Step 3 — without submitting a booking — buyers preview the 72-hour price-lock pass and 24-point delivery checklist.',
    interaction: {
      clickTourId: 'tour-stepper-3',
      pointerMode: 'click',
      calloutAr: 'اضغط هنا · ٣ تثبيت السعر',
      calloutEn: 'Click · Step 3 Price-Lock',
      timing: 'before-narration',
      resultTourId: 'tour-pdi-preview',
      glideMs: 650,
      settleMs: 650,
    },
  },

  // =========================================================================
  // CHAPTER 4 — THE STRATEGIC BLIND SPOTS (3 focused gaps with concrete UI examples)
  // =========================================================================
  {
    id: 'ch4_gap_pricing',
    order: 8,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: الفجوات الموثقة',
    chapterTitleEn: 'Chapter 4: Strategic Blind Spots',
    estimatedSeconds: 16,
    durationArSec: 16,
    durationEnSec: 17,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'ALL',
      tourId: 'tour-passport-card',
    },
    badgeAr: 'الفصل ٤ / ٥ • فجوة ١: ثقة السعر',
    badgeEn: 'Ch 4 / 5 • Gap 1: Price Trust',
    titleAr: 'أول فجوة: تواريخ سريان الأسعار وتثبيت السعر 72 ساعة',
    titleEn: 'Gap 1: Timestamped Pricing & 72h Price-Lock Parity',
    narrationAr:
      'ننتقل لأهم تلات فجوات. أولاً ثقة السعر: رصدت S-024 وS-072 أسعاراً بدون تواريخ سريان وتضارب ستاشر ألف جنيه خارجياً، فجاء الكتالوج المؤرخ وجواز تثبيت السعر.',
    spokenAr:
      'نَنْتَقِلُ لِأَهَمِّ ثَلَاثِ فَجَوَاتٍ. أَوَّلاً ثِقَةُ السِّعْرِ: رَصَدَتِ المَصَادِرُ إِسْ أَرْبَعَةٍ وَعِشْرِينَ وَإِسْ اثْنَيْنِ وَسَبْعِينَ أَسْعَاراً بِدُونِ تَوَارِيخِ سَرَيَانٍ وَتَضَارُبَ سِتَّةَ عَشَرَ أَلْفَ جُنَيْهٍ خَارِجِيّاً، فَجَاءَ الكَتَالُوجُ المُؤَرَّخُ وَجَوَازُ تَثْبِيتِ السِّعْرِ.',
    narrationEn:
      'Now three documented gaps. First, price trust: S-024 and S-072 found prices published without effective dates and a 16,000 EGP external conflict — solved by dated pricing and 72-hour lock.',
    interaction: {
      clickTourId: 'tour-passport-card',
      pointerMode: 'focus',
      calloutAr: 'مثال حي · جواز تثبيت السعر',
      calloutEn: 'Example · Deal Price-Lock',
      timing: 'before-narration',
      resultTourId: 'tour-passport-card',
      glideMs: 550,
      settleMs: 250,
    },
  },
  {
    id: 'ch4_gap_maps',
    order: 9,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: الفجوات الموثقة',
    chapterTitleEn: 'Chapter 4: Strategic Blind Spots',
    estimatedSeconds: 19,
    durationArSec: 19,
    durationEnSec: 16,
    target: {
      tab: 'maps',
      tourId: 'tour-branch-BR-12',
    },
    badgeAr: 'الفصل ٤ / ٥ • فجوة ٢: خرائط جوجل',
    badgeEn: 'Ch 4 / 5 • Gap 2: Branch Reputation',
    titleAr: 'ثاني فجوة: 17 بطاقة لـ 14 فرعاً وتكرار مول العرب (3.1★)',
    titleEn: 'Gap 2: 17 Listings Across 14 Physical Sites & Duplicate Pin',
    narrationAr:
      'تاني فجوة على خرائط جوجل: رصدت S-028 لـ S-036 وجود ١٧ بطاقة لـ ١٤ فرع فعلي، منها بطاقة مكررة لمول العرب ٣.١ نجمة وصفر ردود — فنوحدها ونفعل الرد خلال ٢٤ ساعة.',
    spokenAr:
      'تَانِي فَجْوَةٍ عَلَى خَرَائِطِ جُوجِلْ: رَصَدَتِ المَصَادِرُ إِسْ ثَمَانِيَةٍ وَعِشْرِينَ إِلَى سِتَّةٍ وَثَلَاثِينَ وُجُودَ سَبْعَةَ عَشَرَ بَطَاقَةً لِأَرْبَعَةَ عَشَرَ فَرْعاً فِعْلِيّاً، مِنْهَا بَطَاقَةٌ مُكَرَّرَةٌ لِمُولِ العَرَبِ بِتَقْيِيمِ ثَلَاثَةٍ وَوَاحِدٍ مِنَ عَشَرَةٍ وَصِفْرِ رُدُودٍ، فَنُوَحِّدُهَا وَنُفَعِّلُ الرَّدَّ خِلَالَ أَرْبَعَةٍ وَعِشْرِينَ سَاعَةً.',
    narrationEn:
      'Second, Google Maps: S-028 through S-036 found 17 listings across 14 physical sites, including a 3.1 stars duplicate Mall of Arabia pin with zero replies — unified with a 24h SLA.',
    interaction: {
      clickTourId: 'tour-branch-BR-12',
      pointerMode: 'click',
      calloutAr: 'اضغط لفحص · مول العرب 3.1★',
      calloutEn: 'Click · Mall of Arabia 3.1★',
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
    chapterTitleAr: 'الفصل ٤: الفجوات الموثقة',
    chapterTitleEn: 'Chapter 4: Strategic Blind Spots',
    estimatedSeconds: 15,
    durationArSec: 15,
    durationEnSec: 15,
    target: {
      tab: 'aua_b2b',
      tourId: 'tour-aua-syndication',
    },
    badgeAr: 'الفصل ٤ / ٥ • فجوة ٣: AUA والمجموعة',
    badgeEn: 'Ch 4 / 5 • Gap 3: AUA & Group',
    titleAr: 'ثالث فجوة: ظهور AUA الرقمي وربط إنكوليس وليدر 71',
    titleEn: 'Gap 3: AUA Feeds Prototype, Incolease & Leader FRA #71',
    narrationAr:
      'تالت فجوة في AUA: رصدت S-003 وS-027 ضعف تغطية القنوات الرقمية للمستعمل. هنا نموذج قنوات نشر مهيأة وربط الاستبدال بإنكوليس وليدر قيد ٧١.',
    spokenAr:
      'تَالِتْ فَجْوَةٍ فِي إِيهْ يُو إِيهْ: رَصَدَتِ المَصَادِرُ إِسْ ثَلَاثَةٍ وَإِسْ سَبْعَةٍ وَعِشْرِينَ ضَعْفَ تَغْطِيَةِ القَنَوَاتِ الرَّقْمِيَّةِ لِلْمُسْتَعْمَلِ. هُنَا نَمُوذَجُ قَنَوَاتِ نَشْرٍ مُهَيَّأَةٍ وَرَبْطُ الِاسْتِبْدَالِ بِإِنْكُولِيسْ وَلِيدَرْ قَيْدِ وَاحِدٍ وَسَبْعِينَ.',
    narrationEn:
      'Third, AUA used cars: S-003 and S-027 found low portal coverage. This prototype adds configured feeds alongside Incolease leasing and Leader Insurance FRA #71.',
    interaction: {
      clickTourId: 'tour-aua-syndication',
      pointerMode: 'focus',
      calloutAr: 'مثال حي · ربط AUA والمجموعة',
      calloutEn: 'Example · AUA Cross-Group',
      timing: 'before-narration',
      resultTourId: 'tour-aua-syndication',
      glideMs: 550,
      settleMs: 250,
    },
  },

  // =========================================================================
  // CHAPTER 5 — THE EXECUTIVE VALUE & PILOT CLOSING (2 scenes)
  // =========================================================================
  {
    id: 'ch5_nexus_ops',
    order: 11,
    chapter: 5,
    chapterTitleAr: 'الفصل ٥: القيمة والتجربة',
    chapterTitleEn: 'Chapter 5: Executive Value & Pilot',
    estimatedSeconds: 9,
    durationArSec: 9,
    durationEnSec: 9,
    target: {
      tab: 'nexus',
      requiresManagementMode: true,
      nexusSubTab: 'command',
      tourId: 'tour-nexus-radar',
    },
    badgeAr: 'الفصل ٥ / ٥ • منظور الإدارة',
    badgeEn: 'Ch 5 / 5 • Operations View',
    titleAr: 'نموذج لوحة العمليات: الفروع والطلب المفقود',
    titleEn: 'Proposed Operations Prototype: Branch Radar & Lost Demand',
    narrationAr:
      'نفتح وضع الإدارة لنرى نموذج لوحة العمليات المقترح: يربط رحلة العميل بأداء الفروع والطلب المفقود وعائد الإعلانات.',
    spokenAr:
      'نَفْتَحُ وَضْعَ الإِدَارَةِ لِنَرَى نَمُوذَجَ لَوْحَةِ العَمَلِيَّاتِ المُقْتَرَحِ: يَرْبِطُ رِحْلَةَ العَمِيلِ بِأَدَاءِ الفُرُوعِ وَالطَّلَبِ المَفْقُودِ وَعَائِدِ الإِعْلَانَاتِ.',
    narrationEn:
      'In Management Mode, this proposed operations prototype connects customer journeys to branch adherence, lost demand, and campaign attribution.',
    interaction: {
      clickTourId: 'tour-nav-management',
      pointerMode: 'click',
      calloutAr: 'اضغط هنا · وضع الإدارة',
      calloutEn: 'Click · Management Mode',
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
    chapterTitleAr: 'الفصل ٥: القيمة والتجربة',
    chapterTitleEn: 'Chapter 5: Executive Value & Pilot',
    estimatedSeconds: 14,
    durationArSec: 14,
    durationEnSec: 15,
    target: {
      tab: 'strategy',
      requiresManagementMode: true,
      strategySubTab: 'pitch_value',
      tourId: 'tour-strategy-roi',
    },
    badgeAr: 'الفصل ٥ / ٥ • خطة 60 يوماً والدراسة',
    badgeEn: 'Ch 5 / 5 • 60-Day Pilot & Full Study',
    titleAr: 'تجربة 60 يوماً في 3 فروع والرابط الكامل للدراسة والملفات',
    titleEn: '60-Day 3-Branch Pilot & Full 15-Opportunity Deliverables',
    narrationAr:
      'أخيراً، نوصي بتجربة ٦٠ يوماً في ٣ فروع. محاكي العائد أرقام محاكاة بخط أساس غير متاح، وكل مصفوفة الـ ١٥ فرصة والدراسة والملفات متاحة هنا.',
    spokenAr:
      'أَخِيراً، نُوصِي بِتَجْرِبَةٍ سِتِّينَ يَوْماً فِي ثَلَاثَةِ فُرُوعٍ. مُحَاكِي العَائِدِ أَرْقَامُ مُحَاكَاةٍ بِخَطِّ أَسَاسٍ غَيْرِ مُتَاحٍ، وَكُلُّ مَصْفُوفَةِ الخَمْسَةَ عَشَرَ فُرْصَةً وَالدِّرَاسَةُ وَالمَلَفَّاتُ مُتَاحَةٌ هُنَا.',
    narrationEn:
      'Finally, we recommend a 60-day pilot across three branches. The value simulator uses simulated inputs with Baseline: Not Available, while the full 15-opportunity matrix and eight deliverables stay right here.',
    interaction: {
      clickTourId: 'tour-nav-strategy',
      pointerMode: 'click',
      calloutAr: 'افتح · الدراسة والملفات',
      calloutEn: 'Open · Full Study',
      timing: 'before-narration',
      resultTourId: 'tour-strategy-roi',
      glideMs: 600,
      settleMs: 650,
    },
  },
];
