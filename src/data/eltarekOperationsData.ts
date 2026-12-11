import { VehicleModel } from './eltarekIntelligence';

export const EXPANDED_VEHICLES_CATALOG: VehicleModel[] = [
  {
    id: 'dfsk-e5-2027',
    brand: 'DFSK',
    modelAr: 'DFSK E5 REEV (7 مقاعد هجينة ممتدة المدى)',
    modelEn: 'DFSK E5 REEV (7-Seater Plug-In Hybrid SUV)',
    year: 2027,
    categoryAr: 'الوكيل الحصري — SUV عائلية 7 مقاعد REEV',
    categoryEn: 'Exclusive Agent — 7-Seater REEV SUV',
    roleBadgeAr: 'الوكيل الحصري الرسمي',
    roleBadgeEn: 'Official Exclusive Importer',
    powertrain: 'REEV',
    seats: 7,
    horsepower: '175 حصان كهربائي + 1.5L مولد مدى',
    evRangeKm: 87,
    totalRangeKm: 1150,
    batteryKwh: 17.52,
    iceFuelLPer100Km: 8.8,
    warrantyAr: '7 سنوات أو 150,000 كم (شامل البطارية) + صيانة مجانية 4 سنوات/60 ألف كم',
    warrantyEn: '7 Years / 150,000 km (incl. Battery) + 4Y/60k km Free Maintenance',
    officialPriceEgp: 1294900,
    priceObservedAt: '2026-12-09',
    historicalLaunchPriceEgp: 1144900,
    portalConflictPriceEgp: 1278900,
    marketOverpriceAvgEgp: 1400000,
    cashbackPromoEgp: 0,
    sourceIds: ['S-008', 'S-009', 'S-012', 'S-023', 'S-024', 'S-025'],
    priceProvenanceNoteAr:
      'سعر رسمي معتمد شامل الضريبة ومثبت لمدة 72 ساعة عبر منصة الطارق للسيارات بدون أي رسوم إضافية.',
    priceProvenanceNoteEn:
      'Official tax-inclusive sticker price guaranteed for 72 hours by El Tarek Automotive with zero markup.',
    branchStockSimulated: [
      { branchId: 'BR-13', branchNameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)', branchNameEn: 'Katameya Flagship Hub — Cairo (4.8★)', availableUnits: 6, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 4, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 3, baySlaHours: 8 },
      { branchId: 'BR-15', branchNameAr: 'معرض مول العروبة — طنطا (4.0★)', branchNameEn: 'Orouba Mall — Tanta (4.0★)', availableUnits: 2, baySlaHours: 12 },
    ],
  },
  {
    id: 'dfsk-e5-plus-2027',
    brand: 'DFSK',
    modelAr: 'DFSK E5 Plus REEV (7 مقاعد فئة بريميوم)',
    modelEn: 'DFSK E5 Plus REEV (7-Seater Flagship Hybrid)',
    year: 2027,
    categoryAr: 'الوكيل الحصري — SUV هجينة مدى 1,200 كم',
    categoryEn: 'Exclusive Agent — 1,200 km Range REEV',
    roleBadgeAr: 'الوكيل الحصري الرسمي',
    roleBadgeEn: 'Official Exclusive Importer',
    powertrain: 'REEV',
    seats: 7,
    horsepower: '214 حصان كهربائي + بطارية 25.3 ك.و.س',
    evRangeKm: 129,
    totalRangeKm: 1200,
    batteryKwh: 25.3,
    iceFuelLPer100Km: 9.2,
    warrantyAr: '7 سنوات أو 150,000 كم + صيانة مجانية 4 سنوات أو 60,000 كم',
    warrantyEn: '7 Years / 150,000 km Warranty + 4Y / 60,000 km Free Maintenance',
    officialPriceEgp: 1494900,
    priceObservedAt: '2026-12-09',
    historicalLaunchPriceEgp: 1374900,
    portalConflictPriceEgp: 1475000,
    marketOverpriceAvgEgp: 1580000,
    cashbackPromoEgp: 0,
    sourceIds: ['S-008', 'S-009', 'S-012', 'S-023', 'S-025'],
    priceProvenanceNoteAr:
      'أعلى فئة هجينة بمدى كهربائي صافي 129 كم يغطي التنقل اليومي بالكامل مع مدى إجمالي 1,200 كم.',
    priceProvenanceNoteEn:
      'Flagship REEV trim with 129 km pure electric daily range and 1,200 km combined highway range.',
    branchStockSimulated: [
      { branchId: 'BR-13', branchNameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)', branchNameEn: 'Katameya Flagship Hub — Cairo (4.8★)', availableUnits: 5, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 3, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 2, baySlaHours: 8 },
    ],
  },
  {
    id: 'dfsk-600-2026',
    brand: 'DFSK',
    modelAr: 'DFSK 600 Turbo (7 مقاعد بنزين 1.5T)',
    modelEn: 'DFSK 600 1.5T GDI (7-Seater Family SUV)',
    year: 2026,
    categoryAr: 'الوكيل الحصري — 7 مقاعد تيربو 181 حصان',
    categoryEn: 'Exclusive Agent — 7-Seater 181 HP Turbo',
    roleBadgeAr: 'الوكيل الحصري الرسمي',
    roleBadgeEn: 'Official Exclusive Importer',
    powertrain: 'ICE',
    seats: 7,
    horsepower: '181 حصان · 1.5T TGDI · 6 سرعات أوتوماتيك',
    evRangeKm: 0,
    totalRangeKm: 750,
    batteryKwh: 0,
    iceFuelLPer100Km: 7.9,
    warrantyAr: '7 سنوات أو 150,000 كم من الوكيل الحصري شركة الطارق',
    warrantyEn: '7 Years / 150,000 km Exclusive Agent Factory Warranty',
    officialPriceEgp: 1388900,
    priceObservedAt: '2026-12-09',
    historicalLaunchPriceEgp: 1294900,
    cashbackPromoEgp: 25000,
    sourceIds: ['S-008', 'S-012', 'S-023'],
    priceProvenanceNoteAr:
      'سيارة SUV عائلية 7 مقاعد بمحرك تيربو 181 حصان وضمان شامل لمدة 7 سنوات أو 150,000 كم.',
    priceProvenanceNoteEn:
      '7-seater family turbo SUV delivering 181 hp backed by a 7-year / 150,000 km factory warranty.',
    branchStockSimulated: [
      { branchId: 'BR-13', branchNameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)', branchNameEn: 'Katameya Flagship Hub — Cairo (4.8★)', availableUnits: 4, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 3, baySlaHours: 6 },
      { branchId: 'BR-15', branchNameAr: 'معرض مول العروبة — طنطا (4.0★)', branchNameEn: 'Orouba Mall — Tanta (4.0★)', availableUnits: 2, baySlaHours: 12 },
    ],
  },
  {
    id: 'nissan-xtrail-epower',
    brand: 'Nissan',
    modelAr: 'نيسان إكس تريل e-POWER (دفع رباعي e-4ORCE)',
    modelEn: 'Nissan X-Trail e-POWER (e-4ORCE 7-Seater)',
    year: 2026,
    categoryAr: 'موزع 3S معتمد — حائز على جائزة أفضل مبيعات نيسان مصر',
    categoryEn: 'Authorized 3S Dealer — Nissan Best Total Sales Award Winner',
    roleBadgeAr: 'موزع ومركز خدمة 3S معتمد',
    roleBadgeEn: 'Authorized 3S Dealer',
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
    priceObservedAt: '2026-12-09',
    cashbackPromoEgp: 90000,
    sourceIds: ['S-006', 'S-015', 'S-026', 'S-030'],
    priceProvenanceNoteAr:
      'تقنية e-POWER للدفع الكهربائي المستمر مع نظام الدفع الرباعي e-4ORCE بدون الحاجة للشحن الخارجي.',
    priceProvenanceNoteEn:
      'Nissan e-POWER 100% electric-motor drive paired with e-4ORCE all-wheel control and zero plug-in charging required.',
    branchStockSimulated: [
      { branchId: 'BR-09', branchNameAr: 'نيسان الطارق 3S — محرم بك الإسكندرية (4.5★)', branchNameEn: 'Nissan El Tarek 3S Moharam Bek (4.5★)', availableUnits: 4, baySlaHours: 4 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 2, baySlaHours: 6 },
    ],
  },
  {
    id: 'nissan-sunny-2026',
    brand: 'Nissan',
    modelAr: 'نيسان صني Super Saloon (السيدان الأكثر مبيعاً في مصر)',
    modelEn: 'Nissan Sunny Super Saloon (Egypt’s #1 Best-Selling Sedan)',
    year: 2026,
    categoryAr: 'موزع 3S معتمد — سيدان اقتصادية وأساطيل شركات',
    categoryEn: 'Authorized 3S Dealer — Compact Sedan & Corporate Fleet Leader',
    roleBadgeAr: 'موزع ومركز خدمة 3S معتمد',
    roleBadgeEn: 'Authorized 3S Dealer',
    powertrain: 'ICE',
    seats: 5,
    horsepower: '108 حصان · 1.5L · أوتوماتيك',
    evRangeKm: 0,
    totalRangeKm: 650,
    batteryKwh: 0,
    iceFuelLPer100Km: 6.9,
    warrantyAr: '3 سنوات أو 100,000 كم + صيانة مركز نيسان الطارق 3S بمحرم بك',
    warrantyEn: '3 Years / 100,000 km + Nissan El Tarek 3S Moharam Bek Service',
    officialPriceEgp: 795000,
    priceObservedAt: '2026-12-09',
    cashbackPromoEgp: 25000,
    sourceIds: ['S-015', 'S-026', 'S-030'],
    priceProvenanceNoteAr:
      'الخيار الاقتصادي الأول للأفراد وأساطيل الشركات مع توفر فوري لقطع الغيار والصيانة المعتمدة.',
    priceProvenanceNoteEn:
      'Top-selling reliable compact sedan for families and corporate fleets with immediate 3S parts & service support.',
    branchStockSimulated: [
      { branchId: 'BR-09', branchNameAr: 'نيسان الطارق 3S — محرم بك الإسكندرية (4.5★)', branchNameEn: 'Nissan El Tarek 3S Moharam Bek (4.5★)', availableUnits: 9, baySlaHours: 3 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 5, baySlaHours: 4 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 4, baySlaHours: 6 },
    ],
  },
  {
    id: 'jeep-grand-cherokee-l',
    brand: 'Jeep',
    modelAr: 'جيب جراند شيروكي L Limited (7 مقاعد دفع رباعي فاخر)',
    modelEn: 'Jeep Grand Cherokee L Limited (7-Seater Luxury 4x4)',
    year: 2026,
    categoryAr: 'موزع ومركز خدمة معتمد من Stellantis في مصر',
    categoryEn: 'Stellantis Authorized Jeep Dealer & Service Center',
    roleBadgeAr: 'موزع جيب معتمد',
    roleBadgeEn: 'Authorized Jeep Dealer',
    powertrain: 'ICE',
    seats: 7,
    horsepower: '290 حصان · 3.6L V6 Pentastar · 4x4',
    evRangeKm: 0,
    totalRangeKm: 780,
    batteryKwh: 0,
    iceFuelLPer100Km: 10.8,
    warrantyAr: 'ضمان Stellantis الرسمي + مركز خدمة جيب الطارق بالمكس/القباري (4.2★)',
    warrantyEn: 'Official Stellantis Warranty + Jeep El Tarek Al-Max Service Center (4.2★)',
    officialPriceEgp: 5450000,
    priceObservedAt: '2026-09-17',
    cashbackPromoEgp: 1135000,
    sourceIds: ['S-014', 'S-021', 'S-026', 'S-031'],
    priceProvenanceNoteAr:
      'مشمولة بأكبر عرض كاش باك فوري بقيمة 1,135,000 ج.م أو تمويل 0% فائدة على 50% عبر بنك الإمارات دبي الوطني.',
    priceProvenanceNoteEn:
      'Eligible for 1,135,000 EGP instant cashback or 0% interest financing on 50% balance via Emirates NBD.',
    branchStockSimulated: [
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي — جيب (4.2★)', branchNameEn: 'Alexandria Auto Mall — Jeep (4.2★)', availableUnits: 2, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 1, baySlaHours: 8 },
    ],
  },
  {
    id: 'gac-emkoo-2026',
    brand: 'GAC',
    modelAr: 'GAC Emkoo 1.5T (كروس أوفر رياضية — جميل موتورز)',
    modelEn: 'GAC Emkoo 1.5T (Sport Crossover — Jamil Motors)',
    year: 2026,
    categoryAr: 'موزع معتمد GAC — فروع مول العرب وأوتومول الإسكندرية',
    categoryEn: 'Authorized GAC Dealer — Mall of Arabia & Alexandria Auto Mall',
    roleBadgeAr: 'موزع GAC معتمد',
    roleBadgeEn: 'Authorized GAC Dealer',
    powertrain: 'ICE',
    seats: 5,
    horsepower: '177 حصان · 1.5T · 7WDCT',
    evRangeKm: 0,
    totalRangeKm: 740,
    batteryKwh: 0,
    iceFuelLPer100Km: 6.6,
    warrantyAr: 'ضمان جميل موتورز 5 سنوات أو 150,000 كم',
    warrantyEn: 'Jamil Motors 5 Years / 150,000 km Official Warranty',
    officialPriceEgp: 1345000,
    priceObservedAt: '2026-12-09',
    cashbackPromoEgp: 35000,
    sourceIds: ['S-017', 'S-028'],
    priceProvenanceNoteAr:
      'متوفرة للتسليم الفوري في معارض الطارق بمول العرب (6 أكتوبر) وأوتومول الإسكندرية الصحراوي.',
    priceProvenanceNoteEn:
      'Available for immediate delivery at El Tarek showrooms in Mall of Arabia and Alexandria Auto Mall.',
    branchStockSimulated: [
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 4, baySlaHours: 6 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 3, baySlaHours: 6 },
    ],
  },
  {
    id: 'renault-austral-2026',
    brand: 'Renault',
    modelAr: 'رينو أوسترال Mild Hybrid (موزع معتمد رينو مصر EIM)',
    modelEn: 'Renault Austral 1.3T Mild Hybrid (Authorized EIM Dealer)',
    year: 2026,
    categoryAr: 'موزع معتمد رينو مصر (EIM)',
    categoryEn: 'Authorized Renault Egypt (EIM) Dealer',
    roleBadgeAr: 'موزع رينو معتمد',
    roleBadgeEn: 'Authorized Renault Dealer',
    powertrain: 'ICE',
    seats: 5,
    horsepower: '150 حصان · 1.3T Mild Hybrid',
    evRangeKm: 0,
    totalRangeKm: 810,
    batteryKwh: 0,
    iceFuelLPer100Km: 6.2,
    warrantyAr: 'ضمان EIM رينو مصر الرسمي',
    warrantyEn: 'Official EIM Renault Egypt Warranty',
    officialPriceEgp: 1690000,
    priceObservedAt: '2026-12-09',
    cashbackPromoEgp: 45000,
    sourceIds: ['S-016', 'S-026'],
    priceProvenanceNoteAr:
      'أحدث طرازات رينو الأوروبية المزودة بتقنية الهجين الخفيف Mild Hybrid عالية الكفاءة في استهلاك الوقود.',
    priceProvenanceNoteEn:
      'European crossover featuring fuel-efficient 1.3T Mild Hybrid powertrain and full EIM factory warranty.',
    branchStockSimulated: [
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 3, baySlaHours: 6 },
      { branchId: 'BR-01', branchNameAr: 'أوتومول الإسكندرية الصحراوي (4.2★)', branchNameEn: 'Alexandria Auto Mall — Desert Rd (4.2★)', availableUnits: 3, baySlaHours: 6 },
    ],
  },
  {
    id: 'peugeot-5008-gt',
    brand: 'Peugeot / Multi-Brand',
    modelAr: 'بيجو 5008 GT (7 مقاعد أوروبي — عروض مرابحة ADIB وNBD)',
    modelEn: 'Peugeot 5008 GT (7-Seater European SUV — ADIB & NBD Offers)',
    year: 2026,
    categoryAr: 'صالة عرض الطارق للعلامات الأوروبية — عروض تمويل خاصة',
    categoryEn: 'El Tarek Multi-Brand Showroom — Special Bank Financing',
    roleBadgeAr: 'عرض مرابحة 4.98% / 0% فائدة',
    roleBadgeEn: '4.98% Murabaha / 0% Interest Promo',
    powertrain: 'ICE',
    seats: 7,
    horsepower: '165 حصان · 1.6L Turbo · 6AT',
    evRangeKm: 0,
    totalRangeKm: 780,
    batteryKwh: 0,
    iceFuelLPer100Km: 7.4,
    warrantyAr: 'ضمان الوكيل المعتمد + مؤهلة لعرض مرابحة ADIB (4.98%) وعرض NBD (0%)',
    warrantyEn: 'Authorized Factory Warranty + Eligible for ADIB 4.98% & Emirates NBD 0% Offers',
    officialPriceEgp: 2420000,
    priceObservedAt: '2026-09-30',
    cashbackPromoEgp: 120000,
    sourceIds: ['S-003', 'S-021', 'S-022', 'S-026'],
    priceProvenanceNoteAr:
      'مشمولة بعرض مرابحة مصرف أبوظبي الإسلامي (4.98% فقط) وعرض بنك الإمارات دبي الوطني (0% فائدة على 50%).',
    priceProvenanceNoteEn:
      'Eligible for ADIB 4.98% profit rate Murabaha and Emirates NBD 0% interest on 50% financed balance.',
    branchStockSimulated: [
      { branchId: 'BR-08', branchNameAr: 'معرض بيجو السرايا — طريق الجيش الإسكندرية (4.4★)', branchNameEn: 'Peugeot El Saraya Alexandria (4.4★)', availableUnits: 2, baySlaHours: 6 },
      { branchId: 'BR-12', branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)', branchNameEn: 'Mall of Arabia — 6th of October (4.1★)', availableUnits: 2, baySlaHours: 8 },
    ],
  },
];

