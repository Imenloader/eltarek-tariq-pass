import { ShowcaseChapterSummary, ShowcaseStep } from './types';

export const SHOWCASE_LOCAL_STORAGE_KEY = 'eltarek_tariq_pass_showcase_seen_v1';

/**
 * Ultra-Light 8-Step Action-Oriented Loom Walkthrough across 5 Chapters (~1m 45s total).
 * Every spoken Arabic narration has 100% full Arabic Tashkeel (`spokenAr`) for natural
 * pronunciation, concise action-driven callouts, and an interactive Executive Finale.
 */
export const SHOWCASE_CHAPTERS: ShowcaseChapterSummary[] = [
  {
    chapter: 1,
    titleAr: 'بداية العميل',
    titleEn: 'Entry Point',
    objectiveAr: 'تصفية السيارات من أول شاشة لرؤية الأسعار والأقساط فوراً.',
    objectiveEn: 'Filter models upfront to inspect tax-inclusive prices and monthly quotes.',
    firstStepIndex: 0,
  },
  {
    chapter: 2,
    titleAr: 'القرار والمقارنة',
    titleEn: 'Decision',
    objectiveAr: 'الضغط على «قارن الآن» لعرض السعر وتكلفة 5 سنوات في شاشة واحدة.',
    objectiveEn: 'Click Compare Now to weigh specs, warranty, and 5-year TCO side by side.',
    firstStepIndex: 1,
  },
  {
    chapter: 3,
    titleAr: 'التمويل وقفل السعر',
    titleEn: 'Purchase Flow',
    objectiveAr: 'مقارنة 5 مسارات تمويل مع الاستبدال، ومعاينة قفل السعر 72 ساعة وPDI.',
    objectiveEn: 'Preview 5 financing rails, trade-in credit, 72h price-lock, and 24-pt PDI safely.',
    firstStepIndex: 2,
  },
  {
    chapter: 4,
    titleAr: 'أهم ٣ فجوات',
    titleEn: '3 Blind Spots',
    objectiveAr: 'عرض أمثلة حية لثلاث فجوات موثقة: ثقة السعر، خرائط جوجل، وربط AUA.',
    objectiveEn: 'Inspect 3 verified gaps: price dates parity, Maps duplicates, and AUA feeds.',
    firstStepIndex: 4,
  },
  {
    chapter: 5,
    titleAr: 'منظور الإدارة',
    titleEn: 'Executive ROI',
    objectiveAr: 'خطة الـ 60 يوماً في 3 فروع والوصول للدراسة الكاملة ومصفوفة الـ 15 فرصة.',
    objectiveEn: 'Review the 60-day 3-branch pilot and full 15-opportunity deliverables.',
    firstStepIndex: 7,
  },
];

