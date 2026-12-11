import { ShowcaseStep } from './types';

export const SHOWCASE_LOCAL_STORAGE_KEY = 'eltarek_tariq_pass_showcase_seen_v1';

/**
 * 11 choreographed executive pitch stations for El Tarek Automotive — Tariq Pass™.
 * Aligned 100% with the 28-file intelligence package and 72 verified sources (S-001 to S-072).
 * Each narration covers: (1) Problem & Gap, (2) Verified Evidence Rationale,
 * (3) Mechanism & Value, and (4) Smooth transition to the next station.
 */
export const SHOWCASE_STEPS: ShowcaseStep[] = [
  {
    id: 'hero',
    order: 1,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      tourId: 'tour-hero',
    },
    badgeAr: 'المحطة ١ / ١١ • الرؤية التنفيذية',
    badgeEn: 'Station 1 / 11 • Executive Vision',
    titleAr: 'طارق باس™: سد فجوة قفل الصفقة وتفكك القيمة عبر قطاعات المجموعة السبعة',
    titleEn: 'Tariq Pass™: Closing the Deal-Lock & Cross-Group Value Chasm',
    narrationAr:
      'أهلاً بحضراتكم في العرض التنفيذي لمنصة طارق باس. النقطة العمياء الهيكلية في السوق ليست نقص المخزون، بل فجوة قفل الصفقة وتفكك القيمة عبر قطاعات المجموعة السبعة — من الطارق أوتوموتيف إلى AUA للسيارات المستعملة، وليدر للوساطة التأمينية قيد الرقابة المالية رقم ٧١، وإنكوليس، وMWA، وA Travel، وأليكس ترانس — في وقت تتوسع فيه منصات رقمية مثل التوكيل مع فاليو، وسيلندر، والليثي، وأبو غالي لاقتناص العميل قبل وصوله للمعرض. صممنا هذا المدخل ليوحّد قوة المجموعة السبعية في رحلة رقمية شفافة واحدة. والآن ننتقل إلى كتالوج الأسعار الحية لنرى كيف نحسم فوضى التسعير بالأرقام.',
    narrationEn:
      'Welcome to the executive walkthrough of Tariq Pass. The structural blind spot is not inventory—it is the Deal-Lock and Cross-Group Value Chasm separating El Tarek’s seven sectors—El Tarek Automotive, AUA Used Cars, Leader Insurance Brokerage, Incolease, MWA, A Travel, and Alex Trans—while digital-first disruptors like ElTawkeel.com with valU, Sylndr, Ellaithy, and Abou Ghaly disintermediate legacy showrooms. This executive hero unifies all seven group capabilities into one trusted digital gateway. Next, let us step into the live showroom catalog to see how we eliminate pricing ambiguity.',
  },
  {
    id: 'catalog',
    order: 2,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      tourId: 'tour-catalog',
    },
    badgeAr: 'المحطة ٢ / ١١ • كتالوج الأسعار الموحد',
    badgeEn: 'Station 2 / 11 • Unified Price Catalog',
    titleAr: 'كتالوج حي مؤرخ يغلق فجوة التسعير والأوفربرايس',
    titleEn: 'Timestamped Live Catalog Eliminating Price Gaps & Overprice',
    narrationAr:
      'التدقيق الرقمي في الدليلين S-072 وS-024 كشف فجوة حادة: موقع الطارق أوتوموتيف لا ينشر أي أسعار، وصفحة عروض DFSK فارغة تماماً رغم الحملة الصحفية لكاش باك يصل إلى ١.١٣٥ مليون جنيه في S-026، بينما تُنشر أسعار الموديلات بلا تاريخ سريان، مما غذّى تضارباً خارجياً بقيمة ١٦ ألف جنيه بين SPARKD-EV وكونتكت كارز وترك المشتري فريسة لأوفربرايس السوق الذي بلغ ١.٤ إلى ١.٦ مليون جنيه. لذلك بنينا كتالوجاً حياً مؤرخاً يمتثل للمادتين ٥ و٦ من قانون حماية المستهلك ١٨١ لسنة ٢٠١٨ وفق S-065، ويعرض السعر الرسمي والحجز الشفاف فوراً. والخطوة التالية هي المقارن الذكي لحسم اختيار الفئة.',
    narrationEn:
      'Our digital audit under S-072 and S-024 exposed a critical gap: eltarekautomotive.com publishes zero prices and dfskegypt.com/offers sits empty despite the 1.135 million EGP cashback press campaign in S-026, while dfskegypt.com/models lists prices without effective dates—fueling a 16,000 EGP external conflict between SPARKD-EV and ContactCars and leaving buyers exposed to 1.4M–1.6M EGP market overprice. We engineered a live, timestamped catalog compliant with Consumer Protection Law 181 of 2018 Articles 5 and 6 under S-065. Next, let us open the interactive comparator that turns buyer hesitation into conviction.',
  },
  {
    id: 'comparator',
    order: 3,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: true,
      tourId: 'tour-comparator',
    },
    badgeAr: 'المحطة ٣ / ١١ • المقارن الذكي',
    badgeEn: 'Station 3 / 11 • Smart Comparator',
    titleAr: 'مقارنة جانبية فورية تحسم اختيار الفئة',
    titleEn: 'Side-by-Side Spec Comparator for Decisive Trim Selection',
    narrationAr:
      'أكبر سبب لتأجيل الشراء داخل صالة العرض هو الحيرة بين فئتين متقاربتين في السعر، خاصة عند المقارنة بين سيارات البنزين التقليدية والهجينة. سيكولوجياً، المقارنة الذهنية ترفع العبء المعرفي وتدفع العميل لمغادرة المعرض للتفكير. لذلك بنينا هذا المقارن التفاعلي ليضع الأداء، الضمان، والقيمة الإجمالية جنباً إلى جنب في شاشة واحدة واضحة، فيحسم العميل اختياره بثقة هندسية داخل المنصة. وبعد حسم المقارنة، ننتقل مباشرة إلى حاسبة التوفير لسيارات REEV الهجينة.',
    narrationEn:
      'The top cause of showroom stall is buyer paralysis between closely priced trims—especially when weighing traditional petrol against hybrid powertrains. Behaviorally, mental math creates cognitive friction that pushes shoppers to walk away and never return. Our side-by-side comparator aligns range, warranty, and total ownership value in one clean matrix, turning sales persuasion into self-guided conviction. From here, let us examine the REEV economics calculator to prove fuel savings mathematically.',
  },
  {
    id: 'reev_calc',
    order: 4,
    target: {
      tab: 'demo',
      demoStep: 1,
      demoComparatorOpen: false,
      tourId: 'tour-reev-calc',
    },
    badgeAr: 'المحطة ٤ / ١١ • حاسبة التوفير REEV',
    badgeEn: 'Station 4 / 11 • REEV Savings Calculator',
    titleAr: 'إثبات العائد الاقتصادي للسيارات الهجينة ممتدة المدى',
    titleEn: 'Proving Range-Extended EV Economics on Daily Egyptian Commutes',
    narrationAr:
      'العميل المصري يتردد أمام السيارات الكهربائية بسبب قلق الشحن وتكلفة التحول. لكن بياناتنا التقنية في الدليل S-009 تؤكد أن مدى القيادة الكهربائي الصافي لسيارات REEV يتراوح بين ٨٧ و١٢٩ كيلومتراً يومياً، وهو ما يغطي أغلب مشاوير القاهرة اليومية بالكهرباء مع أمان محرك البنزين للسفر الطويل. هذه الحاسبة التفاعلية تترجم الكيلومترات اليومية فوراً إلى وفر سنوي حقيقي بالجنيه المصري، مما يزيل الاعتراض السعري. والآن ننتقل إلى المرحلة الثانية: مسارات التمويل الخمسة والامتثال البنكي.',
    narrationEn:
      'Egyptian buyers hesitate on electrified vehicles due to range anxiety and unfamiliar running costs. Yet our technical benchmark under S-009 confirms that REEV platforms deliver 87 to 129 kilometers of pure electric range—covering daily Cairo commutes on electricity while keeping a petrol generator for highway confidence. This calculator converts daily kilometers into tangible annual EGP fuel savings, neutralizing sticker shock. Next, we move to Step 2: our five financing rails and CBE compliance.',
  },
  {
    id: 'finance_rails',
    order: 5,
    target: {
      tab: 'demo',
      demoStep: 2,
      demoComparatorOpen: false,
      tourId: 'tour-finance-rails',
    },
    badgeAr: 'المحطة ٥ / ١١ • مسارات التمويل والامتثال',
    badgeEn: 'Station 5 / 11 • 5 Finance Rails & CBE DBR',
    titleAr: '٥ مسارات تمويل وإنقاذ تلقائي للصفقة وفق سقف البنك المركزي ٥٠٪',
    titleEn: '5 Finance Rails, F-04 Deal-Rescue & CBE 50% DBR Guardrails',
    narrationAr:
      'وسط أسعار فائدة تتراوح بين ٢٠ و٢١٪ وفق S-042 وسقف البنك المركزي المصري للعبء الائتماني عند ٥٠٪ من صافي الدخل طبقاً لـ S-047 وS-053، تنهار صفقات كثيرة عند الرفض البنكي المتأخر. لذلك دمجنا ٥ مسارات تمويل حية: بروتوكول بنك التنمية الصناعية وماستركارد نوفمبر ٢٠٢٦ في S-007، ومصرف أبوظبي الإسلامي ٤.٩٨٪ في S-022، وفاليو حتى ٦٠ شهراً بدون حظر بيع في S-020، والإمارات دبي الوطني ٠٪ في S-021، والتأجير التمويلي للشركات عبر إنكوليس. ومع آلية إنقاذ الصفقة التلقائي F-04 وحماية البيانات طبقاً لقانون ١٥١ لسنة ٢٠٢٠ الساري في نوفمبر ٢٠٢٦ وفق S-069، لا نفقد مشترياً مؤهلاً. والآن ننتقل لجواز قفل السعر وفحص التسليم.',
    narrationEn:
      'Amid 20–21% interest rates under S-042 and the Central Bank of Egypt’s 50% Debt-Burden Ratio cap under S-047 and S-053, too many deals collapse at late-stage bank rejection. We integrated five live financing rails: the November 2026 IDB and Mastercard protocol under S-007, ADIB at 4.98% under S-022, valU up to 60 months with no sales ban under S-020, Emirates NBD 0% under S-021, and Incolease B2B leasing. Paired with F-04 automatic Deal-Rescue and PDPL Law 151 of 2020 privacy compliance ahead of November 2026 enforcement under S-069, qualified buyers convert cleanly. Next, let us unlock the Price-Lock Passport and PDI handover.',
  },
  {
    id: 'passport_pdi',
    order: 6,
    target: {
      tab: 'demo',
      demoStep: 3,
      demoComparatorOpen: false,
      tourId: 'tour-passport-pdi',
    },
    badgeAr: 'المحطة ٦ / ١١ • جواز طارق وفحص ٢٤ نقطة',
    badgeEn: 'Station 6 / 11 • 72h Price-Lock Passport & 24-Point PDI',
    titleAr: 'جواز قفل سعر ٧٢ ساعة مدعوم بالمخزون وفحص تسليم رقمي من ٢٤ نقطة',
    titleEn: '72-Hour Stock-Backed Price-Lock Passport & 24-Point Digital PDI',
    narrationAr:
      'شكاوى العملاء المتكررة في ٢٠٢٥ و٢٠٢٦ وفق الدليل S-034 تتركز حول تغيّر السعر قبل التسليم وتأخر الإفراج الجمركي والتراخيص. لذلك يصدر طارق باس جواز قفل سعر لمدة ٧٢ ساعة مدعوماً بالمخزون الفعلي مع عداد تنازلي حي، وختم تحقق QR، ومشاركة فورية لملخص الصفقة عبر واتساب. كما يوثّق التسليم عبر قائمة فحص رقمية من ٢٤ نقطة PDI ومتتبع شفاف للجمارك والترخيص، ليغلق النزاعات قبل وقوعها. وبعد إتمام رحلة العميل الفردي، ننتقل إلى مركز خرائط الفروع والسمعة الرقمية.',
    narrationEn:
      'Recurring 2025–2026 customer complaints documented in S-034 center on pre-delivery price shifts and opaque customs or licensing delays. Tariq Pass resolves this with a 72-hour stock-backed Price-Lock Passport featuring a live countdown, deterministic QR verification, and instant WhatsApp summary sharing. Handover is governed by a 24-Point Digital PDI checklist alongside a live customs and licensing tracker, eliminating delivery friction. Having completed the retail buyer flow, let us inspect our Branch Network and Maps Intelligence Hub.',
  },
  {
    id: 'maps_hub',
    order: 7,
    target: {
      tab: 'maps',
      tourId: 'tour-maps-hub',
    },
    badgeAr: 'المحطة ٧ / ١١ • خريطة الفروع والسمعة الرقمية',
    badgeEn: 'Station 7 / 11 • Branch Network & Maps Audit',
    titleAr: 'حوكمة ١٧ موقعاً على خرائط جوجل وحماية السمعة من التكرار والانتحال',
    titleEn: 'Governing 17 Google Maps Pins & Defending Brand Reputation',
    narrationAr:
      'مراجعتنا الدقيقة لخرائط جوجل في الأدلة S-028 حتى S-036 رصدت ١٧ موقعاً و٣٦٩٧ تقييماً بمتوسط مرجّح ٤.١٧ نجمة، تتصدرها القطامية DFSK عند ٤.٨ نجمة ونيسان 3S محرم بك عند ٤.٥ نجمة. لكن الفجوة الحرجة ظهرت في وجود موقع مكرر لمول العرب بتقييم ٣.١ نجمة من ٧٥ مراجعة بجانب الموقع الرئيسي ٤.١ نجمة، مع نسبة رد صفر بالمئة من المالك، وكيانات مشابهة غير تابعة للمجموعة في مدينة نصر وفق S-036. هذه الخريطة التفاعلية توجّه العميل للموقع الرسمي الموثق وتحمي سمعة المجموعة. والآن ننتقل إلى منظومة AUA للاستبدال وقطاع الشركات B2B.',
    narrationEn:
      'Our Google Maps audit across S-028 through S-036 mapped 17 pins and 3,697 reviews at a 4.17-star weighted average, led by flagship Katameya DFSK at 4.8 stars and Nissan 3S Moharam Bek at 4.5 stars. Yet it exposed a critical leak: a duplicate Mall of Arabia pin sitting at 3.1 stars across 75 reviews alongside its primary 4.1-star pin, 0% observed owner replies, and unaffiliated lookalike entities in Nasr City under S-036. This verified hub routes buyers cleanly to official locations and protects brand equity. Next, let us step into AUA Trade-In and our B2B fleet ecosystem.',
  },
  {
    id: 'aua_b2b',
    order: 8,
    target: {
      tab: 'aua_b2b',
      tourId: 'tour-aua-b2b',
    },
    badgeAr: 'المحطة ٨ / ١١ • AUA للاستبدال وأساطيل الشركات',
    badgeEn: 'Station 8 / 11 • AUA Trade-In, Incolease & Leader #71',
    titleAr: 'تفعيل AUA للسيارات المستعملة مع التأجير التمويلي إنكوليس وتأمين ليدر قيد ٧١',
    titleEn: 'Activating AUA Used Cars with Incolease B2B & Leader FRA #71',
    narrationAr:
      'الاستبدال والأساطيل يمثلان كنزاً غير مستغل داخل المجموعة: ذراع AUA للسيارات المستعملة والاستبدال في مصطفى كامل بالإسكندرية يمتلك حالياً بصمة رقمية صفرية على كونتكت كارز وهتلاقي وسيلندر وفق S-003 وS-027. عبر هذه البوابة ندمج تقييم الاستبدال في AUA مباشرة مع التأجير التمويلي للشركات عبر إنكوليس في S-018 وS-061 لتحقيق وفر ضريبي مؤسسي ٢٢.٥٪، وتغطية الأساطيل عبر ليدر للوساطة التأمينية المقيدة بالهيئة العامة للرقابة المالية رقم ٧١ بفريق ٤٥ موظفاً ومحفظة تقارب ١٢٥ مليون جنيه أقساط وفق S-018، فتبقى كامل دورة القيمة داخل المجموعة. والآن ننتقل إلى محرك ما بعد البيع 3S.',
    narrationEn:
      'Trade-ins and corporate fleets are an untapped goldmine inside the group: AUA Used Cars and Trade-In in Mostafa Kamel, Alexandria currently holds zero digital footprint on ContactCars, Hatla2ee, or Sylndr under S-003 and S-027. This portal unifies AUA trade-in valuation directly with Incolease corporate financial leasing under S-018 and S-061—unlocking a 22.5% corporate tax shield—and fleet coverage via Leader Insurance Brokerage, FRA Registration #71, with 45 specialists and roughly 125 million EGP in premiums under S-018. From cross-group fleet value, let us move to our 3S aftersales retention engine.',
  },
  {
    id: 'aftersales_3s',
    order: 9,
    target: {
      tab: 'aftersales_crm',
      tourId: 'tour-aftersales-3s',
    },
    badgeAr: 'المحطة ٩ / ١١ • ما بعد البيع والولاء 3S',
    badgeEn: 'Station 9 / 11 • Aftersales 3S & Service-to-Sales',
    titleAr: 'سد فجوة جداول الصيانة وتفعيل التقاط المبيعات من مراكز الخدمة F-09',
    titleEn: 'Closing the Maintenance Schedule Gap & F-09 Service-to-Sales',
    narrationAr:
      'الربحية المستدامة تبدأ بعد التسليم، لكن فحص صفحة الخدمة وقطع الغيار على موقع DFSK في الدليل S-010 كشف أن ملفات جداول الصيانة غير متاحة للعميل. هذه البوابة تغلق تلك الفجوة بالكامل، وتفعّل ميزة الصيانة المجانية ٤ سنوات أو ٦٠ ألف كيلومتر لموديلات DFSK ٢٠٢٧ مع تقسيط الصيانة بـ ٠٪ عبر بطاقات بنك التنمية الصناعية وماستركارد. كما تدمج محرك F-09 لالتقاط فرص الترقية والاستبدال عند فواتير الإصلاح المرتفعة، وخدمة كونسيرج واتساب على الرقم ١٩٨٥٠. والآن ننتقل لوضع الإدارة العليا وغرفة عمليات نيكسس.',
    narrationEn:
      'Sustainable margin compounds after handover, yet our audit of dfskegypt.com/service-parts under S-010 found maintenance schedule PDFs listed as Not Available. This 3S portal closes that gap completely—activating 4-year or 60,000-kilometer free maintenance on MY2027 DFSK models alongside 0% maintenance installments via IDB Mastercard. It also powers the F-09 Service-to-Sales intercept on high-repair tickets and connects directly to the 19850 WhatsApp Concierge. Now let us enter Management Mode to inspect the EL TAREK NEXUS Operations Command Center.',
  },
  {
    id: 'nexus_ops',
    order: 10,
    target: {
      tab: 'nexus',
      requiresManagementMode: true,
      nexusSubTab: 'command',
      tourId: 'tour-nexus-ops',
    },
    badgeAr: 'المحطة ١٠ / ١١ • غرفة عمليات نيكسس',
    badgeEn: 'Station 10 / 11 • EL TAREK NEXUS Command',
    titleAr: 'طبقة قيادة تشغيلية خفيفة توحّد Odoo وDMS بستة وكلاء ذكاء اصطناعي',
    titleEn: 'Lightweight Command Layer Bridging Hybrid ERP with 6 HITL AI Agents',
    narrationAr:
      'بدلاً من تعطيل الأعمال بمشروع تغيير ERP معقد، تعمل منظومة EL TAREK NEXUS كطبقة قيادة تشغيلية خفيفة تجسر بيئة تكنولوجيا المعلومات الهجينة في المجموعة بين Odoo وأنظمة DMS الداخلية وجداول الإكسل الموروثة وفق الفجوة GAP-01. توفر الغرفة ٦ وكلاء ذكاء اصطناعي بإشراف بشري كامل، وملفات صفقات موحدة عبر الشركات التابعة، وقياساً مغلق الحلقة لعائد الإنفاق الإعلاني UTM ROAS، مع نظام إدارة أسعار حي CMS يمنع تكرار أي تضارب سعري مستقبلاً. وأخيراً نختتم جولتنا في لوحة الاستراتيجية والعائد.',
    narrationEn:
      'Rather than stalling operations with a heavy ERP replacement, EL TAREK NEXUS acts as a lightweight operational command layer bridging El Tarek’s hybrid IT landscape across Odoo, internal DMS, and legacy Excel workflows documented in GAP-01. It deploys six Human-in-the-Loop AI Agents, Unified Cross-Subsidiary Deal Jackets, closed-loop UTM ROAS attribution, and a Live Pricing CMS that permanently prevents external price conflicts. Finally, let us conclude in the Executive Strategy and ROI Blueprint.',
  },
  {
    id: 'strategy_roi',
    order: 11,
    target: {
      tab: 'strategy',
      requiresManagementMode: true,
      strategySubTab: 'pitch_value',
      tourId: 'tour-strategy-roi',
    },
    badgeAr: 'المحطة ١١ / ١١ • الاستراتيجية وخارطة الإطلاق',
    badgeEn: 'Station 11 / 11 • Strategy, 72 Sources & 60-Day Pilot',
    titleAr: 'حوكمة علمية بـ ٧٢ مصدراً موثقاً ومصفوفة ١٥ فرصة وإطلاق تجريبي في ٦٠ يوماً',
    titleEn: '72 Verified Sources, 15-Opportunity Matrix & 60-Day 3-Branch Pilot',
    narrationAr:
      'في محطتنا الختامية، نضع أمام مجلس الإدارة حزمة استخباراتية من ٢٨ ملفاً و٧٢ مصدراً موثقاً من S-001 إلى S-072، مع التزام علمي صارم بالشفافية: أي مؤشر داخلي غير مفصح عنه يُعرض صراحة كـ Baseline: Not Available وأي أرقام محاكاة تحمل وسم SIMULATED DATA وفق فجوات GAP-01 إلى GAP-08. وترتب مصفوفة الـ ١٥ فرصة المرجّحة أولوياتنا نحو إطلاق تجريبي خلال ٦٠ يوماً في ٣ فروع — القطامية ومول العرب وأوتومول الإسكندرية — دون الحاجة لأي تعديل جذري في أنظمة ERP. شكراً لمتابعتكم، ويمكنكم الآن استكشاف المنصة بحرية.',
    narrationEn:
      'In our closing station, we present the board with a 28-file intelligence package anchored to 72 verified sources from S-001 through S-072, governed by strict scientific transparency: undisclosed internal metrics are explicitly marked Baseline: Not Available and all simulated figures carry clear SIMULATED DATA labels across GAP-01 through GAP-08. Our 15-Opportunity weighted matrix prioritizes a low-risk 60-day pilot across three flagship branches—Katameya, Mall of Arabia, and Alexandria Automall—requiring zero heavy ERP overhaul. Thank you for joining; you may now explore freely or replay anytime.',
  },
];