export interface AuaUsedVehicle {
  id: string;
  titleAr: string;
  titleEn: string;
  year: number;
  mileageKm: number;
  priceEgp: number;
  monthlyFromEgp: number;
  branchAr: string;
  branchEn: string;
  inspectionScore: string;
  syndicatedPortals: {
    contactCars: boolean;
    hatla2ee: boolean;
    dubizzle: boolean;
    yallaMotor: boolean;
  };
}

export const INITIAL_AUA_USED_INVENTORY: AuaUsedVehicle[] = [
  {
    id: 'AUA-2026-101',
    titleAr: 'هيونداي توسان NX4e 1.6T (مستعمل معتمد AUA — فحص 120 نقطة)',
    titleEn: 'Hyundai Tucson NX4e 1.6T (AUA Certified Pre-Owned — 120-Pt Inspected)',
    year: 2023,
    mileageKm: 34000,
    priceEgp: 1420000,
    monthlyFromEgp: 19800,
    branchAr: 'معرض AUA للمستعمل — مصطفى كامل، الإسكندرية',
    branchEn: 'AUA Used Cars Showroom — Mostafa Kamel, Alexandria',
    inspectionScore: '98% فابريكا بالكامل',
    syndicatedPortals: { contactCars: true, hatla2ee: true, dubizzle: true, yallaMotor: true },
  },
  {
    id: 'AUA-2026-102',
    titleAr: 'نيسان قشقاي فئة Top Line (صيانة منتظمة بمركز نيسان الطارق 3S)',
    titleEn: 'Nissan Qashqai Top Line (Full Service History at Nissan El Tarek 3S)',
    year: 2022,
    mileageKm: 48500,
    priceEgp: 1185000,
    monthlyFromEgp: 16400,
    branchAr: 'معرض AUA للمستعمل — مصطفى كامل، الإسكندرية',
    branchEn: 'AUA Used Cars Showroom — Mostafa Kamel, Alexandria',
    inspectionScore: '96% صيانة توكيل 3S',
    syndicatedPortals: { contactCars: true, hatla2ee: true, dubizzle: false, yallaMotor: true },
  },
  {
    id: 'AUA-2026-103',
    titleAr: 'إم جي ZS Comfort (مستعمل معتمد مفحوص بضمان AUA)',
    titleEn: 'MG ZS Comfort (AUA Certified Pre-Owned with Inspection Guarantee)',
    year: 2021,
    mileageKm: 62000,
    priceEgp: 790000,
    monthlyFromEgp: 11200,
    branchAr: 'مجمع القطامية / ركن استبدال AUA القاهرة',
    branchEn: 'Katameya Complex / AUA Cairo Trade-In Desk',
    inspectionScore: '94% مفحوصة بالكامل',
    syndicatedPortals: { contactCars: true, hatla2ee: true, dubizzle: true, yallaMotor: false },
  },
  {
    id: 'AUA-2026-104',
    titleAr: 'فولكس فاجن تيجوان R-Line (تاريخ خدمة معتمد — سبورتنج الإسكندرية)',
    titleEn: 'Volkswagen Tiguan R-Line (Sporting Alexandria Showroom Certified)',
    year: 2022,
    mileageKm: 41000,
    priceEgp: 1790000,
    monthlyFromEgp: 24900,
    branchAr: 'معرض AUA للمستعمل — مصطفى كامل، الإسكندرية',
    branchEn: 'AUA Used Cars Showroom — Mostafa Kamel, Alexandria',
    inspectionScore: '97% حالة ممتازة',
    syndicatedPortals: { contactCars: true, hatla2ee: false, dubizzle: true, yallaMotor: true },
  },
];

