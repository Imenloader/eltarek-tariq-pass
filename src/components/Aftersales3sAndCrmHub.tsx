import React, { useState, useEffect } from 'react';
import {
  Wrench,
  CreditCard,
  ShieldCheck,
  MessageSquare,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  Send,
  FileText,
  Scale,
  Clock,
} from 'lucide-react';
import {
  TRANSPARENT_MAINTENANCE_MENUS,
  LivePlatformTicket,
  WHATSAPP_CONCIERGE_SCENARIOS,
  SALES_BATTLECARDS,
} from '../data/eltarekOperationsData';
import {
  evaluateServiceToSalesUpgrade,
  LostDemandSignal,
} from '../utils/enterpriseEngine';

interface Props {
  lang: 'ar' | 'en';
  tickets: LivePlatformTicket[];
  onCreateTicket: (ticket: LivePlatformTicket) => void;
  onUpdateTicketStatus: (
    ticketId: string,
    newStatus: LivePlatformTicket['status']
  ) => void;
  onUpgradeFromServiceToShowroom?: (auaEquityEgp: number, carLabel: string) => void;
  onLogLostDemand?: (signal: LostDemandSignal) => void;
}

export default function Aftersales3sAndCrmHub({
  lang,
  tickets,
  onCreateTicket,
  onUpdateTicketStatus,
  onUpgradeFromServiceToShowroom,
  onLogLostDemand,
}: Props) {
  const isAr = lang === 'ar';

  // 1. 3S Aftersales Booking & IDB Mastercard 0% Installment Desk + F-12 Mid-Week Yield
  const [selectedServiceCenter, setSelectedServiceCenter] = useState<string>('BR-13');
  const [selectedInterval, setSelectedInterval] = useState<string>('20,000 km');
  const [selectedDaySlot, setSelectedDaySlot] = useState<'midweek_vip' | 'weekend_peak'>('midweek_vip');
  const [useIdbCardInstallment, setUseIdbCardInstallment] = useState<boolean>(true);
  const [serviceCustomerName, setServiceCustomerName] = useState<string>('م. طارق عبد العزيز');
  const [serviceBookingCode, setServiceBookingCode] = useState<string | null>(null);

  // F-09: 3S Service-to-Sales High-Repair-Bill Intercept State
  const [repairVehicleLabel, setRepairVehicleLabel] = useState<string>('Nissan Qashqai 2019');
  const [repairVehicleMarketValue, setRepairVehicleMarketValue] = useState<number>(850000);
  const [majorRepairEstimateEgp, setMajorRepairEstimateEgp] = useState<number>(58000);
  const serviceToSalesEval = evaluateServiceToSalesUpgrade({
    currentVehicleLabel: repairVehicleLabel,
    currentVehicleYear: 2019,
    estimatedMarketValueEgp: repairVehicleMarketValue,
    repairEstimateEgp: majorRepairEstimateEgp,
    targetUpgradeVehiclePriceEgp: 1294900,
  });

  // F-14: Post-Service / Handover NPS & Google Review Guardian State
  const [npsScore, setNpsScore] = useState<number | null>(null);
  const [npsFeedbackNote, setNpsFeedbackNote] = useState<string>('');
  const [npsEscalatedCode, setNpsEscalatedCode] = useState<string | null>(null);

  const handleBook3sService = () => {
    const code = `SRV-2026-${Math.floor(100 + Math.random() * 900)}`;
    const row =
      TRANSPARENT_MAINTENANCE_MENUS.find((r) => r.intervalKm === selectedInterval) ||
      TRANSPARENT_MAINTENANCE_MENUS[1];
    const centerMap: Record<string, { ar: string; en: string; cost: number }> = {
      'BR-13': {
        ar: 'مركز خدمة DFSK الرئيسي — القطامية (4.8★)',
        en: 'Katameya DFSK 3S Flagship Service Center (4.8★)',
        cost: row.dfskReevCostEgp,
      },
      'BR-09': {
        ar: 'مركز نيسان الطارق المتكامل 3S — محرم بك الإسكندرية (4.5★)',
        en: 'Nissan El Tarek 3S Facility — Moharam Bek Alexandria (4.5★)',
        cost: row.nissan3sCostEgp,
      },
      'BR-10': {
        ar: 'مركز خدمة جيب المعتمد Stellantis — المكس الإسكندرية (4.2★)',
        en: 'Jeep El Tarek Authorized Service Center — Al-Max Alexandria (4.2★)',
        cost: row.jeepAlMaxCostEgp,
      },
    };
    const chosen = centerMap[selectedServiceCenter] || centerMap['BR-13'];

    onCreateTicket({
      id: code,
      createdAt: isAr ? 'الآن · حجز صيانة 3S' : 'Just now · 3S Service Desk',
      type: 'SERVICE_3S',
      customerName: serviceCustomerName,
      customerPhone: '01001985000',
      branchId: selectedServiceCenter,
      branchNameAr: chosen.ar,
      branchNameEn: chosen.en,
      summaryAr: `حجز صيانة دورية (${selectedInterval} · ${selectedDaySlot === 'midweek_vip' ? 'مسار منتصف الأسبوع VIP + فحص AUA مجاني' : 'موعد عطلة نهاية الأسبوع'}) · التكلفة المعتمدة: ${chosen.cost.toLocaleString()} ج.م ${useIdbCardInstallment ? '+ تقسيط 0% IDB' : ''}`,
      summaryEn: `Periodic 3S Maintenance (${selectedInterval} · ${selectedDaySlot === 'midweek_vip' ? 'Mid-Week VIP Fast-Track + Free AUA Appraisal' : 'Weekend Peak Slot'}) · Official Menu: ${chosen.cost.toLocaleString()} EGP ${useIdbCardInstallment ? '+ 0% IDB' : ''}`,
      amountEgp: chosen.cost,
      status: 'LOCKED_ACTIVE',
    });
    setServiceBookingCode(code);
  };

  const handleAcceptServiceToSalesUpgrade = () => {
    if (onLogLostDemand) {
      onLogLostDemand({
        id: `S2S-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: isAr ? 'الآن' : 'Just now',
        triggerType: 'HIGH_REPAIR_INTERCEPT',
        vehicleId: 'dfsk-e5-2027',
        vehicleNameAr: 'DFSK E5 REEV 2027 (ترقية من مركز الصيانة 3S)',
        vehicleNameEn: 'DFSK E5 REEV 2027 (3S Service-to-Sales Upgrade)',
        branchId: selectedServiceCenter,
        detailsAr: `تم تحويل فاتورة إصلاح بقيمة ${majorRepairEstimateEgp.toLocaleString('en-US')} ج.م لسيارة ${repairVehicleLabel} إلى استبدال AUA فوري بقيمة ${serviceToSalesEval.auaInstantBuyoutCreditEgp.toLocaleString('en-US')} ج.م.`,
        detailsEn: `Converted ${majorRepairEstimateEgp.toLocaleString('en-US')} EGP repair bill on ${repairVehicleLabel} into ${serviceToSalesEval.auaInstantBuyoutCreditEgp.toLocaleString('en-US')} EGP AUA trade-in credit.`,
        rescued: true,
      });
    }
    if (onUpgradeFromServiceToShowroom) {
      onUpgradeFromServiceToShowroom(
        serviceToSalesEval.auaInstantBuyoutCreditEgp,
        `${repairVehicleLabel} (3S Repair-Waived AUA Buyout)`
      );
    }
  };

  const handleSubmitNpsEscalation = () => {
    if (npsScore === null || npsScore >= 8) return;
    const code = `VOC-19850-${Math.floor(100 + Math.random() * 900)}`;
    onCreateTicket({
      id: code,
      createdAt: isAr ? 'الآن · تصعيد عاجل لجودة الخدمة' : 'Just now · Urgent VIP Quality Recovery',
      type: 'VOC_ESCALATION',
      customerName: serviceCustomerName,
      customerPhone: '01001985000',
      branchId: selectedServiceCenter,
      branchNameAr: 'مكتب مدير الجودة والخط الساخن 19850',
      branchNameEn: 'VIP Quality Recovery Desk — Hotline 19850',
      summaryAr: `تقييم خدمة (${npsScore}/10) — مطلوب تواصل عاجل خلال 15 دقيقة لمعالجة ملاحظة العميل: ${npsFeedbackNote || 'متابعة جودة الاستلام والصيانة'}`,
      summaryEn: `Service Rating (${npsScore}/10) — Urgent 15m manager callback requested: ${npsFeedbackNote || 'Service quality follow-up'}`,
      amountEgp: 0,
      status: 'ASSIGNED_SLA_15M',
    });
    setNpsEscalatedCode(code);
  };

  // 2. Grounded Egyptian-Arabic & Arabizi WhatsApp Concierge
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState<number>(0);
  const [customChatInput, setCustomChatInput] = useState<string>('');
  const buildDefaultChat = (ar: boolean): Array<{ sender: 'user' | 'bot'; text: string }> => [
    {
      sender: 'user',
      text: ar
        ? WHATSAPP_CONCIERGE_SCENARIOS[0].customerQueryAr
        : WHATSAPP_CONCIERGE_SCENARIOS[0].customerQueryEn,
    },
    {
      sender: 'bot',
      text: ar
        ? WHATSAPP_CONCIERGE_SCENARIOS[0].groundedResponseAr
        : WHATSAPP_CONCIERGE_SCENARIOS[0].groundedResponseEn,
    },
  ];
  const [chatHistory, setChatHistory] = useState<
    Array<{ sender: 'user' | 'bot'; text: string }>
  >(() => buildDefaultChat(isAr));

  // Keep the untouched default 2-message chat in sync with the active language
  useEffect(() => {
    setChatHistory((prev) => {
      if (prev.length !== 2) return prev;
      const isDefault = [true, false].some((ar) => {
        const d = buildDefaultChat(ar);
        return prev[0].text === d[0].text && prev[1].text === d[1].text;
      });
      return isDefault ? buildDefaultChat(isAr) : prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAr]);

  const handleSelectScenario = (idx: number) => {
    setSelectedScenarioIdx(idx);
    const sc = WHATSAPP_CONCIERGE_SCENARIOS[idx];
    setChatHistory((prev) => [
      ...prev,
      {
        sender: 'user',
        text: isAr ? sc.customerQueryAr : sc.customerQueryEn,
      },
      {
        sender: 'bot',
        text: isAr ? sc.groundedResponseAr : sc.groundedResponseEn,
      },
    ]);
  };

  const handleSendCustomQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customChatInput.trim();
    if (!q) return;

    const lower = q.toLowerCase();
    let replyAr =
      'أهلاً بك في خدمة عملاء الطارق (19850): سعر DFSK E5 REEV موديل 2027 الرسمي هو 1,294,900 ج.م، وفئة E5 Plus هو 1,494,900 ج.م شاملاً ضمان 7 سنوات/150,000 كم وصيانة مجانية 4 سنوات/60,000 كم. يمكنك تثبيت السعر فوراً عبر صالة العرض الرقمية.';
    let replyEn =
      'Welcome to El Tarek Customer Care (19850): DFSK E5 REEV MY2027 is 1,294,900 EGP and E5 Plus is 1,494,900 EGP including 7Y/150k km warranty and 4Y/60k km free maintenance. You can lock your official price immediately online.';

    if (lower.includes('jeep') || lower.includes('جيب') || lower.includes('كاش باك')) {
      replyAr =
        'عروض كاش باك الطارق: جيب جراند شيروكي L مشمولة بأعلى قسيمة كاش باك فوري بقيمة 1,135,000 ج.م، بالإضافة إلى صيانة معتمدة في مركز جيب الطارق بالمكس/القباري.';
      replyEn =
        'El Tarek Cashback Offers: Jeep Grand Cherokee L carries a 1,135,000 EGP official cashback voucher, backed by Stellantis authorized service at Al-Max Alexandria.';
    } else if (
      lower.includes('nissan') ||
      lower.includes('نيسان') ||
      lower.includes('صني') ||
      lower.includes('x-trail')
    ) {
      replyAr =
        'شركة الطارق هي الموزع المعتمد الفائز بجائزة أفضل إجمالي مبيعات نيسان مصر وتدير مركز نيسان 3S المتكامل في محرم بك بالإسكندرية (تقييم 4.5★).';
      replyEn =
        'El Tarek is Nissan Egypt’s "Best Performance in Total Sales" award winner operating the 4.5★ Moharam Bek 3S facility in Alexandria.';
    } else if (lower.includes('فرع') || lower.includes('مدينة نصر') || lower.includes('branch')) {
      replyAr =
        'تنبيه لعملائنا الكرام: فروعنا الرسمية في القاهرة الكبرى هي مجمع القطامية، العجوزة، مول العرب (6 أكتوبر)، والشيخ زايد فقط. الشركة غير تابعة لأي معارض أخرى تحمل أسماء مشابهة في مدينة نصر.';
      replyEn =
        'Customer Notice: Our official Greater Cairo locations are strictly Katameya, Agouza, Mall of Arabia, and Sheikh Zayed. Lookalike showrooms in Nasr City are not affiliated with El Tarek (19850).';
    }

    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text: q },
      { sender: 'bot', text: isAr ? replyAr : replyEn },
    ]);
    setCustomChatInput('');
  };

  // 3. PDPL Law 151/2020 & CPA Law 181/2018 Public Surface Compliance Shield (OPP-08 · S-005 · S-045 · S-046)
  const [showComplianceModal, setShowComplianceModal] = useState<boolean>(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Section 1: 3S Aftersales Transparent Maintenance Menus & IDB Mastercard Service Installments */}
      <section data-tour-id="tour-aftersales-3s" className="rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-emerald-400">
              {isAr
                ? 'مراكز الخدمة المعتمدة (3S) وجداول الصيانة الدورية الشفافة'
                : 'Authorized 3S Service Centers & Transparent Periodic Maintenance Menus'}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {isAr
                ? 'جداول الصيانة المعتمدة وحجز مراكز الخدمة (القطامية · محرم بك · المكس)'
                : 'Official Periodic Maintenance Pricing & 3S Workshop Booking'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {isAr
                ? 'استعرض أسعار وبنود الصيانة الدورية المعتمدة لجميع الموديلات، واستفد من الصيانة المجانية لمدة 4 سنوات / 60,000 كم على موديلات DFSK 2027، أو قسّط فاتورة الصيانة وقطع الغيار بدون فوائد عبر بطاقة الطارق × IDB × Mastercard.'
                : 'View transparent periodic service schedules, enjoy 4Y / 60,000 km free maintenance on MY2027 DFSK models, or split your service and spare parts bill at 0% interest with the El Tarek × IDB × Mastercard card.'}
            </p>
          </div>
          <div className="bg-[#0B0F17] p-3.5 rounded-xl border border-white/10 text-xs shrink-0">
            <div className="text-slate-400">
              {isAr ? 'ضمان المصنع الرسمي المعتمد' : 'Official Factory Warranty'}
            </div>
            <div className="text-base font-extrabold text-[#D4AF37] font-mono tabular-nums mt-0.5" dir="ltr">
              7 Years / 150,000 km
            </div>
          </div>
        </div>

        {/* Maintenance Schedule Table */}
        <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
          <table className="w-full text-start border-collapse text-xs min-w-[680px]">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 bg-[#0B0F17]">
                <th className="py-3 px-3 text-start">{isAr ? 'فترة الصيانة' : 'Interval'}</th>
                <th className="py-3 px-3 text-start">
                  {isAr ? 'DFSK E5 / E5 Plus (القطامية)' : 'DFSK REEV (Katameya Hub)'}
                </th>
                <th className="py-3 px-3 text-start">
                  {isAr ? 'نيسان 3S (محرم بك 4.5★)' : 'Nissan 3S (Moharam Bek 4.5★)'}
                </th>
                <th className="py-3 px-3 text-start">
                  {isAr ? 'جيب Stellantis (المكس 4.2★)' : 'Jeep Authorized (Al-Max 4.2★)'}
                </th>
                <th className="py-3 px-3 text-start">
                  {isAr ? 'البنود الفنية المشمولة' : 'Included Technical Operations'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {TRANSPARENT_MAINTENANCE_MENUS.map((row) => (
                <tr key={row.intervalKm} className="hover:bg-white/5">
                  <td className="py-3 px-3 font-mono font-bold text-white tabular-nums" dir="ltr">
                    <div>{row.intervalKm}</div>
                    <div className="text-[11px] text-slate-400">{row.intervalMonths}</div>
                  </td>
                  <td className="py-3 px-3 font-mono tabular-nums">
                    {row.freeUnder2027Offer ? (
                      <span className="text-emerald-400 font-bold">
                        {isAr ? '0 ج.م (مجانية لموديلات 2027)' : '0 EGP (Free MY2027 Offer)'}
                      </span>
                    ) : (
                      <span className="text-white" dir="ltr">
                        {row.dfskReevCostEgp.toLocaleString('en-US')} EGP
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-200 tabular-nums" dir="ltr">
                    {row.nissan3sCostEgp.toLocaleString('en-US')} EGP
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-200 tabular-nums" dir="ltr">
                    {row.jeepAlMaxCostEgp.toLocaleString('en-US')} EGP
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    {isAr ? row.operationsAr : row.operationsEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive 3S Service Bay Booking Bar */}
        <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3">
            <label className="block text-xs text-slate-400 mb-1.5">
              {isAr ? 'اسم العميل:' : 'Customer Name:'}
            </label>
            <input
              type="text"
              value={serviceCustomerName}
              onChange={(e) => setServiceCustomerName(e.target.value)}
              className="w-full min-h-[44px] rounded-lg bg-[#111726] border border-white/15 px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="md:col-span-4">
            <label className="block text-xs text-slate-400 mb-1.5">
              {isAr ? 'مركز الخدمة المعتمد 3S:' : 'Authorized 3S Service Facility:'}
            </label>
            <select
              value={selectedServiceCenter}
              onChange={(e) => setSelectedServiceCenter(e.target.value)}
              className="w-full min-h-[44px] rounded-lg bg-[#111726] border border-white/15 px-3 py-2 text-xs text-white"
            >
              <option value="BR-13">
                {isAr
                  ? 'مجمع القطامية — مركز خدمة DFSK الرئيسي (4.8★)'
                  : 'Katameya — DFSK Flagship Service Hub (4.8★)'}
              </option>
              <option value="BR-09">
                {isAr
                  ? 'محرم بك الإسكندرية — مركز نيسان الطارق 3S (4.5★)'
                  : 'Moharam Bek Alexandria — Nissan El Tarek 3S (4.5★)'}
              </option>
              <option value="BR-10">
                {isAr
                  ? 'المكس الإسكندرية — مركز خدمة جيب Stellantis (4.2★)'
                  : 'Al-Max Alexandria — Jeep Stellantis Service (4.2★)'}
              </option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-slate-400 mb-1.5">
              {isAr ? 'فترة الصيانة:' : 'Service Interval:'}
            </label>
            <select
              value={selectedInterval}
              onChange={(e) => setSelectedInterval(e.target.value)}
              className="w-full min-h-[44px] rounded-lg bg-[#111726] border border-white/15 px-3 py-2 text-xs text-white font-mono"
            >
              {TRANSPARENT_MAINTENANCE_MENUS.map((r) => (
                <option key={r.intervalKm} value={r.intervalKm}>
                  {r.intervalKm}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <button
              type="button"
              onClick={handleBook3sService}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B0F17] font-extrabold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Wrench className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'تأكيد حجز الصيانة 3S' : 'Book 3S Service Bay'}</span>
            </button>
          </div>
        </div>

        {/* F-12: Dynamic Mid-Week 3S VIP Bay Yield Incentives */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <button
            type="button"
            onClick={() => setSelectedDaySlot('midweek_vip')}
            className={`p-3.5 rounded-xl border text-start transition cursor-pointer ${
              selectedDaySlot === 'midweek_vip'
                ? 'border-emerald-400 bg-emerald-950/30'
                : 'border-white/10 bg-[#0B0F17] hover:border-white/25'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-extrabold text-emerald-300">
                {isAr
                  ? 'مسار منتصف الأسبوع VIP (الثلاثاء / الأربعاء)'
                  : 'Mid-Week VIP Fast-Track (Tue / Wed)'}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                {isAr ? 'مزايا مجانية' : 'VIP PERKS'}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              {isAr
                ? 'استلام أسرع بدون انتظار + تقييم مجاني لسيارتك عبر AUA + خصم 10% على الكماليات.'
                : 'Zero-wait bay priority + complimentary AUA car valuation + 10% accessories credit.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedDaySlot('weekend_peak')}
            className={`p-3.5 rounded-xl border text-start transition cursor-pointer ${
              selectedDaySlot === 'weekend_peak'
                ? 'border-[#D4AF37] bg-[#182238]'
                : 'border-white/10 bg-[#0B0F17] hover:border-white/25'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-white">
                {isAr
                  ? 'مواعيد نهاية الأسبوع (الخميس / السبت)'
                  : 'Weekend Peak Slots (Thu / Sat)'}
              </span>
              <span className="text-[10px] font-mono text-amber-300">
                {isAr ? 'إقبال مرتفع' : 'High Demand'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              {isAr
                ? 'مواعيد قياسية حسب أولوية الحجز المسبق في فروع القطامية ومحرم بك والمكس.'
                : 'Standard scheduled slots across Katameya, Moharam Bek, and Al-Max 3S centers.'}
            </p>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={useIdbCardInstallment}
              onChange={(e) => setUseIdbCardInstallment(e.target.checked)}
              className="accent-[#D4AF37] w-4 h-4 shrink-0"
            />
            <CreditCard className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>
              {isAr
                ? 'تفعيل تقسيط الصيانة وقطع الغيار بدون فوائد عبر بطاقة الطارق × بنك التنمية الصناعية IDB × Mastercard'
                : 'Enable 0% Maintenance & Spare Parts Installments via El Tarek × IDB × Mastercard Card'}
            </span>
          </label>

          {serviceBookingCode && (
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              {isAr
                ? `تم إصدار تذكرة الصيانة (${serviceBookingCode}) بنجاح!`
                : `Service Ticket (${serviceBookingCode}) confirmed!`}
            </span>
          )}
        </div>

        {/* F-09: 3S "Service-to-Sales" High-Repair-Bill Intercept Calculator */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0F17] border border-[#16A3AF]/40 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold text-[#16A3AF]">
                {isAr
                  ? 'حاسبة ذكية: هل إصلاح سيارتك الحالية أوفر أم استبدالها بسيارة جديدة بضمان 7 سنوات؟'
                  : 'Smart Repair-vs-Upgrade Advisor: Should You Pay a Major Repair Bill or Trade In?'}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {isAr
                  ? 'إذا تجاوزت مقايسة الإصلاح خارج الضمان 35,000 ج.م، نوفر لك خيار الاستبدال الفوري عبر AUA دون دفع فاتورة الإصلاح.'
                  : 'When an out-of-warranty repair exceeds 35,000 EGP, AUA buys your car as-is toward a 7-year-warranty DFSK E5 REEV.'}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#D4AF37]" dir="ltr">
              Repair: {majorRepairEstimateEgp.toLocaleString('en-US')} EGP
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                {isAr ? 'سيارتك الحالية:' : 'Your Current Car:'}
              </label>
              <select
                value={repairVehicleLabel}
                onChange={(e) => {
                  const val = e.target.value;
                  setRepairVehicleLabel(val);
                  if (val.includes('Sunny')) setRepairVehicleMarketValue(620000);
                  else if (val.includes('Qashqai')) setRepairVehicleMarketValue(850000);
                  else setRepairVehicleMarketValue(980000);
                }}
                className="w-full min-h-[40px] rounded-lg bg-[#111726] border border-white/15 px-3 py-1.5 text-xs text-white"
              >
                <option value="Nissan Qashqai 2019">Nissan Qashqai 2019 (~850k EGP)</option>
                <option value="Hyundai Tucson 2019">Hyundai Tucson 2019 (~980k EGP)</option>
                <option value="Nissan Sunny 2020">Nissan Sunny 2020 (~620k EGP)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <div className="flex justify-between text-[11px] mb-1.5">
                <span className="text-slate-300">
                  {isAr ? 'مقايسة الإصلاح / العمرة المتوقعة:' : 'Estimated Major Repair Bill:'}
                </span>
                <span className="font-mono font-bold text-amber-300" dir="ltr">
                  {majorRepairEstimateEgp.toLocaleString('en-US')} EGP ({serviceToSalesEval.repairToValuePct}% of car value)
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={140000}
                step={5000}
                value={majorRepairEstimateEgp}
                onChange={(e) => setMajorRepairEstimateEgp(Number(e.target.value))}
                aria-label={isAr ? 'قيمة مقايسة الإصلاح' : 'Estimated major repair bill'}
                className="w-full h-2 accent-[#16A3AF] cursor-pointer"
              />
            </div>
          </div>

          {serviceToSalesEval.shouldTriggerIntercept ? (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold text-emerald-300">
                  {isAr ? serviceToSalesEval.headlineAr : serviceToSalesEval.headlineEn}
                </div>
                <div className="text-[11px] font-mono text-slate-200" dir="ltr">
                  AUA Buyout Credit: {serviceToSalesEval.auaInstantBuyoutCreditEgp.toLocaleString('en-US')} EGP ·
                  Waived Repair: +{serviceToSalesEval.waivedRepairSavingsEgp.toLocaleString('en-US')} EGP ·
                  Est. New Car Installment: ~{serviceToSalesEval.estimatedUpgradeMonthly60mEgp.toLocaleString('en-US')} EGP/mo
                </div>
              </div>
              <button
                type="button"
                onClick={handleAcceptServiceToSalesUpgrade}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B0F17] font-extrabold text-xs shrink-0 transition cursor-pointer"
              >
                {isAr
                  ? 'استبدل سيارتك الآن ووفر تكلفة الإصلاح ←'
                  : 'Trade In Now & Waive Repair Bill →'}
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-400">
              {isAr ? serviceToSalesEval.headlineAr : serviceToSalesEval.headlineEn}
            </div>
          )}
        </div>
      </section>

      {/* Section 2: WhatsApp Customer Concierge + Live 19850 Request Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left (6 cols): WhatsApp Customer Concierge */}
        <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <h3 className="text-base font-bold text-white">
                  {isAr
                    ? 'المساعد الفوري لعملاء الطارق (عربي وفرانكو)'
                    : 'Instant Customer Deal Concierge (Arabic & Arabizi)'}
                </h3>
                <p className="text-xs text-slate-400">
                  {isAr
                    ? 'رد فوري بالأسعار الرسمية وأنظمة التقسيط وعناوين الفروع المعتمدة'
                    : 'Instant answers on official prices, installment plans & branch locations'}
                </p>
              </div>
            </div>
          </div>

          {/* Preset Customer Query Scenarios */}
          <div className="flex flex-wrap gap-1.5">
            {WHATSAPP_CONCIERGE_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(idx)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  selectedScenarioIdx === idx
                    ? 'bg-emerald-500 text-[#0B0F17] font-bold'
                    : 'bg-[#0B0F17] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {isAr ? sc.labelAr : sc.labelEn}
              </button>
            ))}
          </div>

          {/* Chat Transcript Window */}
          <div className="bg-[#0B0F17] border border-white/10 rounded-xl p-4 h-72 overflow-y-auto space-y-3">
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#1A2438] text-white border border-white/10'
                      : 'bg-emerald-950/50 text-emerald-100 border border-emerald-500/30'
                  }`}
                >
                  <div>{msg.text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setChatHistory(buildDefaultChat(isAr));
                setCustomChatInput('');
              }}
              className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer"
            >
              {isAr ? 'إعادة ضبط المحادثة' : 'Reset chat'}
            </button>
          </div>

          <form onSubmit={handleSendCustomQuery} className="flex gap-2">
            <input
              type="text"
              aria-label={isAr ? 'رسالة واتساب' : 'WhatsApp chat message'}
              value={customChatInput}
              onChange={(e) => setCustomChatInput(e.target.value)}
              placeholder={
                isAr
                  ? 'اسأل عن سعر DFSK E5 أو كاش باك جيب أو فروع القاهرة والإسكندرية...'
                  : 'Ask about DFSK E5 price, Jeep cashback, Nissan 3S, or official branches...'
              }
              className="flex-1 min-h-[44px] rounded-xl bg-[#0B0F17] border border-white/15 px-3.5 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B0F17] font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isAr ? 'إرسال' : 'Send'}</span>
            </button>
          </form>
        </div>

        {/* Right (6 cols): Live 19850 Request Queue & Official Price Guarantee */}
        <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <h3 className="text-base font-bold text-white">
                  {isAr
                    ? 'متابعة الحجوزات وطلبات الصيانة والاستبدال (19850)'
                    : 'Live Bookings, Trade-In & 3S Service Tracker (19850)'}
                </h3>
                <p className="text-xs text-slate-400">
                  {isAr
                    ? `إجمالي الطلبات المسجلة حالياً: ${tickets.length} طلبات نشطة`
                    : `Total Active Requests: ${tickets.length} active bookings`}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pe-1">
            {tickets.map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-[#D4AF37]" dir="ltr">
                      {t.id}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-slate-400 font-mono text-[11px]">
                      {t.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={t.status}
                      onChange={(e) =>
                        onUpdateTicketStatus(
                          t.id,
                          e.target.value as LivePlatformTicket['status']
                        )
                      }
                      aria-label={isAr ? `حالة الطلب ${t.id}` : `Status for ${t.id}`}
                      className="min-h-[34px] rounded-lg bg-[#111726] border border-white/15 px-2.5 py-1 text-[11px] font-mono text-emerald-400"
                    >
                      <option value="LOCKED_ACTIVE">LOCKED_ACTIVE</option>
                      <option value="ASSIGNED_SLA_15M">ASSIGNED_SLA_15M</option>
                      <option value="PDI_IN_PROGRESS">PDI_IN_PROGRESS</option>
                      <option value="RESOLVED">RESOLVED</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs font-semibold text-white">
                  {isAr ? t.summaryAr : t.summaryEn}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span>{isAr ? t.branchNameAr : t.branchNameEn}</span>
                  {t.amountEgp > 0 && (
                    <span className="text-white font-mono font-bold tabular-nums" dir="ltr">
                      {t.amountEgp.toLocaleString('en-US')} EGP
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Official Price Guarantee Notice */}
          <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-[#D4AF37]/30 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#D4AF37] flex items-center gap-1.5">
                <Scale className="w-4 h-4 shrink-0" />
                {isAr
                  ? 'ضمان السعر الرسمي الموحد في جميع الفروع والموزعين المعتمدين'
                  : 'Official Unified Price Guarantee Across All Showrooms & Sub-Dealers'}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr
                ? 'تلتزم شركة الطارق للسيارات بتطبيق السعر الرسمي الموحد شاملاً الضريبة في جميع فروعها المباشرة ولدى الموزعين المعتمدين، دون أي رسوم إضافية أو أوفر برايس.'
                : 'El Tarek Automotive guarantees the official tax-inclusive sticker price across all direct showrooms and authorized sub-dealers with zero hidden markups.'}
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Customer FAQ & Official Consumer Protection Terms */}
      <section className="rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <div className="text-xs font-semibold text-[#D4AF37]">
              {isAr
                ? 'الأسئلة الشائعة وضمانات حماية المستهلك والخصوصية'
                : 'Frequently Asked Questions & Consumer Protection Guarantees'}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
              {isAr
                ? 'إجابات موثقة حول تقنية REEV الهجينة، وضمان السعر، وشروط الحجز الرسمية'
                : 'Verified Answers on REEV Hybrid Technology, Price Protection & Official Terms'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowComplianceModal((prev) => !prev)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0B0F17] border border-white/15 hover:border-[#D4AF37] text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#D4AF37]" />
            <span>
              {isAr
                ? 'عرض شروط الحجز وسياسة الخصوصية الرسمية'
                : 'View Official Booking Terms & Privacy Policy'}
            </span>
          </button>
        </div>

        {showComplianceModal && (
          <div className="p-4 sm:p-5 rounded-xl bg-[#0B0F17] border border-[#D4AF37]/40 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#D4AF37]">
                {isAr
                  ? 'الشروط والأحكام الرسمية المتوافقة مع قانون حماية المستهلك 181/2018 وقانون حماية البيانات 151/2020'
                  : 'Official Terms & Privacy Notice Compliant with CPA Law 181/2018 & PDPL Law 151/2020'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-lg bg-[#111726] border border-white/10">
                <div className="font-bold text-white mb-1">
                  {isAr
                    ? '1. شروط الحجز والإفصاح السعري (قانون حماية المستهلك رقم 181 لسنة 2018)'
                    : '1. Price Disclosure & Booking Terms (Consumer Protection Law 181/2018)'}
                </div>
                <p>
                  {isAr
                    ? 'جميع الأسعار المعلنة عبر منصة الطارق شاملة ضريبة القيمة المضافة والرسوم المقررة قانوناً. يُحظر تحصيل أي مبالغ إضافية خارج الفاتورة الرسمية (Zero Overprice). يتم تسليم السيارة مرفقة بشهادة فحص ما قبل التسليم (24-Point PDI) موقعة رقمياً.'
                    : 'All prices published via El Tarek are tax-inclusive and protected against unbilled surcharges (Zero Overprice) per CPA Law 181/2018. Every vehicle handover includes a signed 24-point Digital PDI certificate.'}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#111726] border border-white/10">
                <div className="font-bold text-white mb-1">
                  {isAr
                    ? '2. إشعار الخصوصية وحماية البيانات (قانون 151 لسنة 2020)'
                    : '2. Data Privacy Notice (PDPL Law 151/2020)'}
                </div>
                <p>
                  {isAr
                    ? 'تلتزم شركة الطارق للسيارات بحماية البيانات الشخصية للعملاء وعدم مشاركة بيانات الائتمان أو التقييم إلا بموافقة صريحة ومحددة الغرض مع الكيانات المرخصة من الهيئة العامة للرقابة المالية (شركة Leader للوساطة التأمينية قيد رقم 71، شركة Incolease، والبنوك الشريكة).'
                    : 'El Tarek Automotive processes personal data strictly under explicit, purpose-bound consent per PDPL Law 151/2020. Financial and insurance data is shared solely with FRA-licensed partner entities.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Sales Rep Battlecards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SALES_BATTLECARDS.map((card) => (
            <div
              key={card.id}
              className="p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2"
            >
              <div className="text-[11px] font-mono text-[#D4AF37]">{card.id}</div>
              <div className="text-xs font-bold text-white">
                {isAr ? card.objectionAr : card.objectionEn}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isAr ? card.winningResponseAr : card.winningResponseEn}
              </p>
            </div>
          ))}
        </div>

        {/* F-14: Post-Service & Handover Satisfaction Rating (Google Review vs. Instant 19850 VIP Recovery) */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-white">
                {isAr
                  ? 'قيّم تجربتك في مركز الخدمة أو استلام سيارتك (1 إلى 10)'
                  : 'Rate Your 3S Service or Handover Experience (1 to 10)'}
              </h4>
              <p className="text-xs text-slate-400">
                {isAr
                  ? 'رأيك يهمنا لضمان أعلى معايير الجودة في جميع فروع الطارق (19850).'
                  : 'Your instant feedback helps us guarantee 5-star service across every El Tarek branch.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  aria-pressed={npsScore === num}
                  onClick={() => {
                    setNpsScore(num);
                    setNpsEscalatedCode(null);
                  }}
                  className={`w-8 h-8 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                    npsScore === num
                      ? num >= 9
                        ? 'bg-emerald-500 text-[#0B0F17]'
                        : num >= 7
                        ? 'bg-[#D4AF37] text-[#0B0F17]'
                        : 'bg-rose-500 text-white'
                      : 'bg-[#111726] border border-white/10 text-slate-300 hover:border-white/30'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {npsScore !== null && npsScore >= 9 && (
            <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-emerald-200 font-semibold">
                {isAr
                  ? 'شكراً لثقتك الغالية بنا! يسعدنا مشاركة تقييمك الإيجابي على خرائط Google للفرع.'
                  : 'Thank you for your 5-star trust! Share your experience directly on our official Google Maps page.'}
              </span>
              <a
                href="https://www.google.com/maps/search/El+Tarek+Automotive+Egypt"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-emerald-500 text-[#0B0F17] font-extrabold hover:bg-emerald-400 transition"
              >
                {isAr ? 'مشاركة التقييم على Google Maps ★' : 'Share Review on Google Maps ★'}
              </a>
            </div>
          )}

          {npsScore !== null && npsScore <= 7 && (
            <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/40 space-y-2.5 text-xs">
              <div className="font-bold text-rose-200">
                {isAr
                  ? 'نعتذر عن أي تقصير! اكتب ملاحظتك وسيتواصل معك مدير الجودة في 19850 خلال 15 دقيقة لحلها فوراً:'
                  : 'We apologize for any inconvenience! Share a note and our 19850 Quality Manager will call you within 15 minutes:'}
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={npsFeedbackNote}
                  onChange={(e) => setNpsFeedbackNote(e.target.value)}
                  placeholder={isAr ? 'اكتب تفاصيل ملاحظتك هنا...' : 'Write your feedback here...'}
                  className="flex-1 min-h-[40px] rounded-lg bg-[#111726] border border-white/15 px-3 py-1.5 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={handleSubmitNpsEscalation}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#AE383C] hover:bg-[#942d31] text-white font-bold text-xs cursor-pointer shrink-0"
                >
                  {isAr ? 'تصعيد فوري لمدير الجودة 19850' : 'Request 15-Min VIP Manager Callback'}
                </button>
              </div>
              {npsEscalatedCode && (
                <div className="text-emerald-300 font-bold">
                  {isAr
                    ? `✓ تم فتح تذكرة أولوية قصوى (${npsEscalatedCode}) وتوجيهها لمدير الجودة فوراً.`
                    : `✓ Priority escalation (${npsEscalatedCode}) dispatched to the Quality Manager.`}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
