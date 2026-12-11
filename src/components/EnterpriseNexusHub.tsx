import React, { useState, useMemo, useEffect } from 'react';
import {
  Activity,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock,
  Cpu,
  Edit3,
  FileCheck2,
  Layers,
  MessageSquare,
  Radar,
  RotateCcw,
  Save,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  XCircle,
} from 'lucide-react';
import { VehicleModel } from '../data/eltarekIntelligence';
import { LivePlatformTicket } from '../data/eltarekOperationsData';
import {
  BranchAttachAnomaly,
  LostDemandSignal,
  OperationalAgentProposal,
  UnifiedDealJacket,
  UtmAttributionContext,
} from '../utils/enterpriseEngine';

export type NexusSubTab = 'command' | 'agents' | 'jackets_sla' | 'catalog_cms';

interface EnterpriseNexusHubProps {
  lang: 'ar' | 'en';
  externalSubTab?: NexusSubTab;
  vehiclesCatalog: VehicleModel[];
  tickets: LivePlatformTicket[];
  dealJackets: UnifiedDealJacket[];
  lostDemandSignals: LostDemandSignal[];
  branchAnomalies: BranchAttachAnomaly[];
  agentProposals: OperationalAgentProposal[];
  approvedAgentIds: string[];
  dismissedAgentIds: string[];
  utmContext: UtmAttributionContext;
  onChangeUtmContext: (next: UtmAttributionContext) => void;
  onApproveAgentAction: (proposal: OperationalAgentProposal) => void;
  onDismissAgentAction: (proposalId: string) => void;
  onToggleDealTrack: (
    ticketId: string,
    track: keyof UnifiedDealJacket['tracks']
  ) => void;
  onUpdateDealDisposition: (
    ticketId: string,
    disposition: UnifiedDealJacket['disposition']
  ) => void;
  onClaimSlaTicket: (ticketId: string) => void;
  onUpdateVehicleCatalogItem: (
    vehicleId: string,
    updates: {
      officialPriceEgp: number;
      cashbackPromoEgp: number;
      primaryStockUnits: number;
    }
  ) => void;
  onResetCatalogOverrides: () => void;
}

const COMPETITOR_PROMO_SENTINEL = [
  {
    id: 'COMP-01',
    competitorAr: 'أبو غالي موتورز — Geely Starray / Okavango',
    competitorEn: 'Abou Ghaly Motors — Geely Starray / Okavango',
    promoAr: 'عرض تقسيط حتى 6 سنوات بدون مصاريف إدارية لفترة محدودة',
    promoEn: '6-year installment promo with waived admin fees (limited campaign)',
    counterActionAr: 'رد الطارق الموصى به: إبراز صيانة DFSK E5 المجانية 4 سنوات + وفر الوقود 240 ألف ج.م + مرابحة ADIB 4.98%',
    counterActionEn: 'Recommended Counter: Highlight DFSK E5 4Y Free Maintenance + 240k EGP Fuel Savings + ADIB 4.98% Murabaha',
    threatLevel: 'HIGH' as const,
  },
  {
    id: 'COMP-02',
    competitorAr: 'المنصور للسيارات — MG HS / RX5 Plus',
    competitorEn: 'Al Mansour Automotive — MG HS / RX5 Plus',
    promoAr: 'خصم كاش 40,000 ج.م مع ضمان 6 سنوات/150 ألف كم',
    promoEn: '40,000 EGP cash rebate + 6Y / 150,000 km warranty push',
    counterActionAr: 'رد الطارق الموصى به: تفعيل قسيمة استبدال AUA الفورية + ضمان DFSK الأطول 7 سنوات/150 ألف كم + جواز السعر المثبت 72 ساعة',
    counterActionEn: 'Recommended Counter: Activate Instant AUA Trade-In Voucher + Superior 7Y DFSK Warranty + 72h Price-Lock',
    threatLevel: 'MEDIUM' as const,
  },
  {
    id: 'COMP-03',
    competitorAr: 'غبور أوتو (GB Auto) — Chery Tiggo 8 Pro',
    competitorEn: 'GB Auto — Chery Tiggo 8 Pro 7-Seater',
    promoAr: 'حملة تمويل مشترك مع Drive Finance للمستعمل والجديد',
    promoEn: 'Joint Drive Finance push across new and used 7-seaters',
    counterActionAr: 'رد الطارق الموصى به: تفوق المدى الكهربائي REEV (1,150 كم) + 5 مسارات بنكية (IDB / valU بدون حظر بيع / Incolease)',
    counterActionEn: 'Recommended Counter: Push REEV 1,150 km range superiority + 5-bank rails (IDB / valU No Sales Ban / Incolease)',
    threatLevel: 'MEDIUM' as const,
  },
];