export interface MaintenanceScheduleRow {
  intervalKm: string;
  intervalMonths: string;
  dfskReevCostEgp: number;
  freeUnder2027Offer: boolean;
  nissan3sCostEgp: number;
  jeepAlMaxCostEgp: number;
  operationsAr: string;
  operationsEn: string;
}

export const TRANSPARENT_MAINTENANCE_MENUS: MaintenanceScheduleRow[] = [
  {
    intervalKm: '10,000 km',
    intervalMonths: '6 Months',
    dfskReevCostEgp: 0,
    freeUnder2027Offer: true,
    nissan3sCostEgp: 3850,
    jeepAlMaxCostEgp: 6900,
    operationsAr: 'تغيير زيت المحرك والفلتر + فحص عزل بطارية REEV عالية الجهد وتشخيص OBD + تربيط العفشة',
    operationsEn: 'Engine oil & filter + REEV high-voltage battery diagnostics + suspension torque check',
  },
  {
    intervalKm: '20,000 km',
    intervalMonths: '12 Months',
    dfskReevCostEgp: 0,
    freeUnder2027Offer: true,
    nissan3sCostEgp: 5400,
    jeepAlMaxCostEgp: 9800,
    operationsAr: 'صيانة 10 آلاف + فلتر هواء وفلتر تكييف + فحص دورة تبريد البطارية والمحرك الكهربائي + معايرة الفرامل',
    operationsEn: '10k items + air & AC cabin filters + HV battery cooling loop check + brake calibration',
  },
  {
    intervalKm: '40,000 km',
    intervalMonths: '24 Months',
    dfskReevCostEgp: 0,
    freeUnder2027Offer: true,
    nissan3sCostEgp: 8900,
    jeepAlMaxCostEgp: 15400,
    operationsAr: 'صيانة شاملة + تغيير سائل الفرامل وسائل تبريد منظومة الهجين + شمعات الإشعال لمولد المدى 1.5L',
    operationsEn: 'Major service + brake fluid & hybrid coolant replacement + 1.5L range-extender spark plugs',
  },
  {
    intervalKm: '60,000 km',
    intervalMonths: '36–48 Months',
    dfskReevCostEgp: 0,
    freeUnder2027Offer: true,
    nissan3sCostEgp: 11200,
    jeepAlMaxCostEgp: 19500,
    operationsAr: 'نهاية فترة الصيانة المجانية (4 سنوات أو 60,000 كم لموديلات DFSK 2027) + زيت ناقل الحركة الكهربائي',
    operationsEn: 'Final covered free maintenance interval (4Y / 60,000 km on DFSK MY2027) + e-drive fluid',
  },
  {
    intervalKm: '80,000 – 150,000 km',
    intervalMonths: 'Years 5–7 (Under 7Y Warranty)',
    dfskReevCostEgp: 7400,
    freeUnder2027Offer: false,
    nissan3sCostEgp: 9200,
    jeepAlMaxCostEgp: 16800,
    operationsAr: 'صيانة دورية لاستمرار تغطية ضمان الـ 7 سنوات/150,000 كم (مؤهلة للتقسيط بدون فوائد عبر بطاقة IDB/Mastercard)',
    operationsEn: 'Periodic maintenance preserving 7Y/150k km warranty (Eligible for 0% installment via IDB Mastercard)',
  },
];