export const SHOWCASE_STEPS: ShowcaseStep[] = [
  // =========================================================================
  // CHAPTER 1 — CUSTOMER ENTRY POINT (Step 1)
  // =========================================================================
  {
    id: 'step1_filter',
    order: 1,
    chapter: 1,
    chapterTitleAr: 'الفصل ١: بداية العميل',
    chapterTitleEn: 'Ch 1: Entry Point',
    estimatedSeconds: 10,
    durationArSec: 10,
    durationEnSec: 10,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-2027',
      tourId: 'tour-catalog-grid',
    },
    badgeAr: '١ / ٨ • بداية العميل',
    badgeEn: '1 / 8 • Filter Results',
    titleAr: 'ضغطنا فلترة DFSK — وظهرت الأسعار والأقساط فوراً',
    titleEn: 'Filtered DFSK — Sticker & Monthly Prices Live',
    narrationAr:
      'أهلاً بك في طارق باس. شوف لما ضغطنا على زر DFSK فوق، ظهرت الطرازات المتاحة بالسعر الرسمي الشامل والقسط الشهري فوراً.',
    spokenAr:
      'أَهْلاً بِكَ فِي طَارِقْ بَاسْ. شُوفْ لَمَّا ضَغَطْنَا عَلَى زِرِّ دِي إِفْ إِسْ كِيهْ فَوْقُ، ظَهَرَتِ الطِّرَازَاتُ المُتَاحَةُ بِالسِّعْرِ الرَّسْمِيِّ الشَّامِلِ وَالقِسْطِ الشَّهْرِيِّ فَوْراً.',
    narrationEn:
      'Welcome to Tariq Pass. Clicking D F S K immediately reveals available trims with official tax-inclusive prices and monthly quotes.',
    interaction: {
      clickTourId: 'tour-filter-dfsk',
      pointerMode: 'click',
      calloutAr: 'النتيجة · ٣ طرازات DFSK',
      calloutEn: 'Result · 3 DFSK Models',
      timing: 'before-narration',
      resultTourId: 'tour-catalog-grid',
      glideMs: 480,
      settleMs: 550,
    },
  },

  // =========================================================================
  // CHAPTER 2 — FROM DISCOVERY TO DECISION (Step 2)
  // =========================================================================
  {
    id: 'step2_compare',
    order: 2,
    chapter: 2,
    chapterTitleAr: 'الفصل ٢: القرار والمقارنة',
    chapterTitleEn: 'Ch 2: Decision',
    estimatedSeconds: 9,
    durationArSec: 9,
    durationEnSec: 10,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: true,
      demoBrandFilter: 'DFSK',
      demoSelectedVehicleId: 'dfsk-e5-plus-2027',
      tourId: 'tour-comparator',
    },
    badgeAr: '٢ / ٨ • نتيجة المقارنة',
    badgeEn: '2 / 8 • Live Comparison',
    titleAr: 'فتحنا «قارن الآن» — الفئات وتكلفة 5 سنين في شاشة واحدة',
    titleEn: 'Compare Now Opened — 5-Year Cost Side by Side',
    narrationAr:
      'ولما ضغطنا «قارن الآن»، اتفتحت المقارنة قدامك بالسعر والضمان وتكلفة خمس سنين جنب بعض عشان العميل يقرر بثقة.',
    spokenAr:
      'وَلَمَّا ضَغَطْنَا قَارِنْ الآنَ، اِتْفَتَحَتِ المُقَارَنَةُ قُدَّامَكَ بِالسِّعْرِ وَالضَّمَانِ وَتَكْلِفَةِ خَمْسِ سِنِينَ جَنْبَ بَعْضٍ عَشَانْ العَمِيلُ يُقَرِّرَ بِثِقَةٍ.',
    narrationEn:
      'Clicking Compare Now opens the side-by-side matrix aligning sticker price, warranty, and five-year ownership cost so buyers decide with confidence.',
    interaction: {
      clickTourId: 'tour-btn-compare-dfsk-e5-plus-2027',
      pointerMode: 'click',
      calloutAr: 'النتيجة · جدول المقارنة',
      calloutEn: 'Result · Smart Comparator',
      timing: 'before-narration',
      resultTourId: 'tour-comparator',
      glideMs: 480,
      settleMs: 650,
    },
  },

  // =========================================================================
  // CHAPTER 3 — REMOVING PURCHASE FRICTION (Steps 3–4)
  // =========================================================================
  {
    id: 'step3_finance',
    order: 3,
    chapter: 3,
    chapterTitleAr: 'الفصل ٣: التمويل وقفل السعر',
    chapterTitleEn: 'Ch 3: Purchase Flow',
    estimatedSeconds: 10,
    durationArSec: 10,
    durationEnSec: 9,
    target: {
      tab: 'demo',
      demoStep: 2,
      demoComparatorOpen: false,
      tourId: 'tour-finance-rails',
    },
    badgeAr: '٣ / ٨ • التمويل',
    badgeEn: '3 / 8 • Financing',
    titleAr: '5 مسارات تمويل مع الاستبدال وسقف 50%',
    titleEn: '5 Bank Rails, Trade-In Credit & 50% DBR',
    narrationAr:
      'ولما تدخل على التمويل هنا، بتقارن خمس مسارات بنكية وتخصم سيارتك المستعملة مع فحص تلقائي لسقف خمسين في المئة من الدخل.',
    spokenAr:
      'وَلَمَّا تَدْخُلُ عَلَى التَّمْوِيلِ هُنَا، بِتُقَارِنُ خَمْسَ مَسَارَاتٍ بَنْكِيَّةٍ وَتَخْصِمُ سَيَّارَتَكَ المُسْتَعْمَلَةَ مَعَ فَحْصٍ تِلْقَائِيٍّ لِسَقْفِ خَمْسِينَ فِي المِئَةِ مِنَ الدَّخْلِ.',
    narrationEn:
      'When you open Financing here, shoppers compare five bank rails, apply trade-in equity, and auto-check the 50% debt-burden limit.',
    interaction: {
      clickTourId: 'tour-stepper-2',
      pointerMode: 'click',
      calloutAr: 'الخطوة ٢ · مسارات التمويل',
      calloutEn: 'Step 2 · 5 Bank Rails',
      timing: 'before-narration',
      resultTourId: 'tour-finance-rails',
      glideMs: 520,
      settleMs: 650,
    },
  },
  {
    id: 'step4_pricelock',
    order: 4,
    chapter: 3,
    chapterTitleAr: 'الفصل ٣: التمويل وقفل السعر',
    chapterTitleEn: 'Ch 3: Purchase Flow',
    estimatedSeconds: 10,
    durationArSec: 10,
    durationEnSec: 9,
    target: {
      tab: 'demo',
      demoStep: 3,
      demoComparatorOpen: false,
      tourId: 'tour-pdi-preview',
    },
    badgeAr: '٤ / ٨ • تثبيت السعر وPDI',
    badgeEn: '4 / 8 • Price-Lock & PDI',
    titleAr: 'معاينة تثبيت السعر 72 ساعة وفحص 24 نقطة',
    titleEn: 'Preview 72h Price-Lock & 24-Point PDI',
    narrationAr:
      'وفي الخطوة التالتة — بدون إرسال حجز فعلي — بتشوف تثبيت السعر اتنين وسبعين ساعة وقائمة فحص أربعة وعشرين نقطة قبل زيارة الفرع.',
    spokenAr:
      'وَفِي الخُطْوَةِ التَّالْتَةِ، بِدُونِ إِرْسَالِ حَجْزٍ فِعْلِيٍّ، بِتْشُوفْ تَثْبِيتَ السِّعْرِ اثْنَيْنِ وَسَبْعِينَ سَاعَةً وَقَائِمَةَ فَحْصِ أَرْبَعَةٍ وَعِشْرِينَ نُقْطَةً قَبْلَ زِيَارَةِ الفَرْعِ.',
    narrationEn:
      'In Step 3 — without submitting any booking — buyers preview the 72-hour price-lock pass and 24-point handover checklist before visiting.',
    interaction: {
      clickTourId: 'tour-stepper-3',
      pointerMode: 'click',
      calloutAr: 'ادخل هنا · ٣ تثبيت السعر',
      calloutEn: 'Click · Step 3 Price-Lock',
      timing: 'before-narration',
      resultTourId: 'tour-pdi-preview',
      glideMs: 520,
      settleMs: 650,
    },
  },

  // =========================================================================
  // CHAPTER 4 — 3 SELECTED HIGH-EVIDENCE STRATEGIC GAPS (Steps 5–7)
  // =========================================================================
  {
    id: 'step5_gap_pricing',
    order: 5,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: أهم ٣ فجوات',
    chapterTitleEn: 'Ch 4: 3 Blind Spots',
    estimatedSeconds: 18,
    durationArSec: 18,
    durationEnSec: 19,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      demoBrandFilter: 'ALL',
      tourId: 'tour-passport-price-badge',
    },
    badgeAr: '٥ / ٨ • فجوة ١: الأسعار',
    badgeEn: '5 / 8 • Gap 1: Pricing',
    titleAr: 'فجوة الأسعار قبل زيارة السوق (S-024 و S-072)',
    titleEn: 'Gap 1: Pricing Parity & Validity Before Branch Visit',
    narrationAr:
      'نيجي لأهم تلات فجوات لقيناها قبل ما العميل يروح السوق أصلاً. أولاً الأسعار: رصدت S-024 وS-072 غياب تواريخ السريان وتضارب ستاشر ألف جنيه خارجياً، فجاء الكتالوج المؤرخ وقفل السعر ٧٢ ساعة.',
    spokenAr:
      'نِيجِي لِأَهَمِّ ثَلَاثِ فَجَوَاتٍ لَقِينَاهَا قَبْلَ مَا العَمِيلُ يَرُوحُ السُّوقَ أَصْلاً. أَوَّلاً الأَسْعَارُ: رَصَدَتِ المَصَادِرُ إِسْ أَرْبَعَةٍ وَعِشْرِينَ وَإِسْ اثْنَيْنِ وَسَبْعِينَ غِيَابَ تَوَارِيخِ السَّرَيَانِ وَتَضَارُبَ سِتَّةَ عَشَرَ أَلْفَ جُنَيْهٍ خَارِجِيّاً، فَجَاءَ الكَتَالُوجُ المُؤَرَّخُ وَقُفْلُ السِّعْرِ اثْنَيْنِ وَسَبْعِينَ سَاعَةً.',
    narrationEn:
      'Now three key gaps found before buyers even reach the showroom. First, pricing trust: S-024 and S-072 documented prices without effective dates and a 16,000 EGP external conflict — solved by dated pricing and 72h lock.',
    interaction: {
      clickTourId: 'tour-passport-price-badge',
      pointerMode: 'focus',
      calloutAr: 'مثال حي · قفل السعر ٧٢ ساعة',
      calloutEn: 'Live Example · 72h Price-Lock',
      timing: 'before-narration',
      resultTourId: 'tour-passport-price-badge',
      glideMs: 520,
      settleMs: 250,
    },
  },
  {
    id: 'step6_gap_maps',
    order: 6,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: أهم ٣ فجوات',
    chapterTitleEn: 'Ch 4: 3 Blind Spots',
    estimatedSeconds: 17,
    durationArSec: 17,
    durationEnSec: 17,
    target: {
      tab: 'maps',
      tourId: 'tour-branch-BR-12',
    },
    badgeAr: '٦ / ٨ • فجوة ٢: الخرائط',
    badgeEn: '6 / 8 • Gap 2: Maps',
    titleAr: 'فجوة الخرائط: 17 بطاقة لـ 14 فرعاً وتكرار مول العرب',
    titleEn: 'Gap 2: 17 Listings Across 14 Sites & Duplicate Pin',
    narrationAr:
      'تاني فجوة على خرائط جوجل: المصادر S-028 لـ S-036 رصدت ١٧ بطاقة لـ ١٤ فرع فعلي، منها بطاقة مكررة لمول العرب ٣.١ نجمة وصفر ردود، فنوحدها ونفعل الرد السريع.',
    spokenAr:
      'تَانِي فَجْوَةٍ عَلَى خَرَائِطِ جُوجِلْ: المَصَادِرُ إِسْ ثَمَانِيَةٍ وَعِشْرِينَ إِلَى سِتَّةٍ وَثَلَاثِينَ رَصَدَتْ سَبْعَةَ عَشَرَ بَطَاقَةً لِأَرْبَعَةَ عَشَرَ فَرْعاً فِعْلِيّاً، مِنْهَا بَطَاقَةٌ مُكَرَّرَةٌ لِمُولِ العَرَبِ بِتَقْيِيمِ ثَلَاثَةٍ وَوَاحِدٍ مِنَ عَشَرَةٍ وَصِفْرِ رُدُودٍ، فَنُوَحِّدُهَا وَنُفَعِّلُ الرَّدَّ السَّرِيعَ.',
    narrationEn:
      'Second, Google Maps: S-028 through S-036 documented 17 listings across 14 physical sites, including a 3.1 stars duplicate Mall of Arabia pin with zero replies — unified with a 24h SLA.',
    interaction: {
      clickTourId: 'tour-branch-BR-12',
      pointerMode: 'click',
      calloutAr: 'مثال حي · مول العرب 3.1★',
      calloutEn: 'Example · Mall of Arabia 3.1★',
      timing: 'before-narration',
      resultTourId: 'tour-branch-BR-12',
      glideMs: 520,
      settleMs: 500,
    },
  },
  {
    id: 'step7_gap_aua',
    order: 7,
    chapter: 4,
    chapterTitleAr: 'الفصل ٤: أهم ٣ فجوات',
    chapterTitleEn: 'Ch 4: 3 Blind Spots',
    estimatedSeconds: 15,
    durationArSec: 15,
    durationEnSec: 15,
    target: {
      tab: 'aua_b2b',
      tourId: 'tour-aua-header',
    },
    badgeAr: '٧ / ٨ • فجوة ٣: AUA',
    badgeEn: '7 / 8 • Gap 3: AUA',
    titleAr: 'فجوة المستعمل AUA وربط إنكوليس وليدر 71',
    titleEn: 'Gap 3: AUA Feeds Prototype, Incolease & Leader #71',
    narrationAr:
      'تالت فجوة في قطاع المستعمل AUA: رصدت S-003 وS-027 ضعف الظهور الرقمي. هنا نموذج قنوات نشر مهيأة وربط الاستبدال بإنكوليس وتأمين ليدر قيد ٧١.',
    spokenAr:
      'تَالِتْ فَجْوَةٍ فِي قِطَاعِ المُسْتَعْمَلِ إِيهْ يُو إِيهْ: رَصَدَتِ المَصَادِرُ إِسْ ثَلَاثَةٍ وَإِسْ سَبْعَةٍ وَعِشْرِينَ ضَعْفَ الظُّهُورِ الرَّقْمِيِّ. هُنَا نَمُوذَجُ قَنَوَاتِ نَشْرٍ مُهَيَّأَةٍ وَرَبْطُ الِاسْتِبْدَالِ بِإِنْكُولِيسْ وَلِيدَرْ قَيْدِ وَاحِدٍ وَسَبْعِينَ.',
    narrationEn:
      'Third, AUA used cars: S-003 and S-027 found low portal coverage. Here is a configured feeds prototype integrated with Incolease and Leader Insurance FRA #71.',
    interaction: {
      clickTourId: 'tour-aua-header',
      pointerMode: 'focus',
      calloutAr: 'مثال حي · ربط AUA والمجموعة',
      calloutEn: 'Example · AUA Cross-Group',
      timing: 'before-narration',
      resultTourId: 'tour-aua-header',
      glideMs: 520,
      settleMs: 250,
    },
  },

  // =========================================================================
  // CHAPTER 5 — EXECUTIVE VALUE, PILOT & FULL STUDY (Step 8)
  // =========================================================================
  {
    id: 'step8_executive',
    order: 8,
    chapter: 5,
    chapterTitleAr: 'الفصل ٥: منظور الإدارة',
    chapterTitleEn: 'Ch 5: Executive ROI',
    estimatedSeconds: 16,
    durationArSec: 16,
    durationEnSec: 15,
    target: {
      tab: 'strategy',
      requiresManagementMode: true,
      strategySubTab: 'pitch_value',
      tourId: 'tour-strategy-roi',
    },
    badgeAr: '٨ / ٨ • الإدارة والدراسة',
    badgeEn: '8 / 8 • ROI & Study',
    titleAr: 'خطة 60 يوماً في 3 فروع والرابط الكامل للدراسة',
    titleEn: '60-Day 3-Branch Pilot & Full 15-Opportunity Study',
    narrationAr:
      'وأخيراً من منظور الإدارة: نوصي بتجربة ٦٠ يوماً في ٣ فروع مع لوحة العمليات المقترحة. محاكي العائد أرقام محاكاة بخط أساس غير متاح، وكل الدراسة والـ ١٥ فرصة والملفات موجودة هنا.',
    spokenAr:
      'وَأَخِيراً مِنْ مَنْظُورِ الإِدَارَةِ: نُوصِي بِتَجْرِبَةٍ سِتِّينَ يَوْماً فِي ثَلَاثَةِ فُرُوعٍ مَعَ لَوْحَةِ العَمَلِيَّاتِ المُقْتَرَحَةِ. مُحَاكِي العَائِدِ أَرْقَامُ مُحَاكَاةٍ بِخَطِّ أَسَاسٍ غَيْرِ مُتَاحٍ، وَكُلُّ الدِّرَاسَةِ وَالخَمْسَةَ عَشَرَ فُرْصَةً وَالمَلَفَّاتُ مَوْجُودَةٌ هُنَا.',
    narrationEn:
      'Finally, from leadership’s view: we propose a 60-day pilot across three branches plus the ops prototype. Simulator projections carry Baseline: Not Available, while the full 15-opportunity study stays right here.',
    interaction: {
      clickTourId: 'tour-nav-management',
      pointerMode: 'click',
      calloutAr: 'افتح · منظور الإدارة والدراسة',
      calloutEn: 'Open · Admin ROI & Study',
      timing: 'before-narration',
      resultTourId: 'tour-strategy-roi',
      glideMs: 520,
      settleMs: 650,
    },
  },
];