const UTM_CAMPAIGN_ROWS = [
  {
    source: 'meta_ads_egypt',
    campaign: 'dfsk_e5_reev_zero_markup_2027',
    leads: 184,
    lockedPassports: 46,
    deliveries: 19,
    cplEgp: 145,
    costPerPassportEgp: 580,
    roasMultiple: '14.2x',
  },
  {
    source: 'google_search',
    campaign: 'eltarek_jeep_cashback_1135k',
    leads: 92,
    lockedPassports: 21,
    deliveries: 8,
    cplEgp: 260,
    costPerPassportEgp: 1140,
    roasMultiple: '19.8x',
  },
  {
    source: 'tiktok_reels',
    campaign: '5yr_tco_comparator_challenge',
    leads: 215,
    lockedPassports: 38,
    deliveries: 12,
    cplEgp: 110,
    costPerPassportEgp: 622,
    roasMultiple: '11.4x',
  },
  {
    source: 'whatsapp_3s_crm',
    campaign: 'aua_zero_cash_upgrade_wave',
    leads: 64,
    lockedPassports: 29,
    deliveries: 14,
    cplEgp: 35,
    costPerPassportEgp: 77,
    roasMultiple: '42.6x',
  },
];

export const EnterpriseNexusHub: React.FC<EnterpriseNexusHubProps> = ({
  lang,
  externalSubTab,
  vehiclesCatalog,
  tickets,
  dealJackets,
  lostDemandSignals,
  branchAnomalies,
  agentProposals,
  approvedAgentIds,
  dismissedAgentIds,
  utmContext,
  onChangeUtmContext,
  onApproveAgentAction,
  onDismissAgentAction,
  onToggleDealTrack,
  onUpdateDealDisposition,
  onClaimSlaTicket,
  onUpdateVehicleCatalogItem,
  onResetCatalogOverrides,
}) => {
  const isAr = lang === 'ar';
  const [activeSubTab, setActiveSubTab] = useState<NexusSubTab>('command');
  useEffect(() => {
    if (externalSubTab) setActiveSubTab(externalSubTab);
  }, [externalSubTab]);
  const [whatsappPreviewTicketId, setWhatsappPreviewTicketId] = useState<string | null>(null);

  // CMS local draft state per vehicle
  const [cmsDrafts, setCmsDrafts] = useState<
    Record<string, { price: number; cashback: number; stock: number }>
  >({});
  const [cmsSavedId, setCmsSavedId] = useState<string | null>(null);

  const getDraft = (v: VehicleModel) => {
    const existing = cmsDrafts[v.id];
    if (existing) return existing;
    return {
      price: v.officialPriceEgp,
      cashback: v.cashbackPromoEgp,
      stock: v.branchStockSimulated[0]?.availableUnits ?? 3,
    };
  };

  const setDraftField = (
    v: VehicleModel,
    field: 'price' | 'cashback' | 'stock',
    value: number
  ) => {
    const current = getDraft(v);
    setCmsDrafts((prev) => ({
      ...prev,
      [v.id]: { ...current, [field]: Math.max(0, value) },
    }));
  };

  const handleSaveCmsRow = (v: VehicleModel) => {
    const d = getDraft(v);
    onUpdateVehicleCatalogItem(v.id, {
      officialPriceEgp: d.price,
      cashbackPromoEgp: d.cashback,
      primaryStockUnits: d.stock,
    });
    setCmsSavedId(v.id);
    window.setTimeout(() => {
      setCmsSavedId((prev) => (prev === v.id ? null : prev));
    }, 2500);
  };

  // Live aggregated executive KPIs
  const liveKpis = useMemo(() => {
    const totalPipelineEgp = dealJackets.reduce((s, d) => s + d.amountEgp, 0);
    const avgGroupAttachPct =
      dealJackets.length > 0
        ? Math.round(
            (dealJackets.reduce((s, d) => {
              const count =
                (d.tracks.auaTradeInVerified ? 1 : 0) +
                (d.tracks.leaderInsuranceBound ? 1 : 0) +
                (d.tracks.fiBankApproved ? 1 : 0);
              return s + count / 3;
            }, 0) /
              dealJackets.length) *
              100
          )
        : 0;
    const pendingAgentsCount = agentProposals.filter(
      (p) => !approvedAgentIds.includes(p.id) && !dismissedAgentIds.includes(p.id)
    ).length;
    const rescuedCount = lostDemandSignals.filter((s) => s.rescued).length;
    return {
      totalPipelineEgp,
      avgGroupAttachPct,
      pendingAgentsCount,
      rescuedCount,
    };
  }, [dealJackets, agentProposals, approvedAgentIds, dismissedAgentIds, lostDemandSignals]);

  const SUBTABS: Array<{
    id: NexusSubTab;
    ar: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }> = [
    {
      id: 'command',
      ar: 'القيادة والرادار (UTM · الفروع · المنافسين)',
      en: 'Command, UTM & Anomaly Radar',
      icon: Radar,
    },
    {
      id: 'agents',
      ar: 'وكلاء الذكاء التشغيلي (6 AI Agents)',
      en: '6 Operational AI Agents (HITL)',
      icon: Bot,
      badge: `${liveKpis.pendingAgentsCount}`,
    },
    {
      id: 'jackets_sla',
      ar: 'ملفات الصفقات الموحدة وطابور 19850',
      en: 'Unified Deal Jackets & 19850 SLA',
      icon: Layers,
      badge: `${dealJackets.length}`,
    },
    {
      id: 'catalog_cms',
      ar: 'إدارة الأسعار والمخزون والعروض (Live CMS)',
      en: 'Live Pricing, Promo & Stock CMS',
      icon: Edit3,
    },
  ];

  return (
    <div data-tour-id="tour-nexus-ops" className="space-y-6">
      {/* ENTERPRISE NEXUS HEADER */}
      <section className="rounded-2xl border border-[#D4AF37]/40 bg-[#111726] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold text-[#D4AF37] flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#16A3AF]" />
              <span>
                {isAr
                  ? 'EL TAREK NEXUS · مركز القيادة التشغيلية ووكلاء الذكاء الاصطناعي للمجموعة'
                  : 'EL TAREK NEXUS · Enterprise Operations & Multi-Subsidiary Intelligence Engine'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              {isAr
                ? 'نظام تشغيل المبيعات والتمويل والاستبدال والـ 3S (منظور الإدارة والعمليات فقط)'
                : 'Group Operating System: Sales, 5-Bank F&I, AUA, Leader #71 & 3S Aftersales'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {isAr
                ? 'لوحة تحكم حية متصلة لحظياً بصالة عرض العملاء: أي تعديل في الأسعار أو الكاش باك أو موافقة على مقترحات الوكلاء الستة أو تحديث لملفات الصفقات ينعكس فوراً في التطبيق.'
                : 'Live internal operations console synchronized in real time with the customer showroom: pricing CMS edits, 6 AI agent HITL approvals, and deal-jacket sign-offs propagate instantaneously.'}
            </p>
          </div>

          {/* 4 Executive Summary KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0 text-xs">
            <div className="p-3 rounded-xl bg-[#0B0F17] border border-white/10">
              <div className="text-slate-400">
                {isAr ? 'حجم صفقات الطابور' : 'Active Pipeline'}
              </div>
              <div className="text-sm sm:text-base font-mono font-extrabold text-[#D4AF37] mt-0.5 tabular-nums" dir="ltr">
                {(liveKpis.totalPipelineEgp / 1_000_000).toFixed(2)}M EGP
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#0B0F17] border border-white/10">
              <div className="text-slate-400">
                {isAr ? 'معدل ربط شركات المجموعة' : 'Group Attach Rate'}
              </div>
              <div className="text-sm sm:text-base font-mono font-extrabold text-emerald-400 mt-0.5 tabular-nums" dir="ltr">
                {liveKpis.avgGroupAttachPct}%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#0B0F17] border border-white/10">
              <div className="text-slate-400">
                {isAr ? 'إشارات الطلب المفقود/المنقذ' : 'Lost / Rescued Radar'}
              </div>
              <div className="text-sm sm:text-base font-mono font-extrabold text-[#16A3AF] mt-0.5 tabular-nums" dir="ltr">
                {lostDemandSignals.length} ({liveKpis.rescuedCount} ✓)
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#0B0F17] border border-white/10">
              <div className="text-slate-400">
                {isAr ? 'مقترحات الوكلاء بانتظار القرار' : 'Pending AI Proposals'}
              </div>
              <div className="text-sm sm:text-base font-mono font-extrabold text-amber-400 mt-0.5 tabular-nums" dir="ltr">
                {liveKpis.pendingAgentsCount} / {agentProposals.length}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-white/10">
          {SUBTABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? 'bg-[#AE383C] text-white'
                    : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:border-white/25'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{isAr ? tab.ar : tab.en}</span>
                {tab.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                      active ? 'bg-black/30 text-white' : 'bg-white/10 text-[#D4AF37]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* SUBTAB 1: EXECUTIVE COMMAND, UTM ATTRIBUTION, LOST DEMAND & SENTINEL */}
      {/* =================================================================== */}
      {activeSubTab === 'command' && (
        <div className="space-y-6">
          {/* Row 1: Branch Attach-Rate Anomaly Detector (F-10) + Active UTM Attribution (F-03) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div
              data-tour-id="tour-nexus-radar"
              className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <h2 className="text-base font-bold text-white">
                      {isAr
                        ? 'رادار انحراف الفروع ومعدلات ربط شركات المجموعة (F-10)'
                        : 'Branch SLA & Cross-Subsidiary Attach-Rate Anomaly Radar (F-10)'}
                    </h2>
                    <p className="text-xs text-slate-400">
                      {isAr
                        ? 'يرصد تلقائياً أي فرع ينخفض فيه رد الـ 15 دقيقة أو يتسرب منه تأمين Leader #71 أو استبدال AUA.'
                        : 'Flags branches where 15-min SLA slips or Leader #71 / AUA / IDB attach rates drop below benchmark.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {branchAnomalies.map((b) => (
                  <div
                    key={b.branchId}
                    className={`p-3.5 rounded-xl bg-[#0B0F17] border space-y-2 ${
                      b.severity === 'CRITICAL'
                        ? 'border-rose-500/50'
                        : b.severity === 'WARNING'
                        ? 'border-amber-500/40'
                        : 'border-emerald-500/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-xs text-white">
                        {isAr ? b.branchNameAr : b.branchNameEn}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          b.severity === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-300'
                            : b.severity === 'WARNING'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {b.severity}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-[11px] font-mono">
                      <div className="p-2 rounded bg-[#111726]">
                        <div className="text-slate-400">15m SLA</div>
                        <div
                          className={`font-bold ${
                            b.sla15mCompliancePct < 75 ? 'text-rose-400' : 'text-emerald-400'
                          }`}
                        >
                          {b.sla15mCompliancePct}%
                        </div>
                      </div>
                      <div className="p-2 rounded bg-[#111726]">
                        <div className="text-slate-400">Leader #71</div>
                        <div
                          className={`font-bold ${
                            b.leaderInsuranceAttachPct < 45 ? 'text-amber-400' : 'text-sky-400'
                          }`}
                        >
                          {b.leaderInsuranceAttachPct}%
                        </div>
                      </div>
                      <div className="p-2 rounded bg-[#111726]">
                        <div className="text-slate-400">AUA Trade</div>
                        <div className="font-bold text-[#D4AF37]">{b.auaTradeInAttachPct}%</div>
                      </div>
                      <div className="p-2 rounded bg-[#111726]">
                        <div className="text-slate-400">IDB Card</div>
                        <div className="font-bold text-[#16A3AF]">{b.idbCardAttachPct}%</div>
                      </div>
                    </div>

                    <div className="text-xs text-slate-300">
                      {isAr ? b.alertAr : b.alertEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Lost-Demand & Stock-Out Radar (F-07) + Active UTM Simulator (F-03) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#16A3AF]" />
                    <h2 className="text-base font-bold text-white">
                      {isAr
                        ? 'رادار الطلب المفقود والإنقاذ التمويلي (F-07)'
                        : 'Lost-Demand & DBR Rescue Radar (F-07)'}
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-[#16A3AF]">
                    {lostDemandSignals.length} {isAr ? 'إشارة' : 'Signals'}
                  </span>
                </div>

                <div className="space-y-2.5 max-h-64 overflow-y-auto pe-1">
                  {lostDemandSignals.map((sig) => (
                    <div
                      key={sig.id}
                      className="p-3 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#D4AF37] font-bold">
                          {sig.triggerType}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            sig.rescued
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {sig.rescued
                            ? isAr
                              ? 'تم الإنقاذ ✓'
                              : 'Rescued ✓'
                            : isAr
                            ? 'يحتاج متابعة'
                            : 'Open Signal'}
                        </span>
                      </div>
                      <div className="font-bold text-white">
                        {isAr ? sig.vehicleNameAr : sig.vehicleNameEn}
                      </div>
                      <p className="text-[11px] text-slate-300">
                        {isAr ? sig.detailsAr : sig.detailsEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Session UTM Attribution Control (F-03) */}
              <div className="rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-3">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
                  <Target className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-sm font-bold text-white">
                    {isAr
                      ? 'تتبع مصدر الحملة الإعلانية النشطة (UTM Attribution · F-03)'
                      : 'Active Campaign UTM Attribution (F-03)'}
                  </h3>
                </div>
                <p className="text-[11px] text-slate-400">
                  {isAr
                    ? 'يتم ربط أي جواز سعر يُصدره العميل تلقائياً بمصدر الحملة الإعلانية لقياس تكلفة الصفقة المغلقة والعائد الفعلي.'
                    : 'Every customer Price-Lock Passport automatically inherits active URL UTM tags for closed-loop ROAS.'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">utm_source</label>
                    <select
                      value={utmContext.utmSource}
                      onChange={(e) =>
                        onChangeUtmContext({ ...utmContext, utmSource: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#0B0F17] border border-white/15 px-2.5 py-1.5 text-xs text-white font-mono"
                    >
                      <option value="meta_ads_egypt">meta_ads_egypt</option>
                      <option value="google_search">google_search</option>
                      <option value="tiktok_reels">tiktok_reels</option>
                      <option value="whatsapp_3s_crm">whatsapp_3s_crm</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">utm_campaign</label>
                    <select
                      value={utmContext.utmCampaign}
                      onChange={(e) =>
                        onChangeUtmContext({ ...utmContext, utmCampaign: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#0B0F17] border border-white/15 px-2.5 py-1.5 text-xs text-white font-mono"
                    >
                      <option value="dfsk_e5_reev_zero_markup_2027">dfsk_e5_reev_zero_markup_2027</option>
                      <option value="eltarek_jeep_cashback_1135k">eltarek_jeep_cashback_1135k</option>
                      <option value="5yr_tco_comparator_challenge">5yr_tco_comparator_challenge</option>
                      <option value="aua_zero_cash_upgrade_wave">aua_zero_cash_upgrade_wave</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Closed-Loop UTM ROAS Table (F-03) + Competitor Promo Sentinel (F-13) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <h2 className="text-base font-bold text-white">
                  {isAr
                    ? 'عائد الحملات المغلق: من النقرة إلى جواز السعر والتسليم (F-03)'
                    : 'Closed-Loop Campaign-to-Passport & Delivery ROAS (F-03)'}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 bg-[#0B0F17]">
                      <th className="py-2.5 px-3 text-start">{isAr ? 'الحملة والمصدر' : 'Campaign & Source'}</th>
                      <th className="py-2.5 px-2 text-center">{isAr ? 'الاستفسارات' : 'Leads'}</th>
                      <th className="py-2.5 px-2 text-center">{isAr ? 'جوازات مثبتة' : 'Passports'}</th>
                      <th className="py-2.5 px-2 text-center">{isAr ? 'تكلفة الجواز' : 'Cost/Pass'}</th>
                      <th className="py-2.5 px-2 text-center">ROAS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono">
                    {UTM_CAMPAIGN_ROWS.map((row) => (
                      <tr key={row.campaign} className="hover:bg-white/[0.02]">
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-white">{row.campaign}</div>
                          <div className="text-[11px] text-slate-400">{row.source}</div>
                        </td>
                        <td className="py-2.5 px-2 text-center text-slate-200">{row.leads}</td>
                        <td className="py-2.5 px-2 text-center text-[#16A3AF] font-bold">
                          {row.lockedPassports}
                        </td>
                        <td className="py-2.5 px-2 text-center text-slate-200">
                          {row.costPerPassportEgp} EGP
                        </td>
                        <td className="py-2.5 px-2 text-center text-emerald-400 font-bold">
                          {row.roasMultiple}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <AlertTriangle className="w-5 h-5 text-[#AE383C]" />
                <h2 className="text-base font-bold text-white">
                  {isAr
                    ? 'رادار عروض المنافسين والرد الفوري (F-13)'
                    : 'Competitor Promo & Financing Sentinel (F-13)'}
                </h2>
              </div>
              <div className="space-y-3">
                {COMPETITOR_PROMO_SENTINEL.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white">
                        {isAr ? c.competitorAr : c.competitorEn}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          c.threatLevel === 'HIGH'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {c.threatLevel}
                      </span>
                    </div>
                    <div className="text-slate-400">{isAr ? c.promoAr : c.promoEn}</div>
                    <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 text-[11px]">
                      {isAr ? c.counterActionAr : c.counterActionEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUBTAB 2: 6 OPERATIONAL AI AGENTS WITH HITL APPROVAL QUEUE           */}
      {/* =================================================================== */}
      {activeSubTab === 'agents' && (
        <section className="space-y-4">
          <div className="p-4 rounded-xl bg-[#111726] border border-[#16A3AF]/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <h2 className="text-base font-bold text-white">
                  {isAr
                    ? 'وكلاء الذكاء الاصطناعي التشغيلي الستة (بموافقة بشرية إلزامية HITL)'
                    : '6 Specialized Operational AI Agents (Mandatory Human-in-the-Loop Governance)'}
                </h2>
                <p className="text-xs text-slate-300">
                  {isAr
                    ? 'كل وكيل يراقب البيانات الحية ويقترح إجراءً محدداً قابلاً للتنفيذ بضغطة واحدة (إصدار تذكرة، ترقية صفقة، أو إطلاق حملة).'
                    : 'Each agent monitors live platform state and surfaces an evidence-backed action that mutates live operations upon manager approval.'}
                </p>
              </div>
            </div>
            <div className="text-xs font-mono text-emerald-400">
              {isAr
                ? `تم اعتماد ${approvedAgentIds.length} قرارات حية`
                : `${approvedAgentIds.length} Actions Executed`}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agentProposals.map((prop) => {
              const isApproved = approvedAgentIds.includes(prop.id);
              const isDismissed = dismissedAgentIds.includes(prop.id);
              return (
                <div
                  key={prop.id}
                  className={`p-5 rounded-2xl border bg-[#111726] flex flex-col justify-between space-y-4 ${
                    isApproved
                      ? 'border-emerald-500/50'
                      : isDismissed
                      ? 'border-white/5 opacity-60'
                      : 'border-white/15'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono text-[#16A3AF] font-bold">
                          {isAr ? prop.roleAr : prop.roleEn}
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                          {isAr ? prop.agentNameAr : prop.agentNameEn}
                        </h3>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                          isApproved
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : prop.priority === 'HIGH'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {isApproved
                          ? isAr
                            ? 'تم التنفيذ ✓'
                            : 'EXECUTED ✓'
                          : isDismissed
                          ? isAr
                            ? 'مؤجل'
                            : 'DISMISSED'
                          : prop.priority}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#0B0F17] border border-white/10 space-y-2 text-xs">
                      <div>
                        <span className="text-slate-400 font-semibold">
                          {isAr ? 'الإشارة المرصودة: ' : 'Evidence Trigger: '}
                        </span>
                        <span className="text-slate-200">
                          {isAr ? prop.evidenceTriggerAr : prop.evidenceTriggerEn}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#D4AF37] font-semibold">
                          {isAr ? 'الإجراء المقترح: ' : 'Proposed Action: '}
                        </span>
                        <span className="text-white">
                          {isAr ? prop.recommendedActionAr : prop.recommendedActionEn}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs font-semibold text-emerald-400">
                      {isAr ? `الأثر المتوقع: ${prop.estimatedImpactAr}` : `Expected Impact: ${prop.estimatedImpactEn}`}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      disabled={isApproved}
                      onClick={() => onApproveAgentAction(prop)}
                      className={`flex-1 min-h-[40px] px-3 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                        isApproved
                          ? 'bg-emerald-500/20 text-emerald-300 cursor-default'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-[#0B0F17] cursor-pointer'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {isApproved
                          ? isAr
                            ? 'تم الاعتماد والتنفيذ'
                            : 'Approved & Executed'
                          : isAr
                          ? 'اعتماد وتنفيذ القرار الآن'
                          : 'Approve & Execute'}
                      </span>
                    </button>
                    {!isApproved && !isDismissed && (
                      <button
                        type="button"
                        onClick={() => onDismissAgentAction(prop.id)}
                        className="min-h-[40px] px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تجاهل' : 'Dismiss'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* SUBTAB 3: UNIFIED DEAL JACKETS & 19850 15-MIN SLA DISPATCH (F-01, F-05, F-06) */}
      {/* =================================================================== */}
      {activeSubTab === 'jackets_sla' && (
        <section className="space-y-4">
          <div className="p-4 rounded-xl bg-[#111726] border border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#D4AF37]" />
              <div>
                <h2 className="text-base font-bold text-white">
                  {isAr
                    ? 'ملفات الصفقات الموحدة للمجموعة وطابور الـ 15 دقيقة (F-01 · F-05 · F-06)'
                    : 'Unified Cross-Subsidiary Deal Jackets & 19850 15-Min SLA Queue (F-01 · F-05 · F-06)'}
                </h2>
                <p className="text-xs text-slate-400">
                  {isAr
                    ? 'تنسيق لحظي متوازي بين مبيعات الجديد، تقييم AUA، وثيقة Leader #71، موافقة البنك، وفحص الـ 24 نقطة PDI.'
                    : 'Synchronizes New-Car Allocation, AUA Trade-In, Leader #71 Policy, Bank F&I, and 24-Pt PDI in one Deal Jacket.'}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-300">
              {isAr ? `إجمالي التذاكر الحية: ${tickets.length}` : `Live CRM Tickets: ${tickets.length}`}
            </span>
          </div>

          <div className="space-y-4">
            {dealJackets.map((dj) => {
              const completedTracks = Object.values(dj.tracks).filter(Boolean).length;
              const isOverdue = dj.slaElapsedMinutes >= 15 && dj.disposition === 'OPEN_QUALIFYING';
              return (
                <div
                  key={dj.ticketId}
                  className={`p-4 sm:p-5 rounded-2xl border bg-[#111726] space-y-4 ${
                    isOverdue ? 'border-rose-500/50' : 'border-white/10'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-extrabold text-[#D4AF37]" dir="ltr">
                          {dj.ticketId}
                        </span>
                        <span className="text-slate-500">·</span>
                        <span className="font-bold text-white">{dj.customerName}</span>
                        <span className="font-mono text-slate-400" dir="ltr">
                          ({dj.customerPhone})
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                            isOverdue
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-emerald-500/15 text-emerald-300'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          {dj.slaElapsedMinutes}m SLA
                        </span>
                      </div>
                      <div className="text-xs text-slate-300">
                        {isAr ? dj.vehicleNameAr : dj.vehicleNameEn} ·{' '}
                        {isAr ? dj.branchNameAr : dj.branchNameEn}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        UTM: {dj.utmSource} / {dj.utmCampaign} · Rep: {dj.assignedRep}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-mono font-extrabold text-white tabular-nums" dir="ltr">
                        {dj.amountEgp.toLocaleString('en-US')} EGP
                      </span>
                      <select
                        value={dj.disposition}
                        onChange={(e) =>
                          onUpdateDealDisposition(
                            dj.ticketId,
                            e.target.value as UnifiedDealJacket['disposition']
                          )
                        }
                        aria-label={isAr ? `حالة الصفقة ${dj.ticketId}` : `Disposition for ${dj.ticketId}`}
                        className="min-h-[36px] rounded-lg bg-[#0B0F17] border border-white/15 px-2.5 py-1 text-xs font-mono text-[#16A3AF]"
                      >
                        <option value="OPEN_QUALIFYING">OPEN_QUALIFYING</option>
                        <option value="BANK_DBR_RESCUED">BANK_DBR_RESCUED</option>
                        <option value="PENDING_AUA_INSPECTION">PENDING_AUA_INSPECTION</option>
                        <option value="WON_DELIVERED">WON_DELIVERED</option>
                        <option value="LOST_PRICE_STOCK">LOST_PRICE_STOCK</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => onClaimSlaTicket(dj.ticketId)}
                        className="min-h-[36px] px-3 py-1 rounded-lg bg-[#D4AF37] text-[#0B0F17] font-bold text-xs hover:bg-[#e5c049] cursor-pointer"
                      >
                        {isAr ? 'استلام فوري 19850' : 'Claim SLA'}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setWhatsappPreviewTicketId((prev) =>
                            prev === dj.ticketId ? null : dj.ticketId
                          )
                        }
                        className="min-h-[36px] px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{isAr ? 'قالب واتساب' : 'WhatsApp'}</span>
                      </button>
                    </div>
                  </div>

                  {/* 5 Parallel Subsidiary Sign-Off Tracks */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>
                        {isAr
                          ? 'مسارات اعتماد شركات المجموعة الموازية (اضغط للتحديث الفوري):'
                          : 'Parallel Group Subsidiary Sign-Off Tracks (Click to Toggle):'}
                      </span>
                      <span className="font-mono text-[#D4AF37] font-bold">
                        {completedTracks}/5 {isAr ? 'مكتمل' : 'Signed Off'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {(
                        [
                          {
                            key: 'allocationLocked',
                            ar: '1. تثبيت الشاسيه والسعر',
                            en: '1. VIN & Price Lock',
                          },
                          {
                            key: 'auaTradeInVerified',
                            ar: '2. فحص استبدال AUA',
                            en: '2. AUA Trade-In',
                          },
                          {
                            key: 'leaderInsuranceBound',
                            ar: '3. وثيقة Leader #71',
                            en: '3. Leader #71 Cover',
                          },
                          {
                            key: 'fiBankApproved',
                            ar: '4. موافقة البنك F&I',
                            en: '4. Bank F&I Approval',
                          },
                          {
                            key: 'pdi24Signed',
                            ar: '5. شهادة PDI 24 نقطة',
                            en: '5. 24-Pt Digital PDI',
                          },
                        ] as const
                      ).map((track) => {
                        const done = dj.tracks[track.key];
                        return (
                          <button
                            key={track.key}
                            type="button"
                            onClick={() => onToggleDealTrack(dj.ticketId, track.key)}
                            className={`min-h-[40px] px-2.5 py-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                              done
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : 'bg-[#0B0F17] border-white/10 text-slate-400 hover:border-white/25'
                            }`}
                          >
                            <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{isAr ? track.ar : track.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Official WhatsApp Business Template Preview (F-06) */}
                  {whatsappPreviewTicketId === dj.ticketId && (
                    <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-xs text-emerald-100 space-y-1.5">
                      <div className="font-bold text-emerald-300">
                        {isAr
                          ? 'معاينة رسالة WhatsApp Business المعتمدة (قالب 19850 الموثق):'
                          : 'Official Verified WhatsApp Business Template Preview (19850):'}
                      </div>
                      <p className="leading-relaxed">
                        {isAr
                          ? `أهلاً بك ${dj.customerName} في شركة الطارق للسيارات (19850). تم تفعيل ملف صفقتك رقم (${dj.ticketId}) لسيارة ${dj.vehicleNameAr} بالسعر الرسمي المثبت ${dj.amountEgp.toLocaleString('en-US')} ج.م في ${dj.branchNameAr}. مستشارك المخصص (${dj.assignedRep}) جاهز لاستكمال فحص الـ 24 نقطة وتخليص التمويل والتأمين.`
                          : `Welcome ${dj.customerName} to El Tarek Automotive (19850). Your Deal Jacket (${dj.ticketId}) for ${dj.vehicleNameEn} is price-locked at ${dj.amountEgp.toLocaleString('en-US')} EGP at ${dj.branchNameEn}. Advisor ${dj.assignedRep} is ready to complete your financing, Leader #71 policy & 24-pt PDI.`}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* SUBTAB 4: DYNAMIC PRICING, PROMO & STOCK ADMIN CMS (F-02)           */}
      {/* =================================================================== */}
      {activeSubTab === 'catalog_cms' && (
        <section className="rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                {isAr
                  ? 'لوحة إدارة الأسعار الرسمية والكاش باك ومخزون الفروع الحية (Live CMS · F-02)'
                  : 'Dynamic Official Pricing, Cashback Promo & Branch Stock CMS (F-02)'}
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                {isAr
                  ? 'أي تعديل تحفظه هنا ينعكس فوراً في صالة العرض، ومحرك مقارنة الـ 4 سيارات، وحاسبة البنوك الـ 5، والبحث السريع (Ctrl+K).'
                  : 'Changes saved here immediately update the Customer Showroom, 4-Car Comparator, 5-Bank Calculator, and Global Search.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCmsDrafts({});
                onResetCatalogOverrides();
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/5 border border-white/15 hover:border-rose-400 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'استعادة الأسعار الرسمية الافتراضية' : 'Reset Default Prices'}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 bg-[#0B0F17]">
                  <th className="py-3 px-3 text-start">{isAr ? 'الطراز والعلامة' : 'Vehicle Model'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'السعر الرسمي (ج.م)' : 'Official Price (EGP)'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'الكاش باك الترويجي (ج.م)' : 'Cashback Promo (EGP)'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'مخزون الفرع الرئيسي' : 'Flagship Stock'}</th>
                  <th className="py-3 px-3 text-end">{isAr ? 'حفظ وتحديث' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {vehiclesCatalog.map((v) => {
                  const d = getDraft(v);
                  const saved = cmsSavedId === v.id;
                  return (
                    <tr key={v.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-3">
                        <div className="font-bold text-white">
                          {isAr ? v.modelAr : v.modelEn}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          {v.brand} · {v.powertrain} · {v.year}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <input
                          type="number"
                          step={5000}
                          value={d.price}
                          onChange={(e) => setDraftField(v, 'price', Number(e.target.value))}
                          aria-label={`Official price for ${v.id}`}
                          className="w-36 rounded-lg bg-[#0B0F17] border border-white/15 px-2.5 py-1.5 text-xs font-mono text-[#D4AF37]"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <input
                          type="number"
                          step={5000}
                          value={d.cashback}
                          onChange={(e) => setDraftField(v, 'cashback', Number(e.target.value))}
                          aria-label={`Cashback promo for ${v.id}`}
                          className="w-32 rounded-lg bg-[#0B0F17] border border-white/15 px-2.5 py-1.5 text-xs font-mono text-emerald-400"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <input
                          type="number"
                          min={0}
                          max={50}
                          value={d.stock}
                          onChange={(e) => setDraftField(v, 'stock', Number(e.target.value))}
                          aria-label={`Flagship stock for ${v.id}`}
                          className="w-20 rounded-lg bg-[#0B0F17] border border-white/15 px-2.5 py-1.5 text-xs font-mono text-white"
                        />
                      </td>
                      <td className="py-3 px-3 text-end">
                        <button
                          type="button"
                          onClick={() => handleSaveCmsRow(v)}
                          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                            saved
                              ? 'bg-emerald-500 text-[#0B0F17]'
                              : 'bg-[#16A3AF] hover:bg-[#11828B] text-white'
                          }`}
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>
                            {saved
                              ? isAr
                                ? 'تم التحديث ✓'
                                : 'Updated ✓'
                              : isAr
                              ? 'نشر فوري'
                              : 'Publish Live'}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