export interface LivePlatformTicket {
  id: string;
  createdAt: string;
  type: 'DEAL_PASSPORT' | 'AUA_TRADE_IN' | 'SERVICE_3S' | 'B2B_FLEET' | 'VOC_ESCALATION';
  customerName: string;
  customerPhone: string;
  branchId: string;
  branchNameAr: string;
  branchNameEn: string;
  summaryAr: string;
  summaryEn: string;
  amountEgp: number;
  status: 'LOCKED_ACTIVE' | 'ASSIGNED_SLA_15M' | 'PDI_IN_PROGRESS' | 'RESOLVED';
  dbrPct?: number;
  leaderInsuranceBundled?: boolean;
  vehicleId?: string;
}

export const INITIAL_PLATFORM_TICKETS: LivePlatformTicket[] = [
  {
    id: 'TP-2026-8492',
    createdAt: 'منذ 8 دقائق · 8 mins ago',
    type: 'DEAL_PASSPORT',
    customerName: 'م. أحمد محمود عبد الرحمن',
    customerPhone: '01092847165',
    branchId: 'BR-13',
    branchNameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)',
    branchNameEn: 'Katameya Flagship Hub — Cairo (4.8★)',
    summaryAr: 'DFSK E5 REEV 2027 · تثبيت سعر 1,294,900 ج.م · استبدال AUA (420 ألف) + تمويل IDB + تأمين Leader',
    summaryEn: 'DFSK E5 REEV 2027 · Price Lock 1,294,900 EGP · AUA Trade-In (420k) + IDB Rail + Leader Insurance',
    amountEgp: 1294900,
    status: 'LOCKED_ACTIVE',
    dbrPct: 41.2,
    leaderInsuranceBundled: true,
  },
  {
    id: 'TP-2026-8489',
    createdAt: 'منذ 22 دقيقة · 22 mins ago',
    type: 'DEAL_PASSPORT',
    customerName: 'د. سارة حسن الشافعي',
    customerPhone: '01228374619',
    branchId: 'BR-12',
    branchNameAr: 'معرض مول العرب — 6 أكتوبر (مسار VIP سريع)',
    branchNameEn: 'Mall of Arabia — 6th of October (VIP Fast-Track)',
    summaryAr: 'بيجو 5008 GT · عرض مرابحة ADIB (4.98%) + كاش باك 120,000 ج.م + تأمين Leader الشامل',
    summaryEn: 'Peugeot 5008 GT · ADIB 4.98% Murabaha Promo + 120k Cashback + Leader Insurance Cover',
    amountEgp: 2300000,
    status: 'PDI_IN_PROGRESS',
    dbrPct: 36.8,
    leaderInsuranceBundled: true,
  },
  {
    id: 'AUA-2026-512',
    createdAt: 'منذ 35 دقيقة · 35 mins ago',
    type: 'AUA_TRADE_IN',
    customerName: 'أ. كريم طارق المنشاوي',
    customerPhone: '01119482736',
    branchId: 'BR-07',
    branchNameAr: 'معرض AUA للمستعمل — مصطفى كامل، الإسكندرية',
    branchNameEn: 'AUA Used Cars — Mostafa Kamel, Alexandria',
    summaryAr: 'طلب تقييم واستبدال كيا سبورتاج 2020 لتمويل مقدم نيسان X-Trail e-POWER',
    summaryEn: 'Trade-in valuation for Kia Sportage 2020 to fund Nissan X-Trail e-POWER down payment',
    amountEgp: 1150000,
    status: 'ASSIGNED_SLA_15M',
  },
  {
    id: 'SRV-2026-309',
    createdAt: 'منذ ساعة · 1 hr ago',
    type: 'SERVICE_3S',
    customerName: 'م. هاني سمير عبد السيد',
    customerPhone: '01003948571',
    branchId: 'BR-09',
    branchNameAr: 'مركز نيسان الطارق 3S — محرم بك، الإسكندرية (4.5★)',
    branchNameEn: 'Nissan El Tarek 3S — Moharam Bek, Alexandria (4.5★)',
    summaryAr: 'حجز صيانة دورية 40,000 كم + تفعيل تقسيط صيانة بطاقة IDB/Mastercard المشتركة',
    summaryEn: '40,000 km periodic service booking + IDB/Mastercard 0% service installment perks',
    amountEgp: 8900,
    status: 'LOCKED_ACTIVE',
  },
];

