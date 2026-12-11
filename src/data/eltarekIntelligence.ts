import { OpportunityCriterionScores } from '../utils/valueEngine';
import { withBase } from '../utils/assetUrl';

export interface VehicleModel {
  id: string;
  brand: string;
  modelAr: string;
  modelEn: string;
  year: number;
  categoryAr: string;
  categoryEn: string;
  roleBadgeAr: string;
  roleBadgeEn: string;
  powertrain: 'REEV' | 'E-POWER' | 'ICE';
  seats: number;
  horsepower: string;
  evRangeKm: number;
  totalRangeKm: number;
  batteryKwh: number;
  iceFuelLPer100Km: number;
  warrantyAr: string;
  warrantyEn: string;
  officialPriceEgp: number;
  priceObservedAt: string;
  historicalLaunchPriceEgp?: number;
  portalConflictPriceEgp?: number;
  marketOverpriceAvgEgp?: number;
  cashbackPromoEgp: number;
  sourceIds: string[];
  priceProvenanceNoteAr: string;
  priceProvenanceNoteEn: string;
  branchStockSimulated: Array<{
    branchId: string;
    branchNameAr: string;
    branchNameEn: string;
    availableUnits: number;
    baySlaHours: number;
  }>;
}

export const VEHICLES_CATALOG: VehicleModel[] = [
  {
    id: 'dfsk-e5-2027',
    brand: 'DFSK',
    modelAr: 'DFSK E5 REEV (7 مقاعد هجينة ممتدة المدى)',
    modelEn: 'DFSK E5 REEV (7-Seater Plug-In Hybrid SUV)',
    year: 2027,
    categoryAr: 'وكالة حصرية — SUV عائلية 7 مقاعد REEV',
    categoryEn: 'Exclusive OEM Agency — 7-Seater REEV SUV',
    roleBadgeAr: 'وكيل حصري رسمي (S-008)',
    roleBadgeEn: 'Exclusive Agent (S-008)',
    powertrain: 'REEV',
    seats: 7,
    horsepower: '175 حصان كهربائي + 1.5L مولد',
    evRangeKm: 87,
    totalRangeKm: 1150,
    batteryKwh: 17.52,
    iceFuelLPer100Km: 8.8,
    warrantyAr: '7 سنوات أو 150,000 كم (شامل البطارية) + صيانة مجانية 4 سنوات/60 ألف كم',
    warrantyEn: '7 Years / 150,000 km (incl. Battery) + 4Y/60k km Free Maintenance',
    officialPriceEgp: 1294900,
    priceObservedAt: '2026-12-09 (S-023 / S-024 / S-072)',
    historicalLaunchPriceEgp: 1144900,
    portalConflictPriceEgp: 1278900,
    marketOverpriceAvgEgp: 1400000,
    cashbackPromoEgp: 0,
    sourceIds: ['S-008', 'S-009', 'S-012', 'S-023', 'S-024', 'S-025'],
    priceProvenanceNoteAr:
      'سعر الإطلاق الرسمي ديسمبر 2025: 1,144,900 ج.م (تاريخي S-012) · زيادة يونيو 2026 لموديل 2027: 1,294,900 ج.م (S-023) · تعارض مرصود على SPARKD-EV: 1,278,900 ج.م بفارق 16,000 ج.م بينما يصل متوسط السوق/الأوفر برايس على ContactCars إلى 1,400,000 ج.م (S-024). جواز TARIQ PASS يثبّت السعر الرسمي 1,294,900 ج.م بدون أوفر برايس.',
    priceProvenanceNoteEn:
      'Dec 2025 Launch: 1,144,900 EGP (Historical S-012) · June 2026 MY2027 Official: 1,294,900 EGP (S-023) · External portal conflict: 1,278,900 EGP (16k EGP gap) vs 1,400,000 EGP market overprice on ContactCars (S-024). TARIQ PASS locks official 1,294,900 EGP price with zero overprice.',
    branchStockSimulated: [
      { branchId: 'BR-13', branchNameAr: 'مجمع القطامية / DFSK مصر (4.8★)', branchNameEn: 'Katameya DFSK Flagship Hub (4.8★)', availableUnits: 6, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Desert Rd Automall (4.2★)', availableUnits: 4, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia 6th of October (4.1★)', availableUnits: 3, baySlaHours: 8 },
      { branchId: 'BR-15', branchNameAr: 'معرض مول العروبة — طنطا (4.0★)', branchNameEn: 'Tanta Orouba Mall (4.0★)', availableUnits: 2, baySlaHours: 12 },
    ],
  },
  {
    id: 'dfsk-e5-plus-2027',
    brand: 'DFSK',
    modelAr: 'DFSK E5 Plus REEV (7 مقاعد فئة بريميوم)',
    modelEn: 'DFSK E5 Plus REEV (7-Seater Flagship Hybrid)',
    year: 2027,
    categoryAr: 'وكالة حصرية — SUV هجينة مدى 1,200 كم',
    categoryEn: 'Exclusive OEM Agency — 1,200 km Range REEV',
    roleBadgeAr: 'وكيل حصري رسمي (S-008)',
    roleBadgeEn: 'Exclusive Agent (S-008)',
    powertrain: 'REEV',
    seats: 7,
    horsepower: '214 حصان كهربائي + بطارية 25.3 ك.و.س',
    evRangeKm: 129,
    totalRangeKm: 1200,
    batteryKwh: 25.3,
    iceFuelLPer100Km: 9.2,
    warrantyAr: '7 سنوات أو 150,000 كم + صيانة مجانية 4 سنوات/60 ألف كم (S-009 / S-023)',
    warrantyEn: '7 Years / 150,000 km Warranty + 4Y/60k km Free Maintenance (S-009 / S-023)',
    officialPriceEgp: 1494900,
    priceObservedAt: '2026-12-09 (S-023 / S-025 / S-072)',
    historicalLaunchPriceEgp: 1374900,
    portalConflictPriceEgp: 1475000,
    marketOverpriceAvgEgp: 1580000,
    cashbackPromoEgp: 0,
    sourceIds: ['S-008', 'S-009', 'S-012', 'S-023', 'S-025'],
    priceProvenanceNoteAr:
      'سعر الإطلاق ديسمبر 2025: 1,374,900 ج.م (تاريخي S-012) · زيادة مايو 2026: 1,475,000 ج.م · السعر الرسمي الحالي لموديل 2027: 1,494,900 ج.م (S-023 / S-025). تغطي البطارية الأكبر (129 كم كهربائي صافي) كامل التنقل اليومي داخل القاهرة والإسكندرية بصفر بنزين.',
    priceProvenanceNoteEn:
      'Dec 2025 Launch: 1,374,900 EGP (Historical S-012) · May 2026: 1,475,000 EGP · Current MY2027 Official: 1,494,900 EGP (S-023 / S-025). 129 km pure EV range covers 100% of typical Greater Cairo/Alexandria daily commutes.',
    branchStockSimulated: [
      { branchId: 'BR-13', branchNameAr: 'مجمع القطامية / DFSK مصر (4.8★)', branchNameEn: 'Katameya DFSK Flagship Hub (4.8★)', availableUnits: 5, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Desert Rd Automall (4.2★)', availableUnits: 3, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia 6th of October (4.1★)', availableUnits: 2, baySlaHours: 8 },
    ],
  },
  {
    id: 'dfsk-600-2026',
    brand: 'DFSK',
    modelAr: 'DFSK 600 Turbo (7 مقاعد بنزين 1.5T)',
    modelEn: 'DFSK 600 1.5T GDI (7-Seater Family SUV)',
    year: 2026,
    categoryAr: 'وكالة حصرية — 7 مقاعد تيربو 181 حصان',
    categoryEn: 'Exclusive OEM Agency — 7-Seater 181 HP Turbo',
    roleBadgeAr: 'وكيل حصري رسمي (S-008)',
    roleBadgeEn: 'Exclusive Agent (S-008)',
    powertrain: 'ICE',
    seats: 7,
    horsepower: '181 حصان · 1.5T TGDI · 6 سرعات أوتوماتيك',
    evRangeKm: 0,
    totalRangeKm: 750,
    batteryKwh: 0,
    iceFuelLPer100Km: 7.9,
    warrantyAr: '7 سنوات أو 150,000 كم من الوكيل الحصري شركة الطارق (S-009)',
    warrantyEn: '7 Years / 150,000 km Exclusive Agent Warranty (S-009)',
    officialPriceEgp: 1388900,
    priceObservedAt: '2026-12-09 (S-023 / S-072)',
    historicalLaunchPriceEgp: 1294900,
    cashbackPromoEgp: 25000,
    sourceIds: ['S-008', 'S-012', 'S-023'],
    priceProvenanceNoteAr:
      'سعر الإطلاق ديسمبر 2025: 1,294,900 ج.م (S-012) · السعر الرسمي المرصود على dfskegypt.com/models وتحديث يونيو 2026: 1,388,900 ج.م (S-023 / S-072).',
    priceProvenanceNoteEn:
      'Dec 2025 Launch: 1,294,900 EGP (S-012) · Official listed price on dfskegypt.com/models & June 2026 circular: 1,388,900 EGP (S-023 / S-072).',
    branchStockSimulated: [
      { branchId: 'BR-13', branchNameAr: 'مجمع القطامية / DFSK مصر (4.8★)', branchNameEn: 'Katameya DFSK Flagship Hub (4.8★)', availableUnits: 4, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Desert Rd Automall (4.2★)', availableUnits: 3, baySlaHours: 6 },
      { branchId: 'BR-15', branchNameAr: 'معرض مول العروبة — طنطا (4.0★)', branchNameEn: 'Tanta Orouba Mall (4.0★)', availableUnits: 2, baySlaHours: 12 },
    ],
  },
  {
    id: 'nissan-xtrail-epower',
    brand: 'Nissan',
    modelAr: 'نيسان إكس تريل e-POWER (دفع رباعي e-4ORCE)',
    modelEn: 'Nissan X-Trail e-POWER (e-4ORCE 7-Seater)',
    year: 2026,
    categoryAr: 'موزع 3S معتمد — حائز على جائزة أفضل مبيعات نيسان 2025',
    categoryEn: 'Authorized 3S Dealer — Nissan Best Total Sales Winner',
    roleBadgeAr: 'موزع 3S معتمد (S-006 / S-015)',
    roleBadgeEn: 'Verified 3S Dealer (S-006 / S-015)',
    powertrain: 'E-POWER',
    seats: 7,
    horsepower: '211 حصان e-POWER دفع كهربائي مستمر',
    evRangeKm: 35,
    totalRangeKm: 920,
    batteryKwh: 2.1,
    iceFuelLPer100Km: 6.2,
    warrantyAr: 'ضمان نيسان مصر الرسمي + صيانة مركز نيسان الطارق 3S بمحرم بك (4.5★)',
    warrantyEn: 'Official Nissan Egypt Warranty + Moharam Bek 3S Service Center (4.5★)',
    officialPriceEgp: 2250000,
    priceObservedAt: '2026-12-09 (SIMULATED REFERENCE / S-006)',
    cashbackPromoEgp: 90000,
    sourceIds: ['S-006', 'S-015', 'S-026', 'S-030'],
    priceProvenanceNoteAr:
      'مدرجة رسمياً في محدد موزعي نيسان مصر لسيارة X-Trail e-Power (S-006) وشملت حملة كاش باك الطارق في سبتمبر 2026 (S-026). السعر المعروض محاكى لأغراض المقارنة التمويلية.',
    priceProvenanceNoteEn:
      'Explicitly confirmed on Nissan Egypt official locator for X-Trail e-Power (S-006) and included in El Tarek Sept 2026 Cashback campaign (S-026). Price shown is simulated for finance structuring.',
    branchStockSimulated: [
      { branchId: 'BR-09', branchNameAr: 'نيسان الطارق 3S — محرم بك الإسكندرية (4.5★)', branchNameEn: 'Nissan El Tarek 3S Moharam Bek (4.5★)', availableUnits: 4, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Desert Rd Automall (4.2★)', availableUnits: 2, baySlaHours: 6 },
    ],
  },
  {
    id: 'peugeot-5008-gt',
    brand: 'Peugeot / Multi-Brand',
    modelAr: 'بيجو 5008 GT (مشمولة بعرض مرابحة ADIB 4.98% وNBD 0%)',
    modelEn: 'Peugeot 5008 GT (ADIB 4.98% & Emirates NBD 0% Promo Eligible)',
    year: 2026,
    categoryAr: 'توزيع متعدد العلامات — عروض التمويل البنكي الخاصة',
    categoryEn: 'Multi-Brand Retail — Special Bank Campaign Model',
    roleBadgeAr: 'عرض ADIB 4.98% / NBD 0% (S-021 / S-022)',
    roleBadgeEn: 'ADIB 4.98% / NBD 0% Promo (S-021 / S-022)',
    powertrain: 'ICE',
    seats: 7,
    horsepower: '165 حصان · 1.6L Turbo · 6AT',
    evRangeKm: 0,
    totalRangeKm: 780,
    batteryKwh: 0,
    iceFuelLPer100Km: 7.4,
    warrantyAr: 'ضمان الوكيل المعتمد + مؤهلة لعرض مرابحة ADIB (4.98%) وعرض NBD (0%)',
    warrantyEn: 'Authorized Warranty + Eligible for ADIB 4.98% & Emirates NBD 0% templates',
    officialPriceEgp: 2420000,
    priceObservedAt: '2026-09-30 (Historical Bank Promo S-021 / S-022)',
    cashbackPromoEgp: 120000,
    sourceIds: ['S-003', 'S-021', 'S-022', 'S-026'],
    priceProvenanceNoteAr:
      'موثقة بالاسم في عروض الطارق المشتركة مع مصرف أبوظبي الإسلامي ADIB بمعدل ربح 4.98% (S-022) وبنك الإمارات دبي الوطني 0% فائدة على 50% (S-021).',
    priceProvenanceNoteEn:
      'Explicitly named in El Tarek co-branded financing promotions with ADIB (4.98% profit rate, S-022) and Emirates NBD (0% interest on 50%, S-021).',
    branchStockSimulated: [
      { branchId: 'BR-08', branchNameAr: 'معرض بيجو السرايا — طريق الجيش الإسكندرية (4.4★)', branchNameEn: 'Peugeot El Saraya Alexandria (4.4★)', availableUnits: 2, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia 6th of October (4.1★)', availableUnits: 2, baySlaHours: 8 },
    ],
  },
];

export interface BranchRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  govAr: string;
  govEn: string;
  activityAr: string;
  activityEn: string;
  phone: string;
  rating: number | null;
  reviews: number;
  duplicatePinNoteAr?: string;
  duplicatePinNoteEn?: string;
  statusTag: string;
  sourceId: string;
}

export const BRANCHES_DATA: BranchRecord[] = [
  {
    id: 'BR-13',
    nameAr: 'مجمع القطامية / DFSK مصر (التجمع الثالث — الدائري)',
    nameEn: 'Katameya Complex / DFSK Egypt Flagship (Ring Rd)',
    govAr: 'القاهرة',
    govEn: 'Cairo',
    activityAr: 'المقر الرئيسي لوكالة DFSK + مبيعات متعدد + مركز خدمة 3S',
    activityEn: 'DFSK Agency Flagship + Multi-Brand Sales + Service Hub',
    phone: '19850',
    rating: 4.8,
    reviews: 138,
    duplicatePinNoteAr: '3 نقاط متداخلة على خرائط جوجل: 4.8 (138 مراجعة)، 4.5 (51)، 4.4 (32)',
    duplicatePinNoteEn: '3 overlapping Google Maps pins: 4.8 (138 reviews), 4.5 (51), 4.4 (32)',
    statusTag: '[Verified — S-033]',
    sourceId: 'S-033',
  },
  {
    id: 'BR-01',
    nameAr: 'أوتومول الإسكندرية (داون تاون — الطريق الصحراوي قطعة A1)',
    nameEn: 'Alexandria Auto Mall (Cairo-Alex Desert Rd Plot A1)',
    govAr: 'الإسكندرية',
    govEn: 'Alexandria',
    activityAr: 'المقر التشغيلي بالإسكندرية + مبيعات متعدد العلامات وDFSK وجيب',
    activityEn: 'Alexandria Operational HQ + Multi-Brand, DFSK & Jeep Sales',
    phone: '+2033681111 / 19850',
    rating: 4.2,
    reviews: 864,
    statusTag: '[Corroborated — S-029]',
    sourceId: 'S-029',
  },
  {
    id: 'BR-09',
    nameAr: 'مركز نيسان الطارق المتكامل 3S (محرم بك — طريق القباري)',
    nameEn: 'Nissan El Tarek 3S Facility (Moharam Bek, Alexandria)',
    govAr: 'الإسكندرية',
    govEn: 'Alexandria',
    activityAr: '3S مبيعات وصيانة وقطع غيار معتمدة (أفضل أداء مبيعات نيسان 2025)',
    activityEn: 'Authorized Nissan 3S Sales, Service & Parts (Best Sales 2025)',
    phone: '+2033634446',
    rating: 4.5,
    reviews: 210,
    statusTag: '[Verified OEM — S-015 / S-030]',
    sourceId: 'S-015 / S-030',
  },
  {
    id: 'BR-12',
    nameAr: 'معرض مول العرب (بوابة 2 — 6 أكتوبر)',
    nameEn: 'Mall of Arabia Showroom (Gate 2, 6th of October)',
    govAr: 'الجيزة',
    govEn: 'Giza',
    activityAr: 'مبيعات متعدد العلامات + DFSK + رينو + GAC (أعلى كثافة زوار)',
    activityEn: 'Multi-Brand Showroom + DFSK + Renault + GAC (Highest Footfall)',
    phone: '+20238260666 / 19850',
    rating: 4.1,
    reviews: 1651,
    duplicatePinNoteAr: 'نقطة مكررة حرجة بتقييم 3.1/5 (75 مراجعة) وصفر ردود إدارية — بؤرة اختناق التجربة',
    duplicatePinNoteEn: 'Critical duplicate pin at 3.1/5 (75 reviews) & 0% owner replies — primary CX bottleneck',
    statusTag: '[Critical Bottleneck — S-028 / S-034]',
    sourceId: 'S-028 / S-034',
  },
  {
    id: 'BR-10',
    nameAr: 'مركز خدمة جيب الطارق (المكس / القباري — الإسكندرية)',
    nameEn: 'Jeep El Tarek Authorized Service Center (Al-Max / Kabbary)',
    govAr: 'الإسكندرية',
    govEn: 'Alexandria',
    activityAr: 'صيانة وقطع غيار معتمدة من Stellantis (1 من 3 في مصر)',
    activityEn: 'Stellantis Authorized Jeep Service & Genuine Parts (1 of 3 in Egypt)',
    phone: '+201022078879',
    rating: 4.2,
    reviews: 136,
    duplicatePinNoteAr: 'نقطة ثانية مكررة بتقييم 4.1 (9 مراجعات)',
    duplicatePinNoteEn: 'Second duplicate pin at 4.1 (9 reviews)',
    statusTag: '[Verified OEM — S-014 / S-031]',
    sourceId: 'S-014 / S-031',
  },
  {
    id: 'BR-11',
    nameAr: 'معرض العجوزة ومقر القاهرة (6أ شارع محمد رشدي)',
    nameEn: 'Agouza Showroom & Cairo HQ (6A Mohamed Roushdy St.)',
    govAr: 'الجيزة',
    govEn: 'Giza',
    activityAr: 'مقر إداري + معرض مبيعات (أوبل ومتعدد العلامات)',
    activityEn: 'Corporate HQ + Opel & Multi-Brand Sales Showroom',
    phone: '+20233033888 / 19850',
    rating: 4.0,
    reviews: 157,
    statusTag: '[Corroborated — S-032]',
    sourceId: 'S-032',
  },
  {
    id: 'BR-02',
    nameAr: 'معرض سبورتنج (فولكس فاجن وMG ومتعدد العلامات)',
    nameEn: 'Sporting Showroom (VW, MG & Multi-Brand, Alexandria)',
    govAr: 'الإسكندرية',
    govEn: 'Alexandria',
    activityAr: 'مبيعات معتمدة فولكس فاجن (S-023 Ed.A) ومتعدد العلامات',
    activityEn: 'Authorized VW Showroom & Multi-Brand Retail',
    phone: '+2034202020',
    rating: 4.2,
    reviews: 159,
    statusTag: '[Corroborated — S-003]',
    sourceId: 'S-003',
  },
  {
    id: 'BR-07',
    nameAr: 'معرض AUA للسيارات المستعملة والاستبدال (مصطفى كامل)',
    nameEn: 'AUA Used Cars & Trade-In Showroom (Mostafa Kamel)',
    govAr: 'الإسكندرية',
    govEn: 'Alexandria',
    activityAr: 'شراء وبيع السيارات المستعملة والاستبدال (صفر تواجد رقمي حالياً)',
    activityEn: 'Used Vehicles & Trade-In Hub (Currently 0 digital footprint)',
    phone: '19850',
    rating: null,
    reviews: 0,
    duplicatePinNoteAr: 'فرصة غير مستغلة: غائب تماماً عن ContactCars وHatla2ee وSylndr (S-027)',
    duplicatePinNoteEn: 'Untapped asset: completely absent from ContactCars, Hatla2ee & Sylndr (S-027)',
    statusTag: '[Physical Only — S-003 / S-027]',
    sourceId: 'S-003 / S-027',
  },
  {
    id: 'BR-15',
    nameAr: 'معرض طنطا (داخل مول العروبة — الغربية)',
    nameEn: 'Tanta Orouba Mall Showroom (Delta Hub)',
    govAr: 'الغربية',
    govEn: 'Gharbia',
    activityAr: 'مبيعات متعدد العلامات ووكالة DFSK لمنطقة الدلتا',
    activityEn: 'Delta Region Multi-Brand & DFSK Agency Showroom',
    phone: '+20403564022 / 19850',
    rating: 4.0,
    reviews: 84,
    duplicatePinNoteAr: 'مدرج مرتين في جدول الموقع الرسمي (S-003)',
    duplicatePinNoteEn: 'Listed twice in official website directory table (S-003)',
    statusTag: '[Corroborated — S-025 / S-032]',
    sourceId: 'S-025 / S-032',
  },
];

export interface OpportunityRecord {
  id: string;
  rank: number;
  titleAr: string;
  titleEn: string;
  domainAr: string;
  domainEn: string;
  isPrimaryReveal?: boolean;
  passesSurpriseTest: boolean;
  confidenceLevel: 'High' | 'Medium-High' | 'Medium';
  evidenceStatusTag: 'Confirmed by evidence' | 'Strongly supported hypothesis' | 'Opportunity from market/customer gap';
  sourceIds: string[];
  scores: OpportunityCriterionScores;
  problemStatementAr: string;
  problemStatementEn: string;
  assumptionsAr: string;
  assumptionsEn: string;
  validationMethodAr: string;
  validationMethodEn: string;
  complexity: 'Low' | 'Low-Medium' | 'Medium' | 'High';
  stakeholdersAr: string;
  stakeholdersEn: string;
  risksAndMitigationAr: string;
  risksAndMitigationEn: string;
}

export const OPPORTUNITIES_15: OpportunityRecord[] = [
  {
    id: 'OPP-01',
    rank: 1,
    titleAr: 'منصة «مسار الطارق الموثّق» (TARIQ PASS) — محرك قفل الصفقة وهيكلة التنقل متعدد المسارات وجواز التسليم الموثّق',
    titleEn: 'TARIQ PASS — Smart Deal-Lock, Multi-Rail Mobility Structurer & Verified Delivery Passport',
    domainAr: 'ابتكار تجاري وتسويقي عابر للمجموعة (الحل الفائز)',
    domainEn: 'Cross-Group Commercial & Marketing Innovation (Primary Reveal)',
    isPrimaryReveal: true,
    passesSurpriseTest: true,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-001', 'S-003', 'S-007', 'S-008', 'S-018', 'S-020', 'S-021', 'S-022', 'S-024', 'S-026', 'S-034', 'S-042', 'S-045', 'S-046', 'S-047'],
    scores: {
      businessImpact: 96,
      customerImpact: 95,
      revenuePotential: 94,
      evidenceStrength: 95,
      strategicNovelty: 92,
      feasibility: 85,
      marketingRelevance: 98,
      demoImpact: 98,
    },
    problemStatementAr:
      'تمتلك مجموعة الطارق 6 أصول فريدة تحت سقف واحد (وكالة DFSK REEV + توزيع 20+ علامة + AUA للمستعمل + Leader للوساطة التأمينية #71 + Incolease + 4 مسارات تمويل/بطاقات IDB/valU/ADIB/NBD)، لكن الحملات التسويقية تتسرب عند لحظة قرار الشراء بسبب غياب السعر الرسمي المؤرخ (تعارض 16,000 ج.م على DFSK E5) وعدم قدرة المشتري على حساب صافي القسط بعد الاستبدال ووفر الوقود تحت سقف DBR 50%، فضلاً عن خوفه من تغيّر السعر وعيوب فحص التسليم PDI.',
    problemStatementEn:
      'El Tarek holds 6 unmatched group assets (DFSK REEV exclusive agency, 20+ brands, AUA Trade-In, Leader Insurance #71, Incolease, and 4 finance/card rails), yet campaign traffic leaks at the decision moment due to missing timestamped prices (16k EGP conflict on DFSK E5), inability to compute net monthly burden under CBE 50% DBR, and post-deposit fear of price hikes and PDI defects.',
    assumptionsAr:
      'توحيد السعر المؤرخ + تقييم استبدال AUA + مقارنة مسارات التمويل الـ 5 + تأمين Leader + شهادة فحص PDI من 24 نقطة في «جواز صفقة واحد» سيرفع معدل تحويل الحملات والبيع المتقاطع.',
    assumptionsEn:
      'Unifying timestamped pricing, AUA trade-in offset, 5 finance rails, Leader insurance, and 24-pt PDI into one Deal-Lock Passport increases conversion and cross-sell attach rate.',
    validationMethodAr: 'تجربة ميدانية لمدة 60 يوماً في 3 فروع (القطامية، مول العرب، أوتومول الإسكندرية) لقياس تحويل الجوازات إلى حجوزات فعلية.',
    validationMethodEn: '60-day live pilot across Katameya, Mall of Arabia, and Alexandria Automall measuring Deal Passport-to-booking conversion.',
    complexity: 'Medium',
    stakeholdersAr: 'مدير التسويق، مدير المبيعات، مكتب التمويل F&I، شركة Leader (#71)، إدارة AUA، ومسؤولو التسليم',
    stakeholdersEn: 'Marketing Manager, Sales Director, F&I Desk, Leader Insurance (#71), AUA Manager, Delivery Ops',
    risksAndMitigationAr: 'تقلب أسعار الصرف؛ يُعالج بربط تثبيت السعر بوحدة مخزنية مخصصة لنافذة صلاحية قصيرة (72 ساعة) لاستكمال المستندات.',
    risksAndMitigationEn: 'FX volatility; mitigated by binding price-lock to an allocated stock unit for a strict 72-hour document completion window.',
  },
  {
    id: 'OPP-02',
    rank: 2,
    titleAr: 'حاسبة تعويض القسط بوفر الوقود الكهربائي (DFSK REEV Fuel-to-Installment Offset Simulator)',
    titleEn: 'DFSK REEV Fuel-to-Installment Offset & 7-Seater Family TCO Simulator',
    domainAr: 'تموضع العلامة والتحويل السلوكي',
    domainEn: 'Brand Positioning & Behavioral Conversion',
    passesSurpriseTest: true,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Opportunity from market/customer gap',
    sourceIds: ['S-008', 'S-009', 'S-011', 'S-012', 'S-023', 'S-024', 'S-025', 'S-044'],
    scores: {
      businessImpact: 88,
      customerImpact: 90,
      revenuePotential: 86,
      evidenceStrength: 92,
      strategicNovelty: 90,
      feasibility: 90,
      marketingRelevance: 95,
      demoImpact: 92,
    },
    problemStatementAr:
      'المشتري العائلي المصري ينظر لسعر DFSK E5 (1.294 مليون ج.م) أو E5 Plus (1.494 مليون ج.م) كعبء قسط شهري مرتفع، دون أن يدرك أن المدى الكهربائي اليومي (87–129 كم) يوفر شهرياً آلاف الجنيهات من البنزين تعوّض جزءاً جوهرياً من القسط.',
    problemStatementEn:
      'Egyptian family buyers evaluate DFSK E5 (1.294M EGP) and E5 Plus (1.494M EGP) on sticker price alone without seeing how 87–129 km of daily EV range offsets their monthly installment in petrol savings.',
    assumptionsAr: 'إظهار «صافي العبء الشهري بعد وفر البنزين» في إعلانات وحاسبة DFSK يرفع معدل طلب تجربة القيادة والحجز.',
    assumptionsEn: 'Displaying Net Effective Monthly Burden after petrol offset lifts test-drive and booking conversion.',
    validationMethodAr: 'اختبار A/B لحملات DFSK الإعلانية (إعلان السعر التقليدي مقابل إعلان القسط الصافي بعد وفر REEV).',
    validationMethodEn: 'A/B campaign test comparing standard feature ads vs REEV fuel-offset installment calculator ads.',
    complexity: 'Low',
    stakeholdersAr: 'مدير التسويق، مدير عام وكالة DFSK (أ. أمجد الفقي)، فريق الأداء الرقمي',
    stakeholdersEn: 'Marketing Manager, DFSK Brand GM (Amgad El-Feky), Digital Performance Team',
    risksAndMitigationAr: 'اختلاف استهلاك كل عميل؛ يُعالج بإظهار معادلة شفافة قابلة للتعديل حسب الكيلومترات اليومية.',
    risksAndMitigationEn: 'Individual mileage variance; mitigated by user-adjustable daily kilometer sliders and transparent tariff notes.',
  },
  {
    id: 'OPP-04',
    rank: 3,
    titleAr: 'الدمج التلقائي لوساطة التأمين (Leader #71) وبطاقات IDB/Mastercard في كل عرض سعر',
    titleEn: 'Leader Insurance (#71) & IDB Co-Branded Mastercard Embedded F&I Checkout',
    domainAr: 'تعظيم إيرادات المجموعة والخدمات المالية',
    domainEn: 'Cross-Group Revenue & FinTech Monetization',
    passesSurpriseTest: true,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-002', 'S-007', 'S-018', 'S-020', 'S-022'],
    scores: {
      businessImpact: 88,
      customerImpact: 80,
      revenuePotential: 92,
      evidenceStrength: 90,
      strategicNovelty: 84,
      feasibility: 80,
      marketingRelevance: 85,
      demoImpact: 85,
    },
    problemStatementAr:
      'تملك المجموعة شركة Leader للوساطة التأمينية (قيد الرقابة المالية رقم 71، 45 موظفاً، ~125 مليون ج.م أقساط) ووقعت في 5 نوفمبر 2026 شراكة بطاقات ائتمان مشتركة مع بنك التنمية الصناعية IDB وماستركارد، لكن لا يوجد أي مسار رقمي يدمجهما تلقائياً عند تسعير السيارة أو حجز الصيانة.',
    problemStatementEn:
      'The group owns FRA-licensed Leader Insurance Brokerage (#71) and launched IDB/Mastercard co-branded cards on Nov 5, 2026, yet neither is embedded in vehicle quoting or service checkout.',
    assumptionsAr: 'الدمج التلقائي لعرض تأمين Leader ومزايا بطاقة IDB داخل حاسبة الصفقة سيرفع العائد الإجمالي للمجموعة من كل عميل.',
    assumptionsEn: 'Default-bundling Leader Insurance and IDB card perks into every quote increases group revenue per vehicle.',
    validationMethodAr: 'قياس نسبة إرفاق وثائق Leader وإحالات بطاقات IDB لكل 100 جواز صفقة صادر.',
    validationMethodEn: 'Track Leader Insurance attach rate and IDB card referral activations per 100 issued Deal Passports.',
    complexity: 'Medium',
    stakeholdersAr: 'شركة Leader للتأمين (#71)، قطاع تطوير الأعمال (أ. طارق هيمن)، بنك IDB، فريق المبيعات',
    stakeholdersEn: 'Leader Insurance (#71), Business Development (Tarek Heimen), IDB Partner Team, Sales',
    risksAndMitigationAr: 'الحدود التنظيمية للرقابة المالية؛ يتم إصدار الوثائق والائتمان حصرياً عبر الكيانات المرخصة (Leader #71 وبنك IDB).',
    risksAndMitigationEn: 'Regulatory perimeter; underwriting remains strictly inside licensed entities (Leader #71 and IDB Bank).',
  },
  {
    id: 'OPP-03',
    rank: 4,
    titleAr: 'جسر الاستبدال الفوري (AUA Trade-In Bridge) والنشر الآلي للمستعمل على منصات السيارات',
    titleEn: 'AUA Instant Trade-In Equity Bridge & Multi-Portal Used-Car Syndication',
    domainAr: 'السيارات المستعملة والسيولة التمويلية',
    domainEn: 'Used Cars, Trade-In & Down-Payment Liquidity',
    passesSurpriseTest: true,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-003', 'S-027', 'S-038', 'S-052'],
    scores: {
      businessImpact: 86,
      customerImpact: 85,
      revenuePotential: 88,
      evidenceStrength: 88,
      strategicNovelty: 82,
      feasibility: 85,
      marketingRelevance: 88,
      demoImpact: 86,
    },
    problemStatementAr:
      'غياب تام لمتجر رقمي لذراع المستعمل AUA (فرع مصطفى كامل) على ContactCars وHatla2ee وSylndr (S-027)، رغم أن تقييم السيارة القديمة هو المفتاح الوحيد لمساعدة المشتري على تغطية مقدم الـ 50% وتجنب تجاوز حد عبء الدين (DBR 50%).',
    problemStatementEn:
      'Complete digital absence of AUA Used Cars on ContactCars, Hatla2ee, and Sylndr (S-027), even though trade-in equity is the #1 unlock for buyers needing a 50% down payment to stay under the CBE 50% DBR cap.',
    assumptionsAr: 'تحويل السيارة المستعملة إلى «رصيد مقدم فوري» داخل حاسبة الجديد يفتح شريحة المشترين العاجزين عن الدفع النقدي للمقدم.',
    assumptionsEn: 'Converting trade-in value into instant down-payment equity unlocks buyers constrained by cash down payments.',
    validationMethodAr: 'قياس عدد طلبات الاستبدال الشهرية ومعدل دوران مخزون AUA بعد الربط الرقمي.',
    validationMethodEn: 'Measure monthly trade-in leads and AUA inventory turn days after digital valuation launch.',
    complexity: 'Low-Medium',
    stakeholdersAr: 'إدارة معرض AUA بمصطفى كامل، فريق التقييم الفني، إدارة التسويق',
    stakeholdersEn: 'AUA Showroom Management (Mostafa Kamel), Technical Appraisers, Marketing',
    risksAndMitigationAr: 'فجوة التقييم المبدئي عن الفحص الفعلي؛ يُعالج بنطاق سعري مشروط بفحص 30 دقيقة في المعرض.',
    risksAndMitigationEn: 'Spread between online range and physical inspection; mitigated by displaying a conditional valuation band.',
  },
  {
    id: 'OPP-05',
    rank: 5,
    titleAr: 'بوابة فحص ما قبل التسليم الرقمية (24-Point Digital PDI) وتتبع الجمارك والتراخيص',
    titleEn: 'Digital 24-Point PDI Certificate & Customs/Licensing Live Milestone Tracker',
    domainAr: 'ثقة ما بعد العربون والعمليات والامتثال',
    domainEn: 'Post-Deposit Trust, Operations & CPA Law 181/2018',
    passesSurpriseTest: true,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-034', 'S-035', 'S-045'],
    scores: {
      businessImpact: 85,
      customerImpact: 92,
      revenuePotential: 75,
      evidenceStrength: 90,
      strategicNovelty: 80,
      feasibility: 85,
      marketingRelevance: 80,
      demoImpact: 88,
    },
    problemStatementAr:
      'رصد شكاوى متكررة في 2025–2026 (S-034) حول تسليم سيارات جديدة بملاحظات PDI (تكييف، بطارية، تربيط) وتأخر أوراق الإفراج الجمركي والترخيص، مما يؤدي لتصعيد علني ومخاطر غرامات قانون حماية المستهلك 181/2018 (حتى 2 مليون ج.م، S-045).',
    problemStatementEn:
      'Recurring 2025–2026 VoC complaints (S-034) regarding PDI defects upon delivery and delayed customs/licensing paperwork expose the brand to public escalation and CPA Law 181/2018 fines (S-045).',
    assumptionsAr: 'إلزامية شهادة PDI الرقمية (24 نقطة بتوقيع العميل) وشريط تتبع الأوراق سيخفضان شكاوى التسليم ويعززان التسويق بالتوصية.',
    assumptionsEn: 'Mandatory 24-point digital PDI sign-off and live paperwork tracking reduce post-delivery disputes and boost NPS.',
    validationMethodAr: 'مقارنة معدل شكاوى أول 30 يوماً بعد الاستلام قبل وبعد تفعيل شهادة الـ PDI الرقمية.',
    validationMethodEn: 'Compare 30-day post-handover complaint rates before and after digital PDI enforcement.',
    complexity: 'Low-Medium',
    stakeholdersAr: 'إدارة التسليم، إدارة التراخيص والجمارك، مراكز الخدمة، خدمة العملاء',
    stakeholdersEn: 'Delivery Ops, Customs & Licensing Dept, Service Centers, Customer Care',
    risksAndMitigationAr: 'تجاوز الفحص شكلياً في أوقات الذروة؛ يُعالج باشتراط تصوير رقم الشاسيه وقراءة البطارية وتوقيع العميل بـ QR.',
    risksAndMitigationEn: 'Rubber-stamping during rush hours; prevented by requiring VIN photo and customer QR signature.',
  },
  {
    id: 'OPP-06',
    rank: 6,
    titleAr: 'محرك توجيه حملات الكاش باك حسب تقادم المخزون (VIN-Allocated Cashback Ledger)',
    titleEn: 'Cashback Campaign Inventory-Aging Targeting & Transparent Offer Ledger',
    domainAr: 'التسعير، العروض الترويجية، وحماية الهامش',
    domainEn: 'Pricing, Promotions & Margin Protection',
    passesSurpriseTest: true,
    confidenceLevel: 'Medium-High',
    evidenceStatusTag: 'Strongly supported hypothesis',
    sourceIds: ['S-010', 'S-021', 'S-026', 'S-030'],
    scores: {
      businessImpact: 86,
      customerImpact: 82,
      revenuePotential: 88,
      evidenceStrength: 85,
      strategicNovelty: 82,
      feasibility: 78,
      marketingRelevance: 90,
      demoImpact: 80,
    },
    problemStatementAr:
      'تطلق الشركة حملات كاش باك ضخمة في الصحافة (من 20,000 إلى 1,135,000 ج.م على 26 طرازاً في سبتمبر 2026، S-026)، بينما تظل صفحة العروض على dfskegypt.com/offers فارغة تماماً (S-010) ولا يعرف العميل شروط الاستحقاق أو الوحدات المتبقية.',
    problemStatementEn:
      'Major press cashback campaigns (20k to 1.135M EGP across 26 models in Sept 2026, S-026) are completely absent from dfskegypt.com/offers (S-010) and main web surfaces.',
    assumptionsAr: 'تحويل الكاش باك من قوائم صحفية عامة إلى قسائم رقمية مربوطة بوحدات مخزنية محددة يحمي الهامش ويقيس عائد الحملة.',
    assumptionsEn: 'Converting press cashback lists into stock-allocated digital vouchers protects margin and tracks campaign ROI.',
    validationMethodAr: 'قياس معدل استرداد قسائم الكاش باك الرقمية وسرعة تصريف الطرازات المستهدفة.',
    validationMethodEn: 'Track digital cashback voucher redemption and aging stock clearance velocity.',
    complexity: 'Medium',
    stakeholdersAr: 'مدير التسويق، الإدارة التجارية، مراقبة المخزون',
    stakeholdersEn: 'Marketing Manager, Commercial Director, Inventory Control',
    risksAndMitigationAr: 'نفاد الوحدات المشمولة بالعرض قبل تحديث الموقع؛ يُعالج بعداد وحدات مخصصة لكل عرض.',
    risksAndMitigationEn: 'Promo stock depletion before page update; solved via capped unit allocation counters.',
  },
  {
    id: 'OPP-07',
    rank: 7,
    titleAr: 'حوكمة خرائط جوجل، معالجة اختناق مول العرب (3.1★)، ونظام الرد خلال 24 ساعة',
    titleEn: 'Google Business Profile Consolidation, Mall of Arabia De-Congestion & 24h VoC SLA',
    domainAr: 'السمعة الرقمية وتجربة الفروع',
    domainEn: 'Reputation, Local SEO & Branch CX',
    passesSurpriseTest: false,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-003', 'S-028', 'S-029', 'S-030', 'S-031', 'S-032', 'S-033', 'S-034', 'S-036'],
    scores: {
      businessImpact: 80,
      customerImpact: 85,
      revenuePotential: 72,
      evidenceStrength: 96,
      strategicNovelty: 70,
      feasibility: 95,
      marketingRelevance: 92,
      demoImpact: 78,
    },
    problemStatementAr:
      'وجود 4 مواقع مكررة على خرائط جوجل (أخطرها نقطة ثانية لمول العرب بتقييم 3.1/5 مقابل 4.1/5 للنقطة الأولى)، صفر ردود إدارية مرصودة على 3,697 مراجعة (S-028)، ووجود معارض تنتحل اسم «طارق أوتوموتيف» في مدينة نصر (S-036).',
    problemStatementEn:
      '4 duplicate Google Maps locations (including a 3.1★ duplicate pin at Mall of Arabia), 0% observed owner replies across 3,697 reviews (S-028), and unaffiliated lookalike entities in Nasr City (S-036).',
    assumptionsAr: 'دمج النقاط المكررة والرد الرسمي خلال 24 ساعة سيرفع التقييم المرجح ويمنع تسرب العملاء للكيانات المنتحلة.',
    assumptionsEn: 'Merging duplicate pins and enforcing <24h owner responses lifts weighted ratings and prevents impersonator leakage.',
    validationMethodAr: 'مراجعة إغلاق النقاط المكررة ونسبة الرد على التقييمات خلال 30 يوماً.',
    validationMethodEn: '30-day audit of duplicate pin closure and review response SLA (>95%).',
    complexity: 'Low',
    stakeholdersAr: 'مدير التسويق، خدمة العملاء، الإدارة القانونية',
    stakeholdersEn: 'Marketing Manager, Customer Care, Legal',
    risksAndMitigationAr: 'تأخر مراجعة Google لدعم الدمج؛ يبدأ بتوثيق الملكية عبر Google Business Profile الرسمي.',
    risksAndMitigationEn: 'Google support merge latency; mitigated by centralized domain verification.',
  },
  {
    id: 'OPP-09',
    rank: 8,
    titleAr: 'بوابة أساطيل الشركات والتأجير التمويلي عبر Incolease وتأمين Leader (#71)',
    titleEn: 'B2B Corporate Mobility & Incolease Fleet Leasing Portal',
    domainAr: 'مبيعات الشركات B2B والتأجير التمويلي',
    domainEn: 'B2B Fleet Revenue & Group Financial Leasing',
    passesSurpriseTest: true,
    confidenceLevel: 'Medium',
    evidenceStatusTag: 'Opportunity from market/customer gap',
    sourceIds: ['S-002', 'S-004', 'S-018'],
    scores: {
      businessImpact: 82,
      customerImpact: 75,
      revenuePotential: 88,
      evidenceStrength: 80,
      strategicNovelty: 85,
      feasibility: 72,
      marketingRelevance: 78,
      demoImpact: 75,
    },
    problemStatementAr:
      'يفصل نموذج «تواصل معنا» على الموقع الرسمي بين الأفراد والشركات (Corporate، S-004)، لكنه لا يقدم للشركات أي حاسبة تأجير تمويلي عبر ذراع المجموعة Incolease أو تأمين أساطيل عبر Leader (#71).',
    problemStatementEn:
      'The official Contact Us page splits Customer vs Corporate (S-004) but offers zero corporate fleet calculator tying into group subsidiary Incolease or Leader fleet insurance (#71).',
    assumptionsAr: 'تقديم عروض تأجير تمويلي جاهزة للشركات (بخصم ضريبي كامل) يفتح صفقات أساطيل عالية القيمة لـ DFSK ونيسان.',
    assumptionsEn: 'Pre-packaged tax-deductible corporate lease bundles unlock multi-unit B2B fleet sales.',
    validationMethodAr: 'عدد عروض أسعار الأساطيل B2B المصدرة عبر مسار Incolease خلال 60 يوماً.',
    validationMethodEn: 'Number of B2B fleet lease proposals issued during the 60-day pilot.',
    complexity: 'Medium',
    stakeholdersAr: 'مبيعات الشركات B2B، شركة Incolease، شركة Leader للتأمين، التسويق',
    stakeholdersEn: 'B2B Sales, Incolease Liaison, Leader Insurance (#71), Marketing',
    risksAndMitigationAr: 'طول دورة الائتمان للشركات؛ يُعالج بنموذج تأهيل مالي مبدئي بالسجل التجاري.',
    risksAndMitigationEn: 'Longer B2B credit underwriting; handled via pre-qualification checklist.',
  },
  {
    id: 'OPP-12',
    rank: 9,
    titleAr: 'مساعد واتساب المربوط بقاعدة الأسعار الموثقة (Grounded WhatsApp Deal Concierge)',
    titleEn: 'Egyptian-Arabic & Arabizi Grounded WhatsApp Deal Concierge',
    domainAr: 'التسويق الحواري وتخفيف ضغط 19850',
    domainEn: 'Conversational Marketing & 19850 De-Congestion',
    passesSurpriseTest: false,
    confidenceLevel: 'Medium-High',
    evidenceStatusTag: 'Strongly supported hypothesis',
    sourceIds: ['S-004', 'S-028', 'S-034', 'S-037'],
    scores: {
      businessImpact: 82,
      customerImpact: 84,
      revenuePotential: 78,
      evidenceStrength: 82,
      strategicNovelty: 72,
      feasibility: 78,
      marketingRelevance: 85,
      demoImpact: 82,
    },
    problemStatementAr:
      'الاعتماد الكامل على الخط الساخن 19850 وغياب قناة واتساب رسمية موثقة على الموقع مع توظيف مستمر لـ 10 وظائف مبيعات وتيليسيلز (S-037) لملاحقة الاستفسارات المتكررة.',
    problemStatementEn:
      'Heavy reliance on hotline 19850 with no official WhatsApp channel on the contact page and continuous hiring for 10+ sales/telesales roles (S-037).',
    assumptionsAr: 'مساعد واتساب مقيد صارمياً بقاعدة الأسعار الموحدة ويرسل رابط TARIQ PASS سيقلل زمن الاستجابة إلى أقل من 30 ثانية.',
    assumptionsEn: 'A deterministic WhatsApp concierge sending TARIQ PASS Deal-Lock links cuts First Response Time to <30s.',
    validationMethodAr: 'قياس زمن الرد الأول ونسبة المحادثات المحولة إلى جوازات صفقة.',
    validationMethodEn: 'Measure First Response Time and WhatsApp-to-Deal-Passport conversion.',
    complexity: 'Medium',
    stakeholdersAr: 'مركز الاتصال 19850، إدارة التسويق، تقنية المعلومات',
    stakeholdersEn: 'Contact Center (19850), Marketing, IT',
    risksAndMitigationAr: 'مخاطر هلوسة الأسعار؛ يُمنع التوليد الحر للأرقام ويُربط حصرياً بجدول الأسعار المعتمد.',
    risksAndMitigationEn: 'Price hallucination risk; strictly prevented via deterministic DB lookup only.',
  },
  {
    id: 'OPP-08',
    rank: 10,
    titleAr: 'درع الامتثال لقانون حماية البيانات الشخصية 151/2020 وقانون حماية المستهلك 181/2018',
    titleEn: 'PDPL Law 151/2020 & CPA Law 181/2018 Public Surface Compliance Shield',
    domainAr: 'الحوكمة القانونية وحماية البيانات',
    domainEn: 'Regulatory Compliance & Risk Governance',
    passesSurpriseTest: false,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-005', 'S-012', 'S-013', 'S-045', 'S-046', 'S-047'],
    scores: {
      businessImpact: 85,
      customerImpact: 78,
      revenuePotential: 65,
      evidenceStrength: 96,
      strategicNovelty: 68,
      feasibility: 92,
      marketingRelevance: 85,
      demoImpact: 72,
    },
    problemStatementAr:
      'صفحة الشروط `/terms` تعرض نصوصاً مؤقتة مكررة (`Intro Intro / Risk Risk`، S-005)، وغياب سياسة خصوصية على الموقع الأم رغم صدور اللائحة التنفيذية لقانون 151/2020 (قرار 816 لسنة 2025، غرامات حتى 5 ملايين ج.م، S-046).',
    problemStatementEn:
      'The `/terms` page shows placeholder text (`Intro Intro / Risk Risk`, S-005) and the main site lacks a privacy policy despite PDPL Executive Regulations (Decision 816/2025, fines up to 5M EGP, S-046).',
    assumptionsAr: 'إغلاق الثغرات القانونية على السطح العام وتوثيق الموافقة الصريحة يحميان الشركة من الغرامات التنظيمية.',
    assumptionsEn: 'Fixing public legal pages and logging explicit PDPL consent eliminates immediate regulatory exposure.',
    validationMethodAr: 'فحص قانوني وتقني لصفحات المواقع الثلاثة ونماذج جمع البيانات.',
    validationMethodEn: 'Legal and technical compliance audit across all 3 company domains.',
    complexity: 'Low',
    stakeholdersAr: 'الإدارة القانونية، مسؤول حماية البيانات DPO، التسويق، IT',
    stakeholdersEn: 'Legal Counsel, DPO, Marketing, IT',
    risksAndMitigationAr: 'استضافة البيانات خارج مصر؛ يُراعى الاستضافة المتوافقة أو تصريح النقل عبر الحدود.',
    risksAndMitigationEn: 'Cross-border hosting restrictions; mitigated by PDPL-compliant hosting architecture.',
  },
  {
    id: 'OPP-11',
    rank: 11,
    titleAr: 'منصة تسعير الصيانة الدورية الشفافة والاحتفاظ بعملاء ضمان الـ 7 سنوات (DFSK & Nissan 3S)',
    titleEn: 'DFSK 7-Year Warranty Retention & Transparent Periodic Maintenance Menu Hub',
    domainAr: 'خدمات ما بعد البيع والولاء',
    domainEn: 'Aftersales Retention & Service Transparency',
    passesSurpriseTest: false,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-008', 'S-009', 'S-010', 'S-015', 'S-030', 'S-031'],
    scores: {
      businessImpact: 78,
      customerImpact: 84,
      revenuePotential: 80,
      evidenceStrength: 88,
      strategicNovelty: 74,
      feasibility: 82,
      marketingRelevance: 78,
      demoImpact: 76,
    },
    problemStatementAr:
      'جداول الصيانة الدورية PDF على موقع `dfskegypt.com/service-parts` موسومة بعبارة `Not Available` (S-010)، مما يخلق قلقاً لدى المشتري حول تكلفة صيانة الـ 7 سنوات/150,000 كم.',
    problemStatementEn:
      'Periodic maintenance PDF schedules on `dfskegypt.com/service-parts` are marked `Not Available` (S-010), creating buyer hesitation around 7-year warranty maintenance costs.',
    assumptionsAr: 'نشر أسعار الصيانة الدورية بشفافية وربطها بتقسيط بطاقة IDB يرفع ثقة الشراء والاحتفاظ بالعميل في مراكز القطامية ومحرم بك والمكس.',
    assumptionsEn: 'Publishing transparent maintenance menus linked to IDB card installments boosts buyer confidence and workshop retention.',
    validationMethodAr: 'قياس الحجوزات الرقمية للصيانة الدورية ومعدل الاحتفاظ بعملاء الضمان.',
    validationMethodEn: 'Track online periodic maintenance bookings and warranty retention rate.',
    complexity: 'Low-Medium',
    stakeholdersAr: 'مدير ما بعد البيع، مدير خدمة DFSK ونيسان وجيب، التسويق',
    stakeholdersEn: 'Aftersales Director, DFSK/Nissan/Jeep Service Heads, Marketing',
    risksAndMitigationAr: 'تغير أسعار قطع الغيار؛ يُعالج بنشر قوائم مؤرخة قابلة للتحديث المركزي.',
    risksAndMitigationEn: 'Spare parts price inflation; handled via timestamped dynamic menus.',
  },
  {
    id: 'OPP-10',
    rank: 12,
    titleAr: 'بوابة حوكمة الموزعين الفرعيين لوكالة DFSK (مثل سلطان أوتو) وضبط الأوفر برايس',
    titleEn: 'DFSK Sub-Dealer Network Portal & Price-Parity Governance (Sultan Auto Network)',
    domainAr: 'إدارة شبكة الموزعين للوكالة الحصرية',
    domainEn: 'OEM Agency Sub-Dealer Channel Governance',
    passesSurpriseTest: true,
    confidenceLevel: 'Medium-High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-008', 'S-011', 'S-013', 'S-024'],
    scores: {
      businessImpact: 80,
      customerImpact: 76,
      revenuePotential: 82,
      evidenceStrength: 82,
      strategicNovelty: 84,
      feasibility: 70,
      marketingRelevance: 75,
      demoImpact: 72,
    },
    problemStatementAr:
      'بصفتها الوكيل الحصري لـ DFSK، بدأت الطارق بتعيين موزعين معتمدين (مثل سلطان أوتو في سبتمبر 2026، S-013)، لكن غياب بوابة حوكمة أسعار للموزعين ساهم في ظهور إعلانات أوفر برايس تصل إلى 1.4–1.6 مليون ج.م على ContactCars (S-024) مما يضر بسمعة الوكيل.',
    problemStatementEn:
      'As exclusive DFSK agent appointing sub-dealers (e.g., Sultan Auto in Sept 2026, S-013), lack of price-parity portal governance allows third-party listings up to 1.4M–1.6M EGP on ContactCars (S-024).',
    assumptionsAr: 'ربط حصة الموزع الفرعي وتفعيل الضمان بالالتزام بالسعر الرسمي المعلن يحمي مكانة علامة DFSK في مصر.',
    assumptionsEn: 'Linking sub-dealer stock allocation and warranty activation to official price parity protects DFSK brand equity.',
    validationMethodAr: 'تدقيق أسعار الموزعين المعتمدين وتطابق فواتير البيع مع السعر الرسمي.',
    validationMethodEn: 'Monthly audit of authorized sub-dealer listings and invoice parity.',
    complexity: 'Medium',
    stakeholdersAr: 'مدير عام وكالة DFSK، إدارة مبيعات الموزعين، الشؤون القانونية',
    stakeholdersEn: 'DFSK Agency GM, Channel Sales Director, Legal',
    risksAndMitigationAr: 'مقاومة بعض التجار؛ يُعالج بحوافز كميات للموزعين الملتزمين بالسعر الرسمي.',
    risksAndMitigationEn: 'Dealer pushback; mitigated via volume rebates tied to price compliance.',
  },
  {
    id: 'OPP-13',
    rank: 13,
    titleAr: 'نقل ملكية تطبيق الهاتف لحساب الشركة الرسمي وإطلاق نسخة iOS موحدة',
    titleEn: 'Corporate Mobile App Ownership Transfer & iOS Launch',
    domainAr: 'حوكمة الأصول الرقمية وتطبيقات الهاتف',
    domainEn: 'Mobile Ecosystem & Brand Asset Security',
    passesSurpriseTest: false,
    confidenceLevel: 'High',
    evidenceStatusTag: 'Confirmed by evidence',
    sourceIds: ['S-019', 'S-049'],
    scores: {
      businessImpact: 74,
      customerImpact: 78,
      revenuePotential: 70,
      evidenceStrength: 92,
      strategicNovelty: 65,
      feasibility: 80,
      marketingRelevance: 76,
      demoImpact: 70,
    },
    problemStatementAr:
      'تطبيق Android الرسمي (`com.eltarek.eltarek_mobile` المحدث في 31 أكتوبر 2026) منشور تحت حساب مطور فردي خارجي (`productpulse.dev`) بلا نسخة iOS، بينما يملك المنافس أبو غالي تطبيقاً مؤسسياً على المنصتين بتقييم 4.8★ (S-019 / S-049).',
    problemStatementEn:
      'The official Android app (`com.eltarek.eltarek_mobile`, updated Oct 31, 2026) is published under an individual developer account (`productpulse.dev`) with no iOS version (S-019 / S-049).',
    assumptionsAr: 'نقل التطبيق لحساب مؤسسي وإطلاق iOS يرفعان الثقة ويحكمان ملكية بيانات العملاء.',
    assumptionsEn: 'Transferring store ownership and launching iOS secures customer data and serves premium iPhone buyers.',
    validationMethodAr: 'توثيق نقل الحساب على Google Play وإطلاق نسخة Apple App Store.',
    validationMethodEn: 'Verified corporate publisher badge on Google Play and Apple App Store.',
    complexity: 'Medium',
    stakeholdersAr: 'تقنية المعلومات، الإدارة القانونية، التسويق',
    stakeholdersEn: 'IT Lead, Legal, Marketing Manager',
    risksAndMitigationAr: 'شروط التعاقد مع المطور الخارجي؛ تُحسم بمراجعة عقد الملكية الفكرية.',
    risksAndMitigationEn: 'Vendor IP contract clauses; resolved via formal code and store transfer agreement.',
  },
  {
    id: 'OPP-14',
    rank: 14,
    titleAr: 'مساعد تأهيل مندوبي المبيعات الجدد وبطاقات المقارنة الفورية (Sales Battlecard Copilot)',
    titleEn: 'Sales Rep Onboarding & Multi-Brand Spec/Finance Battlecard Copilot',
    domainAr: 'تمكين المبيعات والعمليات الداخلية',
    domainEn: 'Sales Enablement & Internal Operations',
    passesSurpriseTest: false,
    confidenceLevel: 'Medium',
    evidenceStatusTag: 'Strongly supported hypothesis',
    sourceIds: ['S-006', 'S-009', 'S-034', 'S-037'],
    scores: {
      businessImpact: 75,
      customerImpact: 72,
      revenuePotential: 74,
      evidenceStrength: 84,
      strategicNovelty: 70,
      feasibility: 78,
      marketingRelevance: 72,
      demoImpact: 68,
    },
    problemStatementAr:
      'تُظهر إعلانات التوظيف (سبتمبر–ديسمبر 2026، S-037) تعيين 10+ مندوبي مبيعات وتيليسيلز بخبرات تبدأ من 0–1 سنة، ما يصعّب عليهم إتقان 20+ علامة وتقنية REEV و5 مسارات تمويل دون أداة مساعدة.',
    problemStatementEn:
      'Active job postings (Sept–Dec 2026, S-037) show 10+ junior sales/telesales hires (0–1 yr experience) expected to master 20+ brands, REEV tech, and 5 financing schemes.',
    assumptionsAr: 'تزويد المندوبين ببطاقات مقارنة موثقة داخل TARIQ PASS يمنع الأخطاء الشفهية في المعارض.',
    assumptionsEn: 'Equipping reps with verified battlecards inside TARIQ PASS reduces verbal misquoting.',
    validationMethodAr: 'قياس زمن تدريب المندوب الجديد ودقة إجابات المتسوق السري.',
    validationMethodEn: 'Measure new-hire ramp time and mystery-shopper quote accuracy.',
    complexity: 'Low-Medium',
    stakeholdersAr: 'الموارد البشرية، تدريب المبيعات، مديرو العلامات',
    stakeholdersEn: 'HR, Sales Training, Brand Managers',
    risksAndMitigationAr: 'ضعف استخدام الأداة؛ تُدمج كواجهة المندوب الأساسية لإصدار جواز الصفقة.',
    risksAndMitigationEn: 'Low adoption; solved by making it the mandatory tool to issue customer Deal Passports.',
  },
  {
    id: 'OPP-15',
    rank: 15,
    titleAr: 'التكامل ثنائي الاتجاه مع نظام الـ DMS الداخلي ومستودع بيانات القيادة التنفيذية (BI Warehouse)',
    titleEn: 'Centralized Bi-Directional DMS Inventory & Executive BI Data Warehouse',
    domainAr: 'البنية التحتية لتقنية المعلومات',
    domainEn: 'Enterprise IT & Data Architecture',
    passesSurpriseTest: false,
    confidenceLevel: 'Medium',
    evidenceStatusTag: 'Strongly supported hypothesis',
    sourceIds: ['S-003', 'S-006', 'S-010', 'S-037'],
    scores: {
      businessImpact: 84,
      customerImpact: 70,
      revenuePotential: 76,
      evidenceStrength: 72,
      strategicNovelty: 68,
      feasibility: 55,
      marketingRelevance: 65,
      demoImpact: 70,
    },
    problemStatementAr:
      'تذكر الوظائف وجود نظام DMS داخلي (S-006) ومهام تقارير KPI تنفيذية (S-010)، لكن نوع الـ DMS وجاهزية واجهات الـ API غير معلنة علنياً (GAP-01). البدء بمشروع تكامل ERP/DMS ضخم قبل إثبات العائد التسويقي ينطوي على مخاطر تأخير عالية.',
    problemStatementEn:
      'Job posts mention an internal DMS (S-006) and executive KPI reporting (S-010), but the DMS vendor and API readiness are unverified (GAP-01). Launching a heavy IT integration before proving commercial lift risks stalling.',
    assumptionsAr: 'يُرحّل التكامل العميق مع الـ DMS للمرحلة الثانية بعد نجاح تجربة TARIQ PASS خلال أول 60 يوماً.',
    assumptionsEn: 'Deep bi-directional DMS integration should follow as Stage 4 after the 60-day TARIQ PASS pilot proves ROI.',
    validationMethodAr: 'تدقيق فني داخلي لبنية الـ DMS وقواعد البيانات (GAP-01).',
    validationMethodEn: 'Internal IT architecture audit of existing DMS vendor and APIs (GAP-01).',
    complexity: 'High',
    stakeholdersAr: 'رئيس تقنية المعلومات (IT Lead)، المدير المالي، مديرو الفروع',
    stakeholdersEn: 'IT Team Lead, CFO, Branch Operations',
    risksAndMitigationAr: 'عدم توفر APIs في الـ DMS القديم؛ لذلك يعمل TARIQ PASS في أول 60 يوماً بجدول مخزون وأسعار يومي محكوم (CSV/Webhook).',
    risksAndMitigationEn: 'Legacy DMS API limitations; mitigated by running TARIQ PASS on a governed daily CSV/Webhook feed during the 60-day pilot.',
  },
];

export interface FileAuditRecord {
  id: string;
  fileName: string;
  editionGroup: string;
  status: 'Read & Analyzed (100%)' | 'Disclosure: Unpacked in Folder';
  keyContentsAr: string;
  keyContentsEn: string;
}

export const FILE_AUDIT_28: FileAuditRecord[] = [
  {
    id: 'FA-01',
    fileName: 'El_Tarek_Knowledge_Pack.json (50 KB) + El_Tarek_Knowledge_Pack (1).json & (2).json (90 KB)',
    editionGroup: 'JSON Knowledge Packs (3 Uploaded Files)',
    status: 'Read & Analyzed (100%)',
    keyContentsAr:
      'حزم المعرفة المهيكلة بصيغة JSON: تشمل الإصدار الأول (26 مصدراً S-001..S-026 والفرص O-01..O-10 والفرضيات H-01..H-05) والإصدار الموسع L1 (52 مصدراً S-001..S-052، 15 فرعاً BR-01..BR-15، 12 فرصة OPP-01..OPP-12، المخاطر RSK-01..RSK-04، الفجوات GAP-01..GAP-08، والكيانات المستبعدة).',
    keyContentsEn:
      'Structured JSON Knowledge Packs: v1.0 (26 sources S-001..S-026, O-01..O-10, H-01..H-05) and L1 Full Edition (52 sources S-001..S-052, 15 branches BR-01..BR-15, OPP-01..OPP-12, RSK-01..RSK-04, GAP-01..GAP-08, and rejected lookalike entities).',
  },
  {
    id: 'FA-02',
    fileName: 'El_Tarek_Evidence_Ledger (1).csv (72 Sources) + 5 Additional Evidence & Verification CSVs',
    editionGroup: 'Evidence Ledgers & Verification Table (6 CSV Files)',
    status: 'Read & Analyzed (100%)',
    keyContentsAr:
      'سجلات الأدلة الكاملة: نسخة 72 مصدراً (S-001..S-072)، نسخة 68 مصدراً، نسختان من 52 مصدراً، نسخة 47 مصدراً، نسخة 26 مصدراً، وجدول التحقق والتدقيق العكسي (El_Tarek_Verification_Table.csv — 68 بنداً).',
    keyContentsEn:
      'Complete Evidence Ledgers: 72-source master ledger (S-001..S-072), 68-source ledger, two 52-source ledgers, 47-source ledger, 26-source ledger, plus the 68-row El_Tarek_Verification_Table.csv.',
  },
  {
    id: 'FA-03',
    fileName: 'El_Tarek_Automotive_Comprehensive_Research (.docx & .pdf — 12 Edition Files)',
    editionGroup: 'Comprehensive Arabic Research Reports (4 Editions across 12 DOCX/PDF Files)',
    status: 'Read & Analyzed (100%)',
    keyContentsAr:
      'التقارير الاستقصائية الشاملة بجميع طبعاتها (طبعة 72 مصدراً، طبعة 52 مصدراً L1، طبعة 47 مصدراً، والطبعة الموحدة 26 مصدراً) شاملة الملاحق A–I، الجداول المالية، تحليل المنافسين السبعة، وتشريعات حماية المستهلك 181/2018 والبيانات الشخصية 151/2020.',
    keyContentsEn:
      'All 4 Arabic Comprehensive Research Report editions (72-source, 52-source L1, 47-source, and 26-source Unified Edition) including Appendices A–I, competitor benchmarks, CPA Law 181/2018, and PDPL Law 151/2020.',
  },
  {
    id: 'FA-04',
    fileName: '# ElTarek Automotive- Digital Transformation Assessment and Strategy.docx + 4 Deep-Research Reports',
    editionGroup: 'English Strategy & Hybrid Mobility Deep Research (5 DOCX/PDF Files)',
    status: 'Read & Analyzed (100%)',
    keyContentsAr:
      'تقرير التقييم الإنجليزي (متضمناً Knowledge-Pack JSON المدمج) + تقريري "From Legacy Systems to Mobility Ecosystem" و"Navigating Hybrid Systems and Market Disruption" بنسخ PDF وDOCX.',
    keyContentsEn:
      'English Digital Transformation Assessment (with embedded JSON Knowledge Pack) + "From Legacy Systems to Mobility Ecosystem" and "Navigating Hybrid Systems and Market Disruption" (PDF & DOCX).',
  },
  {
    id: 'FA-05',
    fileName: 'MASTER PROMPT — El Tarek Automotive (Unified Edition).docx + Note on El_Tarek_Research_Package.zip',
    editionGroup: 'Master Prompt & Package Integrity Disclosure',
    status: 'Disclosure: Unpacked in Folder',
    keyContentsAr:
      'تم قراءة وثيقة MASTER PROMPT بالكامل. إفصاح شفاف: إجمالي الملفات في مجلد Google Drive هو 28 ملفاً مفكوكاً وجاهزاً؛ لا يوجد ملف مضغوط منفرد بالاسم الحرفي El_Tarek_Research_Package.zip لأن محتويات الحزمة الـ 28 مرفوعة مباشرة داخل المجلد.',
    keyContentsEn:
      'MASTER PROMPT read in full. Transparency disclosure: All 28 files exist unpacked directly inside the Google Drive folder; a standalone archive named El_Tarek_Research_Package.zip is not present separately because its contents are unpacked in the folder.',
  },
];

export const PDI_24_CHECKLIST = [
  { id: 'PDI-01', categoryAr: 'منظومة REEV والبطارية عالية الجهد', categoryEn: 'REEV Hybrid & High-Voltage Battery', itemAr: 'فحص حالة شحن بطارية الجر (SOC >= 85%) وعزل الكابلات البرتقالية (17.52 / 25.3 ك.و.س)', itemEn: 'High-voltage battery SOC >= 85% & orange harness insulation check (17.52 / 25.3 kWh)', sourceId: 'S-009 / S-034' },
  { id: 'PDI-02', categoryAr: 'منظومة REEV والبطارية عالية الجهد', categoryEn: 'REEV Hybrid & High-Voltage Battery', itemAr: 'اختبار كابل الشحن المنزلي وتبديل أنماط القيادة (EV / HEV / تفعيل مولد المدى 1.5L)', itemEn: 'Home charger cable test & EV/HEV range-extender mode switching verification', sourceId: 'S-009' },
  { id: 'PDI-03', categoryAr: 'التكييف والتبريد (شكوى VoC متكررة)', categoryEn: 'HVAC & Cooling (Key VoC Pain Point)', itemAr: 'قياس درجة حرارة مخرج التكييف الأمامي والخلفي للمقاعد السبعة وضغط الفريون', itemEn: 'Front & 3rd-row AC vent temperature delta and refrigerant pressure test', sourceId: 'S-034' },
  { id: 'PDI-04', categoryAr: 'الهيكل وتربيط العفشة والأبواب', categoryEn: 'Chassis, Torque & Door Alignment', itemAr: 'مراجعة عزم ربط مسامير العفشة والإطارات ومحاذاة الأبواب الخمسة وفتحة السقف البانورامية', itemEn: 'Suspension/wheel lug torque verification, 5-door alignment & panoramic sunroof seal', sourceId: 'S-034' },
  { id: 'PDI-05', categoryAr: 'البطارية 12V والأنظمة الرقمية', categoryEn: '12V Auxiliary Battery & Infotainment', itemAr: 'اختبار جهد بطارية 12V المساعدة وشاشة العدادات والكاميرات المحيطية 360 درجة', itemEn: '12V auxiliary battery load test, cluster firmware & 360-degree camera calibration', sourceId: 'S-034' },
  { id: 'PDI-06', categoryAr: 'المطابقة القانونية والضمان (قانون 181/2018)', categoryEn: 'CPA Law 181/2018 & Warranty Activation', itemAr: 'مطابقة رقم الشاسيه (VIN) مع الفاتورة الضريبية وشهادة ضمان الـ 7 سنوات/150,000 كم وملصق السعر', itemEn: 'VIN parity across tax invoice, 7-year/150,000 km warranty booklet & CPA price sticker', sourceId: 'S-009 / S-045' },
];

export const EXECUTIVE_PITCH_SLIDES = [
  {
    slideNum: 1,
    titleAr: 'المهمة: اكتشاف ما يغفل عنه الآخرون في شركة الطارق للسيارات',
    titleEn: 'The Mission: Discovering What Others Miss at El Tarek Automotive',
    subtitleAr: 'تحقيق مؤسسي مبني على 28 ملفاً استخباراتياً و72 مصدراً موثقاً (S-001 إلى S-072)',
    subtitleEn: 'Evidence-led enterprise investigation across 28 intelligence files & 72 verified sources',
    bulletsAr: [
      'لم نبدأ باختيار تطبيق برمجي، بل بتشريح كامل لمحفظة مجموعة الطارق عبر 8 زوايا استخباراتية.',
      'تم تحليل جميع ملفات المجلد الـ 28 بما فيها حزم المعرفة الثلاث بصيغة JSON وسجلات الأدلة الأربع.',
      'فصل صارم بين الحقائق الموثقة (Tier 1-3)، البيانات التاريخية، والبيانات الداخلية الموسومة Baseline: Not Available.',
    ],
    bulletsEn: [
      'Started from enterprise evidence across 8 intelligence lenses rather than a pre-selected app idea.',
      'Processed all 28 Google Drive files including the 3 JSON Knowledge Packs and 72-source Evidence Ledger.',
      'Strict separation of Public Verified Data, Historical Data, and Internal Baselines marked Baseline: Not Available.',
    ],
    sourceIds: ['S-001', 'S-002', 'S-007'],
  },
  {
    slideNum: 2,
    titleAr: 'الخندق التنافسي غير المستغل: الطارق ليست معرضاً بل منظومة من 7 قطاعات',
    titleEn: 'The Untapped Structural Moat: A 7-Sector Mobility & Financial Powerhouse',
    subtitleAr: 'أصول مملوكة وشراكات لا يجتمع مثلها لدى أي منافس تقليدي أو منصة رقمية في مصر',
    subtitleEn: 'Owned subsidiaries and financial rails unmatched by standalone dealers or digital portals',
    bulletsAr: [
      'وكالة حصرية لـ DFSK (Seres Group) بطرازات 7 مقاعد REEV هجينة (E5 وE5 Plus بمدى 1,150–1,200 كم وضمان 7 سنوات) + توزيع معتمد لـ Nissan 3S وJeep وRenault وGAC وVW.',
      'شركة وساطة تأمينية مرخصة داخل المجموعة: Leader Insurance Brokerage (قيد الرقابة المالية رقم 71، 45 موظفاً، ~125 مليون ج.م أقساط).',
      'ذراع مستعمل واستبدال (AUA بمصطفى كامل) + تأجير تمويلي (Incolease) + 4 مسارات تمويل وبطاقات (IDB Mastercard نوفمبر 2026، valU، ADIB 4.98%، Emirates NBD 0%).',
    ],
    bulletsEn: [
      'Exclusive OEM Agent for DFSK 7-seater REEV SUVs (7-yr/150k km warranty) + confirmed Nissan 3S, Jeep, Renault, GAC & VW footprint.',
      'In-house FRA-licensed insurance brokerage: Leader Insurance Brokerage (FRA Reg. #71, 45 employees, ~125M EGP written premiums).',
      'AUA Used Cars trade-in hub + Incolease financial leasing + 4 retail financing rails (IDB Mastercard, valU, ADIB 4.98%, Emirates NBD 0%).',
    ],
    sourceIds: ['S-003', 'S-007', 'S-008', 'S-014', 'S-015', 'S-018', 'S-020', 'S-022'],
  },
  {
    slideNum: 3,
    titleAr: 'ما يراه الجميع (الأعراض) مقابل ما اكتشفناه (النقطة العمياء)',
    titleEn: 'What Everyone Sees (Symptoms) vs. What We Discovered (The Blind Spot)',
    subtitleAr: 'لماذا لا يكفي مجرد «تحديث الموقع أو تركيب CRM أو شات بوت»؟',
    subtitleEn: 'Why generic CRM, website redesign, or chatbot proposals miss the commercial core',
    bulletsAr: [
      'ما يراه الجميع: موقع أم بلا أسعار، خطأ 404 في robots.txt، نص مؤقت Intro Intro في /terms، وتباين تقييمات جوجل (4.8 بالقطامية مقابل 3.1 بمول العرب).',
      'النقطة العمياء الحقيقية: «فجوة قفل الصفقة وتفكك القيمة عبر المجموعة» (The Deal-Lock & Cross-Group Value Chasm).',
      'كل حملة تسويقية (كاش باك المليون جنيه على 26 طرازاً، إطلاق DFSK، بطاقة IDB) تنجح في توليد الاهتمام لكنها تتسرب عند لحظة قرار الشراء لأن الأصول الستة للمجموعة مفصولة عن بعضها.',
    ],
    bulletsEn: [
      'Surface symptoms: static main website, 404 robots.txt, "Intro Intro" /terms placeholder, and 3.1★ duplicate pin at Mall of Arabia.',
      'The Deep Blind Spot: "The Deal-Lock & Cross-Group Value Chasm" at the exact moment of buyer decision.',
      'Major campaigns (1.135M EGP Cashback across 26 models, DFSK launch, IDB Mastercard) leak conversion because the 6 group assets operate in disconnected silos.',
    ],
    sourceIds: ['S-005', 'S-010', 'S-024', 'S-026', 'S-028', 'S-034'],
  },
  {
    slideNum: 4,
    titleAr: 'التشريح الجذري لقرار المشتري المصري في ديسمبر 2026',
    titleEn: 'Root Cause Anatomy of the Egyptian Car Buyer in December 2026',
    subtitleAr: 'ثلاثة حواجز سلوكية ومالية تعطل الإغلاق البيعي وتضغط على الفروع والخط الساخن 19850',
    subtitleEn: 'Three financial and behavioral barriers blocking conversion across showrooms and 19850',
    bulletsAr: [
      '1) عمى العبء الشهري الصافي: مع فائدة البنك المركزي 20–21% وحد عبء الدين DBR 50% (S-042/S-047)، لا يستطيع العميل حساب كيف يخفض استبدال سيارته (AUA) ووفر بنزين REEV قسطه الشهري.',
      '2) فوضى السعر والأوفر برايس: غياب السعر الرسمي المؤرخ على الموقع خلق تضارباً بـ 16,000 ج.م على DFSK E5 وأوفر برايس يصل إلى 1,400,000 ج.م على المنصات الخارجية (S-024).',
      '3) ثقب الثقة بعد العربون: شكاوى 2025–2026 تتركز في تغيّر السعر بعد الحجز، عيوب فحص التسليم PDI، وتأخر أوراق الجمارك والترخيص (S-034/S-035).',
    ],
    bulletsEn: [
      '1) Net-Burden Blindness: Under 20–21% CBE rates and the 50% DBR cap (S-042/S-047), buyers cannot see how AUA trade-in + REEV petrol savings bring installments into compliance.',
      '2) Price Provenance Chaos: Missing official timestamps caused a 16,000 EGP discrepancy on DFSK E5 and 1.4M EGP market overprice listings on external portals (S-024).',
      '3) Post-Deposit Trust Black Hole: 2025–2026 VoC complaints center on price changes after deposit, PDI defects, and licensing paperwork delays (S-034/S-035).',
    ],
    sourceIds: ['S-024', 'S-034', 'S-035', 'S-042', 'S-045', 'S-047'],
  },
  {
    slideNum: 5,
    titleAr: 'مصفوفة الفرص الـ 15: التقييم الصارم بالأوزان المعتمدة',
    titleEn: 'The 15-Opportunity Matrix: Scored with the Mandatory Weighted Rubric',
    subtitleAr: 'استكشاف 15 فرصة عبر مجالات متنوعة واختيار الفائز الذي يجتاز «اختبار المفاجأة»',
    subtitleEn: 'Scouting 15 diverse opportunities and selecting the #1 winner passing the Surprise Test',
    bulletsAr: [
      'تم تقييم 15 فرصة بمعادلة الأوزان: أثر الأعمال (20%)، العميل (15%)، الإيرادات (15%)، قوة الدليل (15%)، الجدة الاستراتيجية (15%)، الجدوى (10%)، قيادة التسويق (5%)، وأثر العرض الحي (5%).',
      'استبعاد الحلول التقليدية المنعزلة (مثل بناء مستودع BI قبل التحقق من الـ DMS الداخلي أو مجرد شات بوت تقليدي).',
      'الفائز بالمركز الأول (93.9/100): منصة «مسار الطارق الموثّق» (TARIQ PASS) التي تدمج أعلى 5 فرص في رحلة منتج واحدة.',
    ],
    bulletsEn: [
      'Scored 15 opportunities using exact rubric weights: Business (20%), Customer (15%), Revenue (15%), Evidence (15%), Novelty (15%), Feasibility (10%), Marketing (5%), Demo (5%).',
      'Rejected generic standalone tools (e.g., heavy DMS overhaul with unverified APIs or isolated FAQ bots).',
      'Ranked #1 (93.9/100): TARIQ PASS — unifying the top 5 commercial and trust opportunities into one core product journey.',
    ],
    sourceIds: ['S-001', 'S-007', 'S-008', 'S-018', 'S-024', 'S-034'],
  },
  {
    slideNum: 6,
    titleAr: 'الحل المبتكر: منصة «مسار الطارق الموثّق» (TARIQ PASS)',
    titleEn: 'The Invented Solution: TARIQ PASS (مسار الطارق الموثّق)',
    subtitleAr: 'منتج واحد محوري، رحلة واحدة قوية تربط النقرة الإعلانية باستلام السيارة الموثّق',
    subtitleEn: 'One Core Product, One Powerful Journey from Campaign Click to Verified Handover',
    bulletsAr: [
      'الخطوة 1 (المطابقة الذكية ووفر REEV): مقارنة DFSK E5/E5 Plus/600 ونيسان وجيب وبيجو مع حساب وفر البنزين الشهري والسنوي من المدى الكهربائي (87–129 كم يومياً).',
      'الخطوة 2 (هيكلة الصفقة عبر المجموعة): خصم قيمة السيارة المستعملة عبر AUA + مقارنة مسارات التمويل الـ 5 (IDB، ADIB 4.98%، valU، NBD 0%، Incolease) تحت سقف DBR 50% + دمج وثيقة تأمين Leader (#71).',
      'الخطوة 3 (جواز تثبيت السعر وفحص PDI): إصدار جواز صفقة مؤرخ متوافق مع قانون 181/2018 وقانون 151/2020 مع حجز وحدة مخزنية لـ 72 ساعة، وقائمة فحص PDI من 24 نقطة، وتتبع حي لأوراق الجمارك والترخيص.',
    ],
    bulletsEn: [
      'Step 1 (Smart Model & REEV Fuel-Offset Matcher): Compares models and computes monthly petrol savings from 87–129 km pure EV daily driving.',
      'Step 2 (Cross-Group Deal Structurer): Deducts AUA trade-in equity, compares all 5 financing rails under the CBE 50% DBR cap, and embeds Leader Insurance (#71).',
      'Step 3 (CPA & PDPL Deal-Lock Passport + 24-Pt PDI): Issues a 72h stock-backed price lock with observed_at timestamp, explicit PDPL consent, 24-pt PDI sign-off, and licensing tracker.',
    ],
    sourceIds: ['S-007', 'S-009', 'S-018', 'S-022', 'S-034', 'S-045', 'S-046', 'S-047'],
  },
  {
    slideNum: 7,
    titleAr: 'كيف يغيّر TARIQ PASS أداء التسويق والمبيعات والفروع؟',
    titleEn: 'How TARIQ PASS Transforms Marketing, Group Revenue & Branch Operations',
    subtitleAr: 'تحويل التسويق من «مركز تكلفة إعلانية» إلى «مهندس إيرادات المجموعة»',
    subtitleEn: 'Elevating Marketing from ad-spend cost center to Cross-Group Revenue Architect',
    bulletsAr: [
      'لإدارة التسويق: تتبع كامل من الإعلان حتى إصدار جواز الصفقة، ومعرفة سبب توقف العميل (هل بسبب المقدم؟ أم حد DBR 50%؟ أم تفضيل علامة أخرى؟).',
      'لإيرادات المجموعة: كل سيارة مباعة تتحول تلقائياً إلى فرصة بيع لوثيقة تأمين Leader (#71) وتفعيل بطاقة IDB/Mastercard وصفقة استبدال AUA.',
      'لفرع مول العرب (3.1★/4.1★) والخط الساخن 19850: يصل العميل للمعرض وهو مؤهل مالياً وبيده جواز صفقة محدد الفرع والشاسيه، مما يقلص زمن الانتظار ويلغي النزاعات السعرية.',
    ],
    bulletsEn: [
      'For Marketing Leadership: Full attribution from campaign to Deal Passport, exposing exact drop-off bottlenecks (down payment vs DBR cap vs model choice).',
      'For Group Revenue: Every car inquiry automatically cross-sells Leader Insurance (#71), IDB Co-Branded Mastercard, and AUA trade-in.',
      'For Mall of Arabia (3.1★) & 19850: Buyers arrive pre-qualified with a locked Deal Passport ID, slashing showroom congestion and price disputes.',
    ],
    sourceIds: ['S-007', 'S-018', 'S-028', 'S-034'],
  },
  {
    slideNum: 8,
    titleAr: 'نموذج القيمة الاقتصادية (Value Model) — شفافية كاملة بلا أرقام مخترعة',
    titleEn: 'Economic Value Model — Mathematical Rigor with Zero Fabricated Baselines',
    subtitleAr: 'المعادلات المعتمدة مع وسم البيانات الداخلية غير المعلنة بـ Baseline: Not Available',
    subtitleEn: 'Explicit value equations marking private internal metrics as Baseline: Not Available',
    bulletsAr: [
      'المعادلة 1 (قيمة التحويل): Potential Value = Eligible Opportunities × Improvement Rate × Value per Outcome.',
      'المعادلة 2 (استعادة الفرص المفقودة): Recovered Opportunities = Verified Lost Opportunities × Recoverable Share.',
      'المعادلة 3 (عائد البيع المتقاطع للمجموعة): Cross-Sell Value = Locked Deals × Bundle Attach Lift × (Leader #71 Commission + F&I/AUA Margin).',
    ],
    bulletsEn: [
      'Equation 1 (Conversion Lift): Potential Value = Eligible Opportunities × Improvement Rate × Value per Successful Outcome.',
      'Equation 2 (Leakage Recovery): Recovered Opportunities = Number of Verified Lost Opportunities × Recoverable Share.',
      'Equation 3 (Cross-Group Monetization): Cross-Sell Value = Locked Deals × Bundle Attach Lift × (Leader #71 + F&I/AUA Margin).',
    ],
    sourceIds: ['S-018', 'S-026', 'S-034', 'S-037'],
  },
  {
    slideNum: 9,
    titleAr: 'تحدي الفريق الأحمر (Red Team Challenge) وخطة التجربة (30–60 يوماً)',
    titleEn: 'Red Team Challenge Defense & 30–60 Day Pilot Execution Plan',
    subtitleAr: 'كيف ننفذ خلال 60 يوماً دون انتظار تغيير نظام الـ DMS الداخلي؟',
    subtitleEn: 'Executing in 60 days across 3 pilot branches without waiting for a heavy DMS overhaul',
    bulletsAr: [
      'اعتراض الفريق الأحمر: «كيف نثبت السعر في سوق متقلب؟» -> الرد: التثبيت مربوط بوحدة مخزنية متاحة فعلياً ولمدة 72 ساعة فقط لاستكمال أوراق التمويل، مما يحمي الشركة والعميل معاً.',
      'الأيام 1–15: اعتماد جدول الأسعار الرسمي المؤرخ، إغلاق ثغرات `/terms` وسياسة خصوصية قانون 151/2020، ودمج نقاط خرائط جوجل المكررة.',
      'الأيام 16–60: إطلاق TARIQ PASS وفحص PDI الرقمي (24 نقطة) في 3 فروع رائدة: مجمع القطامية (DFSK)، مول العرب (6 أكتوبر)، وأوتومول الإسكندرية.',
    ],
    bulletsEn: [
      'Red Team Objection: "How can we lock prices amid FX volatility?" -> Defense: Price locks apply only to in-stock allocated units for a 72-hour document window.',
      'Days 1–15: Establish daily timestamped Price Master CSV, publish PDPL Law 151/2020 privacy policy, and merge duplicate Google Maps pins.',
      'Days 16–60: Launch TARIQ PASS & 24-point tablet PDI across 3 pilot hubs: Katameya DFSK, Mall of Arabia, and Alexandria Automall.',
    ],
    sourceIds: ['S-005', 'S-024', 'S-028', 'S-033', 'S-045', 'S-046'],
  },
  {
    slideNum: 10,
    titleAr: 'القرار التنفيذي المطلوب ولماذا يقود مدير التسويق هذا الابتكار',
    titleEn: 'The Executive Ask & Why the Marketing Manager Leads This Transformation',
    subtitleAr: 'تحويل كل جنيه تسويقي إلى صفقة موثقة وعائد متقاطع وسمعة محمية',
    subtitleEn: 'Turning every marketing pound into a locked deal, cross-group yield, and protected reputation',
    bulletsAr: [
      '1) الموافقة على إطلاق تجربة TARIQ PASS لمدة 60 يوماً في فروع القطامية ومول العرب وأوتومول الإسكندرية.',
      '2) تزويد فريق التسويق بخط الأساس الداخلي (حجم مكالمات 19850، نسب التحويل، ومعدل إرفاق تأمين Leader) لضبط لوحة العائد.',
      '3) اعتماد «جواز الصفقة الموثّق» وقائمة فحص الـ PDI الرقمية (24 نقطة) كمعيار تسليم موحد لعام 2027.',
    ],
    bulletsEn: [
      '1) Approve the 60-day TARIQ PASS pilot across Katameya DFSK, Mall of Arabia, and Alexandria Automall.',
      '2) Plug internal baselines (19850 call volume, branch conversion, Leader #71 attach rate) into the live Value Model.',
      '3) Mandate the timestamped Deal-Lock Passport and 24-point Digital PDI checklist as El Tarek’s 2027 standard.',
    ],
    sourceIds: ['S-001', 'S-007', 'S-018', 'S-045', 'S-046'],
  },
];

export const DELIVERABLES_LIST = [
  {
    fileName: 'ELTAREK_BlindSpot_Discovery_Report.docx',
    href: withBase('/deliverables/ELTAREK_BlindSpot_Discovery_Report.docx'),
    format: 'DOCX (Office Open XML)',
    titleAr: 'تقرير التحقيق المؤسسي واكتشاف النقطة العمياء (28 ملفاً و72 مصدراً)',
    titleEn: 'Enterprise Investigation & Blind Spot Discovery Report (28 Files & 72 Sources)',
    descAr: 'يشمل تدقيق الملفات الـ 28 (بما فيها ملفات JSON الثلاثة)، خريطة الأدلة الموحدة S-001..S-072، المسارات الخمسة A–E، وبطاقات السبب الجذري.',
    descEn: 'Full 28-file audit (including the 3 JSON Knowledge Packs), S-001..S-072 Evidence Map, Tracks A–E, and Root Cause Analysis cards.',
  },
  {
    fileName: 'ELTAREK_Opportunity_Analysis.csv',
    href: withBase('/deliverables/ELTAREK_Opportunity_Analysis.csv'),
    format: 'CSV (UTF-8 BOM)',
    titleAr: 'مصفوفة تحليل وتقييم الفرص الـ 15 بالأوزان المعتمدة',
    titleEn: '15-Opportunity Weighted Scoring & Decision Matrix',
    descAr: 'جدول كامل لـ 15 فرصة استراتيجية مقيمة بمعادلة الأوزان الثمانية مع معرّفات المصادر S-IDs والافتراضات وطرق التحقق والمخاطر.',
    descEn: 'Complete 15-opportunity matrix scored across all 8 weighted criteria with S-IDs, assumptions, validation methods, and Surprise Test.',
  },
  {
    fileName: 'ELTAREK_Innovation_Solution_PRD.docx',
    href: withBase('/deliverables/ELTAREK_Innovation_Solution_PRD.docx'),
    format: 'DOCX (Office Open XML)',
    titleAr: 'وثيقة متطلبات المنتج المبتكر (PRD — منصة TARIQ PASS)',
    titleEn: 'Product Requirements Document (PRD — TARIQ PASS Platform)',
    descAr: 'التصميم الكامل للحل من 14 بنداً، معمارية البيانات، الامتثال لقانوني 181/2018 و151/2020، ودفاع الفريق الأحمر.',
    descEn: '14-point solution architecture, data schema, CPA Law 181/2018 & PDPL Law 151/2020 compliance, and Red Team defense.',
  },
  {
    fileName: 'ELTAREK_Executive_Pitch.pptx',
    href: withBase('/deliverables/ELTAREK_Executive_Pitch.pptx'),
    format: 'PPTX (10 Executive Slides)',
    titleAr: 'العرض التنفيذي لمجلس الإدارة (10 شرائح)',
    titleEn: '10-Slide Executive Board Pitch Deck',
    descAr: 'عرض تقديمي من 10 شرائح يلخص النقطة العمياء، الخندق التنافسي للمجموعة، حل TARIQ PASS، وخطة الـ 60 يوماً.',
    descEn: '10-slide executive presentation covering the Blind Spot, 7-sector group moat, TARIQ PASS, and 60-day pilot.',
  },
  {
    fileName: 'ELTAREK_Candidate_Presentation_Script.docx',
    href: withBase('/deliverables/ELTAREK_Candidate_Presentation_Script.docx'),
    format: 'DOCX (Office Open XML)',
    titleAr: 'نص العرض الشفهي للمرشح (5 دقائق) ودفاع الأسئلة الحرجة',
    titleEn: 'Candidate 5-Minute Verbal Presentation Script & Q&A Defense',
    descAr: 'النص الحرفي لعرض المرشح لمنصب مدير التسويق أمام الإدارة العليا بنبرة استشارية واثقة وغير اتهامية.',
    descEn: 'Minute-by-minute verbal script and executive Q&A defense tailored for the Marketing Manager candidate.',
  },
  {
    fileName: 'ELTAREK_Pilot_and_KPI_Plan.xlsx',
    href: withBase('/deliverables/ELTAREK_Pilot_and_KPI_Plan.xlsx'),
    format: 'XLSX (3-Sheet Workbook)',
    titleAr: 'نموذج القيمة الاقتصادية وشجرة المؤشرات وخطة التجربة (30–60 يوماً)',
    titleEn: 'Dynamic Value Model, KPI Tree & 30–60 Day Pilot Workbook',
    descAr: 'يحتوي على 3 أوراق عمل: معادلات القيمة (مع Baseline: Not Available)، خطة التجربة في 3 فروع، وشجرة مؤشرات الأداء KPIs.',
    descEn: '3-sheet Excel workbook: Value Model Equations (Baseline: Not Available), 3-Branch Pilot Plan, and KPI Tree.',
  },
  {
    fileName: 'ELTAREK_Evidence_and_Assumptions.csv',
    href: withBase('/deliverables/ELTAREK_Evidence_and_Assumptions.csv'),
    format: 'CSV (UTF-8 BOM)',
    titleAr: 'سجل الأدلة الموحد وتصنيف البيانات والافتراضات',
    titleEn: 'Unified Evidence Ledger, Data Classifications & Assumptions',
    descAr: 'يفصل بدقة بين البيانات العامة الموثقة (S-ID)، البيانات الداخلية المطلوبة، البيانات المحاكاة، والافتراضات.',
    descEn: 'Separates Public Verified Data (S-ID), Internal Data Required, Simulated Data, and Assumptions.',
  },
  {
    fileName: 'README.md',
    href: withBase('/deliverables/README.md'),
    format: 'Markdown Documentation',
    titleAr: 'دليل التشغيل والمعمارية والاختبارات (README.md)',
    titleEn: 'Architecture, Testing & Deliverables Guide (README.md)',
    descAr: 'شرح كامل لتشغيل التطبيق، اختبارات الوحدة، وحدود المحاكاة.',
    descEn: 'Complete guide to running the app, executing unit tests, and verifying deliverables.',
  },
];