export interface WhatsAppConciergeScenario {
  id: string;
  labelAr: string;
  labelEn: string;
  customerQueryAr: string;
  customerQueryEn: string;
  groundedResponseAr: string;
  groundedResponseEn: string;
  sourceIds: string[];
}

export const WHATSAPP_CONCIERGE_SCENARIOS: WhatsAppConciergeScenario[] = [
  {
    id: 'WA-01',
    labelAr: '1. سعر وتقسيط DFSK E5 REEV (فرانكو/عربي)',
    labelEn: '1. DFSK E5 REEV Price & Installment (Arabizi/Arabic)',
    customerQueryAr: 'bkm el DFSK E5 2027 w el ast kam fe el shahr? وهل هي كهرباء بالكامل ولا بنزين؟',
    customerQueryEn: 'bkm el DFSK E5 2027 w el ast kam fe el shahr? Is it full EV or petrol?',
    groundedResponseAr:
      'أهلاً بك في الطارق للسيارات (19850)! سعر DFSK E5 REEV موديل 2027 الرسمي الموحد هو 1,294,900 ج.م، وفئة E5 Plus بسعر 1,494,900 ج.م (شاملاً ضمان 7 سنوات/150,000 كم وصيانة مجانية 4 سنوات/60,000 كم). السيارة تعمل بنظام المدى الممتد (REEV): محرك كهربائي للقيادة مع مولد بنزين يمنحك مدى إجمالي 1,150 كم دون قلق الشحن. القسط الشهري يبدأ من 19,850 ج.م عبر بطاقة IDB/Mastercard أو مرابحة ADIB (4.98%).',
    groundedResponseEn:
      'Welcome to El Tarek Automotive (19850)! The official sticker price for DFSK E5 REEV MY2027 is 1,294,900 EGP, and E5 Plus is 1,494,900 EGP (including 7Y/150k km warranty & 4Y/60k km free maintenance). It uses REEV technology: 100% electric wheel drive plus an onboard petrol generator for 1,150 km total range with zero charging anxiety.',
    sourceIds: ['S-007', 'S-009', 'S-023', 'S-024'],
  },
  {
    id: 'WA-02',
    labelAr: '2. استبدال سيارة قديمة عبر AUA + مرابحة ADIB',
    labelEn: '2. AUA Used Car Trade-In + ADIB 4.98% Promo',
    customerQueryAr: 'عندي نيسان قشقاي 2020 عايز أبدلها بـ بيجو 5008 أو نيسان X-Trail، إيه خطوات الاستبدال؟',
    customerQueryEn: 'I want to trade in my 2020 Qashqai for a Peugeot 5008 or Nissan X-Trail. How does AUA trade-in work?',
    groundedResponseAr:
      'من خلال قسم السيارات المستعملة المعتمدة لدينا (AUA — الإسكندرية والقاهرة) نصدر لك قسيمة تقييم فورية تُخصم مباشرة كدفعة مقدمة من سعر السيارة الجديدة، مع إمكانية الاستفادة من عرض مرابحة مصرف أبوظبي الإسلامي ADIB (4.98% + كاش باك حتى 120,000 ج.م) وتأمين شامل عبر شركة Leader للتأمين.',
    groundedResponseEn:
      'Via our AUA Certified Pre-Owned division, we issue an instant trade-in equity voucher applied directly as your down payment, stackable with the ADIB 4.98% Murabaha promo (up to 120,000 EGP cashback) and comprehensive coverage via Leader Insurance.',
    sourceIds: ['S-017', 'S-021', 'S-025', 'S-027'],
  },
  {
    id: 'WA-03',
    labelAr: '3. كاش باك 1.135 مليون ج.م وحجز صيانة 3S',
    labelEn: '3. 1.135M EGP Cashback & 3S Service Booking',
    customerQueryAr: 'هل عرض الكاش باك لسه شغال؟ وازاي أحجز صيانة في مركز القطامية أو محرم بك؟',
    customerQueryEn: 'Is the 1.135M EGP cashback still active? And how do I book 3S service in Katameya or Moharam Bek?',
    groundedResponseAr:
      'نعم! حملة كاش باك الطارق تمنح قسائم استرداد نقدي تصل إلى 1,135,000 ج.م على الطرازات الفاخرة (مثل جيب جراند شيروكي L). ولحجز الصيانة في مركز القطامية DFSK (تقييم 4.8★) أو نيسان 3S محرم بك (4.5★)، يمكنك اختيار جدول الصيانة الشفاف وتقسيط الفاتورة بدون فوائد ببطاقة IDB/Mastercard.',
    groundedResponseEn:
      'Yes! El Tarek’s Cashback Campaign offers up to 1,135,000 EGP cashback on flagship SUVs. For 3S service at Katameya DFSK (4.8★) or Moharam Bek Nissan 3S (4.5★), book directly with published interval pricing and 0% service installments via IDB/Mastercard.',
    sourceIds: ['S-007', 'S-026', 'S-028', 'S-030'],
  },
  {
    id: 'WA-04',
    labelAr: '4. التحقق من الفروع الرسمية المعتمدة',
    labelEn: '4. Official Branch Verification',
    customerQueryAr: 'لقيت معرض في مدينة نصر اسمه طارق أوتوموتيف، هل ده تبعكم؟',
    customerQueryEn: 'I saw a showroom in Nasr City called Tarek Automotive. Is that affiliated with El Tarek (19850)?',
    groundedResponseAr:
      'تنبيه رسمي لحماية عملائنا: المعارض الموجودة في مدينة نصر التي تحمل أسماء مشابهة («طارق أوتوموتيف مدينة نصر» أو «الطارق أوتو») غير تابعة لمجموعة الطارق للسيارات (19850). فروعنا الرسمية في القاهرة الكبرى هي: مجمع القطامية، العجوزة، مول العرب 6 أكتوبر، والشيخ زايد فقط.',
    groundedResponseEn:
      'Official Customer Protection Notice: Nasr City showrooms with lookalike names ("Tarek Automotive Nasr City" / "El Tarek Auto") are NOT affiliated with El Tarek Automotive (19850). Our official Greater Cairo branches are strictly Katameya, Agouza, Mall of Arabia, and Sheikh Zayed.',
    sourceIds: ['S-003', 'S-033', 'S-036'],
  },
];

export interface SalesBattlecard {
  id: string;
  objectionAr: string;
  objectionEn: string;
  winningResponseAr: string;
  winningResponseEn: string;
}

export const SALES_BATTLECARDS: SalesBattlecard[] = [
  {
    id: 'BC-01 · REEV vs PHEV / ICE',
    objectionAr: 'سؤال العميل: «هل أحتاج إلى محطات شحن سريع على الطرق السريعة مع سيارة DFSK E5 REEV؟»',
    objectionEn: 'Customer Question: "Do I need highway fast-charging stations on long trips with the DFSK E5 REEV?"',
    winningResponseAr:
      'الإجابة الفنية: DFSK E5 تعمل بتقنية المدى الممتد (REEV)؛ العجلات تُدار كهربائياً بالكامل بعزم فوري 300 نيوتن.متر، بينما يقوم محرك البنزين 1.5L بشحن البطارية تلقائياً أثناء السير ليمنحك مدى 1,150 كم دون الحاجة للتوقف عند أي شاحن خارجي، مع توفير يتجاوز 240,000 ج.م في الوقود خلال 5 سنوات.',
    winningResponseEn:
      'Technical Answer: DFSK E5 uses REEV architecture—100% electric wheel drive (300 Nm instant torque) while the 1.5L engine acts as an onboard generator delivering 1,150 km combined range with zero highway charger dependency and 240k+ EGP 5-year fuel savings.',
  },
  {
    id: 'BC-02 · Official Price-Lock & 24-Pt PDI',
    objectionAr: 'سؤال العميل: «كيف أضمن ثبات سعر السيارة وجودة الفحص قبل الاستلام؟»',
    objectionEn: 'Customer Question: "How is my vehicle price protected and inspected prior to delivery?"',
    winningResponseAr:
      'الإجابة المعتمدة: بصفتنا الوكيل الحصري لـ DFSK والموزع الفائز بجائزة أفضل مبيعات نيسان مصر، نمنحك جواز TARIQ PASS الذي يثبت السعر الرسمي شاملاً الضريبة لمدة 72 ساعة، مع شهادة فحص رقمية من 24 نقطة (Digital PDI) ومسار استلام VIP في مجمع القطامية (4.8★).',
    winningResponseEn:
      'Official Guarantee: As the exclusive DFSK importer and Nissan Egypt’s #1 Total Sales winner, El Tarek issues a 72-hour Price-Lock Passport with zero overpricing, a 24-point Digital PDI certificate, and VIP Fast-Track handover at our 4.8★ Katameya hub.',
  },
  {
    id: 'BC-03 · Multi-Bank Financing & Trade-In',
    objectionAr: 'سؤال العميل: «كيف يمكنني خفض القسط الشهري ليتناسب مع دخلي الشهري؟»',
    objectionEn: 'Customer Question: "How can I lower my monthly installment to fit comfortably within my monthly income?"',
    winningResponseAr:
      'الإجابة التمويلية: حاسبة TARIQ PASS تدمج قيمة سيارتك المستعملة عبر AUA كدفعة مقدمة فورية، وتقارن آلياً بين 5 مسارات تمويل (بطاقة IDB، مرابحة ADIB 4.98%، فاليو، بنك الإمارات دبي الوطني 0%، والتأجير التمويلي للشركات عبر Incolease) للوصول لأقل قسط شهري ممكن.',
    winningResponseEn:
      'Financing Solution: Our Multi-Rail F&I Desk automatically applies your AUA trade-in equity to the down payment and compares 5 financing rails (IDB, ADIB 4.98%, valU, Emirates NBD 0%, and Incolease B2B) to achieve the lowest monthly payment.',
  },
];
