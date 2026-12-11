import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  lazy,
  Suspense,
  Component,
  ErrorInfo,
  ReactNode,
} from 'react';
import {
  Globe,
  Presentation,
  Car,
  ArrowLeftRight,
  Wrench,
  Bell,
  CheckCircle2,
  MapPin,
  LogIn,
  LogOut,
  Search,
  Sun,
  Moon,
  Cpu,
  PlayCircle,
  Square,
} from 'lucide-react';
import {
  User,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { TariqPassDemo } from './components/TariqPassDemo';
import { ShowcaseProvider, useShowcase } from './showcase/ShowcaseProvider';
import { withBase } from './utils/assetUrl';
import type {
  ShowcaseStepTarget,
  ShowcaseUiSnapshot,
  TourNexusSubTab,
} from './showcase/types';

// Performance: heavy tab modules are code-split and loaded on first visit.
const GoogleMapsBranchNetworkHub = lazy(() => import('./components/GoogleMapsBranchNetworkHub'));
const AuaTradeInAndCorporateHub = lazy(() => import('./components/AuaTradeInAndCorporateHub'));
const Aftersales3sAndCrmHub = lazy(() => import('./components/Aftersales3sAndCrmHub'));
const EnterpriseNexusHub = lazy(() =>
  import('./components/EnterpriseNexusHub').then((m) => ({ default: m.EnterpriseNexusHub }))
);
const ExecutivePitchAndValueView = lazy(() =>
  import('./components/ExecutivePitchAndValueView').then((m) => ({
    default: m.ExecutivePitchAndValueView,
  }))
);
const OpportunityMatrixView = lazy(() =>
  import('./components/OpportunityMatrixView').then((m) => ({ default: m.OpportunityMatrixView }))
);
const BlindSpotInvestigationHub = lazy(() =>
  import('./components/BlindSpotInvestigationHub').then((m) => ({
    default: m.BlindSpotInvestigationHub,
  }))
);
const ElTarekModernizationModal = lazy(() =>
  import('./components/ElTarekModernizationModal').then((m) => ({
    default: m.ElTarekModernizationModal,
  }))
);
import { VehicleModel } from './data/eltarekIntelligence';
import {
  EXPANDED_VEHICLES_CATALOG,
  INITIAL_PLATFORM_TICKETS,
  LivePlatformTicket,
} from './data/eltarekOperationsData';
import {
  detectBranchAttachRateAnomalies,
  generateOperationalAgentActions,
  LostDemandSignal,
  OperationalAgentProposal,
  parseUtmFromSearch,
  UnifiedDealJacket,
  UtmAttributionContext,
} from './utils/enterpriseEngine';
import {
  auth,
  googleProvider,
  savePlatformTicketToFirestore,
  updatePlatformTicketStatusInFirestore,
  loadUserTicketsFromFirestore,
} from './lib/firebase';

type PrimaryTab = 'demo' | 'maps' | 'aua_b2b' | 'aftersales_crm' | 'nexus' | 'strategy';
type StrategySubTab = 'pitch_value' | 'matrix_15' | 'evidence_73';

const VALID_TABS: PrimaryTab[] = ['demo', 'maps', 'aua_b2b', 'aftersales_crm', 'nexus', 'strategy'];

function readTabFromHash(): PrimaryTab | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#/, '');
  return (VALID_TABS as string[]).includes(raw) ? (raw as PrimaryTab) : null;
}

/** Branded, accessible placeholder shown while a lazy tab chunk loads. */
function TabLoadingSkeleton({ isAr }: { isAr: boolean }) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      role="status"
      className="space-y-5 animate-pulse"
    >
      <div className="rounded-2xl border border-white/10 bg-[#111726] overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#AE383C] via-[#16A3AF] to-[#D4AF37]" />
        <div className="p-6 space-y-3">
          <div className="h-3 w-40 rounded bg-white/10" />
          <div className="h-6 w-2/3 rounded bg-white/10" />
          <div className="h-3 w-1/2 rounded bg-white/5" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-32 rounded-2xl border border-white/10 bg-[#111726]" />
        ))}
      </div>
      <div className="text-center text-xs text-slate-400 font-semibold">
        {isAr ? 'جارٍ تحميل وحدة الطارق…' : 'Loading El Tarek module…'}
      </div>
    </div>
  );
}

/** Header trigger for the narrated Showcase tour (must render inside <ShowcaseProvider>). */
function ShowcaseHeaderButton({ isAr }: { isAr: boolean }) {
  const { isActive, startTour, stopTour } = useShowcase();
  return (
    <button
      type="button"
      onClick={() => (isActive ? stopTour() : startTour(0))}
      aria-pressed={isActive}
      aria-label={
        isActive
          ? isAr
            ? 'إيقاف الجولة الصوتية'
            : 'Stop guided voice tour'
          : isAr
          ? 'بدء الجولة الصوتية التفاعلية'
          : 'Start guided voice tour'
      }
      className={`no-print min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-lg border text-[11px] sm:text-xs font-bold transition whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
        isActive
          ? 'bg-[#AE383C] border-[#AE383C] text-white animate-pulse'
          : 'bg-[#111726] border-[#AE383C]/60 text-[#F3F6FA] hover:bg-[#AE383C]/20'
      }`}
    >
      {isActive ? (
        <Square className="w-3.5 h-3.5" />
      ) : (
        <PlayCircle className="w-3.5 h-3.5 text-[#AE383C]" />
      )}
      <span className="hidden md:inline">
        {isActive ? (isAr ? 'إيقاف الجولة' : 'Stop Tour') : isAr ? 'جولة تفاعلية' : 'Guided Tour'}
      </span>
    </button>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error?.message || 'Unexpected UI Error' };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('AppErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl border border-rose-500/40 bg-[#121826] p-6 space-y-4">
            <div className="text-sm font-bold text-rose-400">
              حدث خطأ تشغيلي غير متوقع · Operational Exception Caught
            </div>
            <p className="text-xs font-mono text-slate-300 bg-[#0B0F17] p-3 rounded-lg border border-white/10 break-all">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-lg bg-[#AE383C] text-white font-bold text-xs cursor-pointer"
            >
              إعادة تحميل الوحدة · Recover Workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>(() => {
    try {
      const saved = window.localStorage.getItem('eltarek_lang');
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem('eltarek_theme_mode');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeTab, setActiveTab] = useState<PrimaryTab>(() => readTabFromHash() ?? 'demo');
  const [strategySubTab, setStrategySubTab] = useState<StrategySubTab>('pitch_value');
  const [managementMode, setManagementMode] = useState<boolean>(() => {
    const hashTab = readTabFromHash();
    return hashTab === 'nexus' || hashTab === 'strategy';
  });

  // Showcase tour controlled state (see ShowcaseProvider callbacks below)
  const [nexusSubTab, setNexusSubTab] = useState<TourNexusSubTab | undefined>(undefined);
  const [tourDemoStep, setTourDemoStep] = useState<1 | 2 | 3 | null>(null);
  const [tourComparatorOpen, setTourComparatorOpen] = useState<boolean | null>(null);
  const [tourDemoBrandFilter, setTourDemoBrandFilter] = useState<string | null>(null);
  const [tourDemoSelectedVehicleId, setTourDemoSelectedVehicleId] = useState<string | null>(null);
  const [tourRestoreTick, setTourRestoreTick] = useState<number>(0);
  const demoStepRef = useRef<1 | 2 | 3>(1);
  const demoComparatorRef = useRef<boolean>(false);
  const demoBrandFilterRef = useRef<string>('ALL');
  const demoSelectedVehicleRef = useRef<string>('dfsk-e5-2027');

  // Modernized Command Palette & Website Comparison Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<'search' | 'comparison'>('search');
  const [externalSelectedVehicleId, setExternalSelectedVehicleId] = useState<string | undefined>(
    undefined
  );

  // Shared Enterprise Platform State: Live 19850 CRM Tickets + AUA Trade-In Voucher Equity
  const [tickets, setTickets] = useState<LivePlatformTicket[]>(() => {
    try {
      const saved = window.localStorage.getItem('eltarek_platform_tickets_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial tickets
    }
    return INITIAL_PLATFORM_TICKETS;
  });

  // F-02: Dynamic Live Vehicle Catalog Overrides (persisted in localStorage)
  const [vehiclesCatalog, setVehiclesCatalog] = useState<VehicleModel[]>(() => {
    try {
      const saved = window.localStorage.getItem('eltarek_live_catalog_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === EXPANDED_VEHICLES_CATALOG.length) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return EXPANDED_VEHICLES_CATALOG;
  });

  // F-03: Closed-Loop UTM Attribution parsed from current URL
  const [utmContext, setUtmContext] = useState<UtmAttributionContext>(() =>
    parseUtmFromSearch(typeof window !== 'undefined' ? window.location.search : '')
  );

  // F-05: Unified Cross-Subsidiary Deal Jackets
  const [dealJackets, setDealJackets] = useState<UnifiedDealJacket[]>([
    {
      ticketId: 'TP-2026-8492',
      customerName: 'م. أحمد محمود عبد الرحمن',
      customerPhone: '01092847165',
      vehicleId: 'dfsk-e5-2027',
      vehicleNameAr: 'DFSK E5 REEV 2027 (7 مقاعد)',
      vehicleNameEn: 'DFSK E5 REEV 2027 (7-Seater)',
      branchId: 'BR-13',
      branchNameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)',
      branchNameEn: 'Katameya Flagship Hub — Cairo (4.8★)',
      amountEgp: 1294900,
      utmSource: 'meta_ads_egypt',
      utmCampaign: 'dfsk_e5_reev_zero_markup_2027',
      slaElapsedMinutes: 17,
      assignedRep: 'أ. كريم سامي (19850)',
      disposition: 'OPEN_QUALIFYING',
      tracks: {
        allocationLocked: true,
        auaTradeInVerified: true,
        leaderInsuranceBound: true,
        fiBankApproved: false,
        pdi24Signed: false,
      },
    },
    {
      ticketId: 'TP-2026-8489',
      customerName: 'د. سارة حسن الشافعي',
      customerPhone: '01228374619',
      vehicleId: 'peugeot-5008-gt',
      vehicleNameAr: 'بيجو 5008 GT (7 مقاعد)',
      vehicleNameEn: 'Peugeot 5008 GT (7-Seater)',
      branchId: 'BR-12',
      branchNameAr: 'معرض مول العرب — 6 أكتوبر',
      branchNameEn: 'Mall of Arabia — 6th of October',
      amountEgp: 2300000,
      utmSource: 'google_search',
      utmCampaign: 'eltarek_jeep_cashback_1135k',
      slaElapsedMinutes: 9,
      assignedRep: 'أ. ندى شريف (VIP)',
      disposition: 'BANK_DBR_RESCUED',
      tracks: {
        allocationLocked: true,
        auaTradeInVerified: false,
        leaderInsuranceBound: true,
        fiBankApproved: true,
        pdi24Signed: true,
      },
    },
    {
      ticketId: 'AUA-2026-512',
      customerName: 'أ. كريم طارق المنشاوي',
      customerPhone: '01119482736',
      vehicleId: 'nissan-xtrail-epower',
      vehicleNameAr: 'نيسان إكس تريل e-POWER',
      vehicleNameEn: 'Nissan X-Trail e-POWER',
      branchId: 'BR-09',
      branchNameAr: 'نيسان الطارق 3S — محرم بك الإسكندرية',
      branchNameEn: 'Nissan El Tarek 3S — Moharam Bek Alex',
      amountEgp: 2160000,
      utmSource: 'whatsapp_3s_crm',
      utmCampaign: 'aua_zero_cash_upgrade_wave',
      slaElapsedMinutes: 12,
      assignedRep: 'أ. محمود يحيى (AUA)',
      disposition: 'PENDING_AUA_INSPECTION',
      tracks: {
        allocationLocked: true,
        auaTradeInVerified: true,
        leaderInsuranceBound: false,
        fiBankApproved: false,
        pdi24Signed: false,
      },
    },
  ]);

  // F-07: Lost-Demand & Deal-Rescue Signals
  const [lostDemandSignals, setLostDemandSignals] = useState<LostDemandSignal[]>([
    {
      id: 'LD-4102',
      timestamp: 'منذ 19 دقيقة · 19m ago',
      triggerType: 'DBR_BREACH',
      vehicleId: 'jeep-grand-cherokee-l',
      vehicleNameAr: 'جيب جراند شيروكي L Limited',
      vehicleNameEn: 'Jeep Grand Cherokee L Limited',
      branchId: 'BR-12',
      monthlyIncomeEgp: 85000,
      detailsAr: 'تجاوز حد الـ 50% على تمويل 36 شهراً — تم اقتراح تمديد 60 شهراً + استبدال AUA.',
      detailsEn: 'Exceeded CBE 50% DBR on 36m rail — auto-suggested 60m stretch + AUA trade-in.',
      rescued: true,
    },
    {
      id: 'LD-4098',
      timestamp: 'منذ 42 دقيقة · 42m ago',
      triggerType: 'STOCK_OUT',
      vehicleId: 'dfsk-e5-plus-2027',
      vehicleNameAr: 'DFSK E5 Plus REEV (لون أبيض لؤلؤي)',
      vehicleNameEn: 'DFSK E5 Plus REEV (Pearl White)',
      branchId: 'BR-15',
      detailsAr: 'طلب تسليم فوري في طنطا — متوفر تحويل مخزون خلال 12 ساعة من مجمع القطامية.',
      detailsEn: 'Immediate Tanta demand — 12h stock transfer available from Katameya hub.',
      rescued: false,
    },
  ]);

  // 6 Operational AI Agents HITL Approval State
  const [approvedAgentIds, setApprovedAgentIds] = useState<string[]>([]);
  const [dismissedAgentIds, setDismissedAgentIds] = useState<string[]>([]);

  const branchAnomalies = useMemo(
    () =>
      detectBranchAttachRateAnomalies([
        {
          branchId: 'BR-13',
          branchNameAr: 'مجمع القطامية الرئيسي — القاهرة (4.8★)',
          branchNameEn: 'Katameya Flagship Hub — Cairo (4.8★)',
          sla15mCompliancePct: 95,
          leaderInsuranceAttachPct: 76,
          auaTradeInAttachPct: 41,
          idbCardAttachPct: 58,
        },
        {
          branchId: 'BR-09',
          branchNameAr: 'نيسان الطارق 3S — محرم بك الإسكندرية (4.5★)',
          branchNameEn: 'Nissan El Tarek 3S — Moharam Bek (4.5★)',
          sla15mCompliancePct: 89,
          leaderInsuranceAttachPct: 62,
          auaTradeInAttachPct: 35,
          idbCardAttachPct: 49,
        },
        {
          branchId: 'BR-12',
          branchNameAr: 'معرض مول العرب — 6 أكتوبر (4.1★)',
          branchNameEn: 'Mall of Arabia — 6th of October (4.1★)',
          sla15mCompliancePct: 71,
          leaderInsuranceAttachPct: 38,
          auaTradeInAttachPct: 18,
          idbCardAttachPct: 31,
        },
        {
          branchId: 'BR-15',
          branchNameAr: 'معرض مول العروبة — طنطا (4.0★)',
          branchNameEn: 'Orouba Mall — Tanta Delta Hub (4.0★)',
          sla15mCompliancePct: 81,
          leaderInsuranceAttachPct: 42,
          auaTradeInAttachPct: 22,
          idbCardAttachPct: 27,
        },
      ]),
    []
  );

  const agentProposals = useMemo(
    () =>
      generateOperationalAgentActions({
        tickets,
        dealJackets,
        lostDemandSignals,
        branchAnomalies,
      }),
    [tickets, dealJackets, lostDemandSignals, branchAnomalies]
  );

  const [externalTradeInEquityEgp, setExternalTradeInEquityEgp] = useState<number | undefined>(
    undefined
  );
  const [externalTradeInLabel, setExternalTradeInLabel] = useState<string | undefined>(undefined);
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const [modalLoaded, setModalLoaded] = useState<boolean>(false);

  // Firebase Auth & Firestore Cloud Persistence State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);

  const isAr = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('eltarek_lang', lang);
    } catch {
      // ignore storage error
    }
  }, [lang, isAr]);

  // URL hash deep-link sync (#demo, #maps, #aua_b2b, #aftersales_crm, #nexus, #strategy)
  useEffect(() => {
    try {
      if (window.location.hash !== `#${activeTab}`) {
        window.history.replaceState(null, '', `#${activeTab}`);
      }
    } catch {
      // ignore history errors (sandboxed iframes)
    }
  }, [activeTab]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readTabFromHash();
      if (!next) return;
      if (next === 'nexus' || next === 'strategy') setManagementMode(true);
      setActiveTab(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Lazy modal chunk: load on first open, keep mounted afterwards
  useEffect(() => {
    if (modalOpen) setModalLoaded(true);
  }, [modalOpen]);

  // After a tour exit, release the one-shot restore overrides handed to the Showroom
  useEffect(() => {
    if (tourRestoreTick === 0) return;
    setTourDemoStep(null);
    setTourComparatorOpen(null);
    setTourDemoBrandFilter(null);
    setTourDemoSelectedVehicleId(null);
  }, [tourRestoreTick]);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', themeMode === 'light');
    try {
      window.localStorage.setItem('eltarek_theme_mode', themeMode);
    } catch {
      // ignore storage error
    }
  }, [themeMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem('eltarek_platform_tickets_v2', JSON.stringify(tickets));
    } catch {
      // ignore storage error
    }
  }, [tickets]);

  useEffect(() => {
    try {
      window.localStorage.setItem('eltarek_live_catalog_v1', JSON.stringify(vehiclesCatalog));
    } catch {
      // ignore storage error
    }
  }, [vehiclesCatalog]);

  // Global keyboard shortcut: Ctrl+K or Cmd+K opens the Command Search Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModalMode('search');
        setModalOpen((prev) => !prev);
      } else if (e.key === 'Escape' && modalOpen) {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      if (user) {
        try {
          const cloudTickets = await loadUserTicketsFromFirestore(user.uid);
          if (cloudTickets.length > 0) {
            setTickets((prev) => {
              const existingIds = new Set(prev.map((t) => t.id));
              const merged = [...prev];
              for (const ct of cloudTickets) {
                if (!existingIds.has(ct.id)) {
                  merged.unshift(ct);
                }
              }
              return merged;
            });
          }
        } catch (err) {
          console.warn('Cloud ticket sync skipped:', err);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const showTransientNotice = (msg: string) => {
    setToastNotice(msg);
    window.setTimeout(() => {
      setToastNotice((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const handleCreateTicket = (newTicket: LivePlatformTicket) => {
    setTickets((prev) => [newTicket, ...prev]);

    // Synchronize Deal Passport & Fleet requests directly into Unified Deal Jackets with live UTM Attribution (F-03 + F-05)
    if (
      newTicket.type === 'DEAL_PASSPORT' ||
      newTicket.type === 'AUA_TRADE_IN' ||
      newTicket.type === 'B2B_FLEET'
    ) {
      setDealJackets((prev) => [
        {
          ticketId: newTicket.id,
          customerName: newTicket.customerName,
          customerPhone: newTicket.customerPhone,
          vehicleId: newTicket.vehicleId || vehiclesCatalog[0].id,
          vehicleNameAr: newTicket.summaryAr.split('·')[0].trim(),
          vehicleNameEn: newTicket.summaryEn.split('·')[0].trim(),
          branchId: newTicket.branchId,
          branchNameAr: newTicket.branchNameAr,
          branchNameEn: newTicket.branchNameEn,
          amountEgp: newTicket.amountEgp,
          utmSource: utmContext.utmSource,
          utmCampaign: utmContext.utmCampaign,
          slaElapsedMinutes: 1,
          assignedRep: isAr ? 'استقبال 19850 الفوري' : '19850 Auto-Dispatch',
          disposition: 'OPEN_QUALIFYING',
          tracks: {
            allocationLocked: true,
            auaTradeInVerified: newTicket.type === 'AUA_TRADE_IN',
            leaderInsuranceBound: Boolean(newTicket.leaderInsuranceBundled),
            fiBankApproved: false,
            pdi24Signed: false,
          },
        },
        ...prev,
      ]);
    }

    showTransientNotice(
      isAr
        ? `تم تسجيل طلبك رقم (${newTicket.id}) في مركز خدمة عملاء الطارق 19850 بنجاح.`
        : `Request (${newTicket.id}) registered with El Tarek 19850 Customer Care.`
    );
    if (currentUser && currentUser.emailVerified) {
      void savePlatformTicketToFirestore(newTicket).catch((err) =>
        console.warn('Firestore save warning:', err)
      );
    }
  };

  const handleLogLostDemand = (signal: LostDemandSignal) => {
    setLostDemandSignals((prev) => [signal, ...prev]);
  };

  const handleToggleDealTrack = (
    ticketId: string,
    track: keyof UnifiedDealJacket['tracks']
  ) => {
    setDealJackets((prev) =>
      prev.map((dj) =>
        dj.ticketId === ticketId
          ? { ...dj, tracks: { ...dj.tracks, [track]: !dj.tracks[track] } }
          : dj
      )
    );
  };

  const handleUpdateDealDisposition = (
    ticketId: string,
    disposition: UnifiedDealJacket['disposition']
  ) => {
    setDealJackets((prev) =>
      prev.map((dj) => (dj.ticketId === ticketId ? { ...dj, disposition } : dj))
    );
  };

  const handleClaimSlaTicket = (ticketId: string) => {
    setDealJackets((prev) =>
      prev.map((dj) =>
        dj.ticketId === ticketId
          ? {
              ...dj,
              slaElapsedMinutes: 0,
              assignedRep: isAr ? 'مشرف المبيعات (تم الاستلام ✓)' : 'Sales Supervisor (Claimed ✓)',
            }
          : dj
      )
    );
    handleUpdateTicketStatus(ticketId, 'ASSIGNED_SLA_15M');
    showTransientNotice(
      isAr
        ? `تم استلام التذكرة (${ticketId}) ضمن اتفاقية الـ 15 دقيقة SLA بنجاح.`
        : `Ticket (${ticketId}) claimed within the 15-minute SLA window.`
    );
  };

  const handleApproveAgentAction = (proposal: OperationalAgentProposal) => {
    if (approvedAgentIds.includes(proposal.id)) return;
    setApprovedAgentIds((prev) => [...prev, proposal.id]);
    if (proposal.actionPayloadType === 'ESCALATE_SLA_TICKET' && proposal.targetId) {
      handleClaimSlaTicket(proposal.targetId);
    } else {
      handleCreateTicket({
        id: `AI-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: isAr ? 'الآن · اعتماد وكيل ذكي' : 'Just now · AI Agent Execution',
        type: 'DEAL_PASSPORT',
        customerName: isAr ? proposal.agentNameAr : proposal.agentNameEn,
        customerPhone: '19850-NEXUS',
        branchId: proposal.targetId || 'BR-13',
        branchNameAr: 'مركز عمليات EL TAREK NEXUS',
        branchNameEn: 'EL TAREK NEXUS Operations Command',
        summaryAr: `قرار معتمد: ${proposal.recommendedActionAr}`,
        summaryEn: `Approved Action: ${proposal.recommendedActionEn}`,
        amountEgp: 0,
        status: 'ASSIGNED_SLA_15M',
      });
    }
    showTransientNotice(
      isAr
        ? `تم اعتماد وتنفيذ مقترح (${proposal.agentNameAr}) بنجاح!`
        : `Approved & executed (${proposal.agentNameEn})!`
    );
  };

  const handleUpdateVehicleCatalogItem = (
    vehicleId: string,
    updates: {
      officialPriceEgp: number;
      cashbackPromoEgp: number;
      primaryStockUnits: number;
    }
  ) => {
    setVehiclesCatalog((prev) =>
      prev.map((v) => {
        if (v.id !== vehicleId) return v;
        const updatedStock = v.branchStockSimulated.map((b, idx) =>
          idx === 0 ? { ...b, availableUnits: updates.primaryStockUnits } : b
        );
        return {
          ...v,
          officialPriceEgp: updates.officialPriceEgp,
          cashbackPromoEgp: updates.cashbackPromoEgp,
          branchStockSimulated: updatedStock,
        };
      })
    );
    showTransientNotice(
      isAr
        ? 'تم نشر السعر والمخزون الجديد لحظياً في صالة عرض العملاء ومحرك المقارنة!'
        : 'Live price & stock published immediately across the Customer Showroom & Comparator!'
    );
  };

  const handleResetCatalogOverrides = () => {
    setVehiclesCatalog(EXPANDED_VEHICLES_CATALOG);
    try {
      window.localStorage.removeItem('eltarek_live_catalog_v1');
    } catch {
      // ignore
    }
    showTransientNotice(
      isAr ? 'تمت استعادة الأسعار الرسمية الافتراضية.' : 'Restored default official vehicle prices.'
    );
  };

  const handleUpdateTicketStatus = (
    ticketId: string,
    newStatus: LivePlatformTicket['status']
  ) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
    if (currentUser && currentUser.emailVerified) {
      void updatePlatformTicketStatusInFirestore(ticketId, newStatus).catch((err) =>
        console.warn('Firestore status update warning:', err)
      );
    }
  };

  const handleApplyTradeInToDealPass = (equityEgp: number, carLabel: string) => {
    setExternalTradeInEquityEgp(equityEgp);
    setExternalTradeInLabel(carLabel);
    showTransientNotice(
      isAr
        ? `تم تطبيق قسيمة استبدال AUA بقيمة ${equityEgp.toLocaleString('en-US')} ج.م على دفعة المقدم!`
        : `AUA Trade-In Voucher (${equityEgp.toLocaleString('en-US')} EGP) applied to your down payment!`
    );
  };

  const handleGoogleAuthToggle = async () => {
    try {
      if (currentUser) {
        await signOut(auth);
        showTransientNotice(
          isAr ? 'تم تسجيل الخروج من حسابك السحابي' : 'Signed out of cloud account'
        );
      } else {
        await signInWithPopup(auth, googleProvider);
        showTransientNotice(
          isAr
            ? 'تم تسجيل الدخول وحفظ تذاكرك سحابياً!'
            : 'Signed in with cloud ticket sync!'
        );
      }
    } catch (err) {
      console.warn('Auth popup closed or blocked:', err);
    }
  };

  const ALL_NAV_ITEMS: {
    id: PrimaryTab;
    ar: string;
    en: string;
    shortAr: string;
    shortEn: string;
    icon: React.ComponentType<{ className?: string }>;
    managementOnly?: boolean;
  }[] = [
    {
      id: 'demo',
      ar: 'صالة العرض',
      en: 'Showroom',
      shortAr: 'المعرض',
      shortEn: 'Showroom',
      icon: Car,
    },
    {
      id: 'maps',
      ar: 'الفروع والخريطة',
      en: 'Branches',
      shortAr: 'الفروع',
      shortEn: 'Branches',
      icon: MapPin,
    },
    {
      id: 'aua_b2b',
      ar: 'الاستبدال والشركات',
      en: 'Trade-In & B2B',
      shortAr: 'الاستبدال',
      shortEn: 'Trade-In',
      icon: ArrowLeftRight,
    },
    {
      id: 'aftersales_crm',
      ar: 'الصيانة و19850',
      en: '3S Service',
      shortAr: 'الصيانة',
      shortEn: 'Service',
      icon: Wrench,
    },
    {
      id: 'nexus',
      ar: 'العمليات والذكاء',
      en: 'Nexus AI Ops',
      shortAr: 'العمليات',
      shortEn: 'Nexus AI',
      icon: Cpu,
      managementOnly: true,
    },
    {
      id: 'strategy',
      ar: 'الدراسة والعائد',
      en: 'Executive ROI',
      shortAr: 'الإدارة',
      shortEn: 'ROI View',
      icon: Presentation,
      managementOnly: true,
    },
  ];

  const NAV_ITEMS = managementMode
    ? ALL_NAV_ITEMS
    : ALL_NAV_ITEMS.filter((item) => !item.managementOnly);

  // Narrated Showcase wiring: snapshot / apply / restore the visible UI
  const getShowcaseSnapshot = (): ShowcaseUiSnapshot => ({
    activeTab,
    managementMode,
    strategySubTab,
    demoStep: demoStepRef.current,
    demoComparatorOpen: demoComparatorRef.current,
    demoBrandFilter: demoBrandFilterRef.current,
    demoSelectedVehicleId: demoSelectedVehicleRef.current,
  });

  const applyShowcaseTarget = (target: ShowcaseStepTarget) => {
    if (target.requiresManagementMode) setManagementMode(true);
    if (target.strategySubTab) setStrategySubTab(target.strategySubTab);
    if (target.nexusSubTab) setNexusSubTab(target.nexusSubTab);
    setTourDemoStep(target.tab === 'demo' ? target.demoStep ?? null : null);
    setTourComparatorOpen(target.tab === 'demo' ? target.demoComparatorOpen ?? null : null);
    setTourDemoBrandFilter(target.tab === 'demo' ? target.demoBrandFilter ?? null : null);
    setTourDemoSelectedVehicleId(
      target.tab === 'demo' ? target.demoSelectedVehicleId ?? null : null
    );
    setActiveTab(target.tab);
  };

  const restoreShowcaseSnapshot = (snapshot: ShowcaseUiSnapshot) => {
    setManagementMode(snapshot.managementMode);
    setStrategySubTab(snapshot.strategySubTab);
    setNexusSubTab(undefined);
    setActiveTab(snapshot.activeTab);
    setTourDemoStep(snapshot.demoStep);
    setTourComparatorOpen(snapshot.demoComparatorOpen);
    setTourDemoBrandFilter(snapshot.demoBrandFilter ?? 'ALL');
    setTourDemoSelectedVehicleId(snapshot.demoSelectedVehicleId ?? null);
    setTourRestoreTick((t) => t + 1);
  };

  const handleToggleManagementMode = () => {
    setManagementMode((prev) => {
      const next = !prev;
      if (!next && (activeTab === 'strategy' || activeTab === 'nexus')) {
        setActiveTab('demo');
      }
      return next;
    });
  };

  return (
    <AppErrorBoundary>
      <ShowcaseProvider
        lang={lang}
        themeMode={themeMode}
        getUiSnapshot={getShowcaseSnapshot}
        applyTarget={applyShowcaseTarget}
        restoreSnapshot={restoreShowcaseSnapshot}
      >
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className={`min-h-screen w-full overflow-x-hidden bg-[#0B0F17] text-[#F3F6FA] flex flex-col pb-16 lg:pb-0 ${
          themeMode === 'light' ? 'theme-light' : ''
        }`}
      >
        {/* Accessibility: skip repeated navigation */}
        <a
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main-content')?.focus();
          }}
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#AE383C] focus:text-white focus:font-bold focus:text-sm"
        >
          {isAr ? 'تخطَّ إلى المحتوى الرئيسي' : 'Skip to main content'}
        </a>
        {/* PRIMARY TOP BAR: Strict 3-Zone Contract per Frontend Design Constitution §2 */}
        <header className="sticky top-0 z-30 h-14 border-b border-white/10 bg-[#0B0F17]/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto h-full px-3 sm:px-5 flex items-center justify-between gap-2 lg:gap-4">
            {/* Zone 1: Official El Tarek Wordmark with Signature Crimson Indicator */}
            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className="text-xs sm:text-sm font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-[#AE383C] transition-colors flex items-center gap-1.5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#AE383C] inline-block shrink-0" />
              <span>{isAr ? 'الطارق للسيارات · 19850' : 'EL TAREK · 19850'}</span>
            </button>

            {/* Zone 2: Clean Single-Line Text Navigation Links (Desktop 1024px+) */}
            <nav
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs font-medium"
              aria-label="Main Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-tour-id={`tour-nav-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                      isActive
                        ? 'border-[#AE383C] text-[#D4AF37] font-bold'
                        : 'border-transparent text-slate-300 hover:text-white'
                    }`}
                  >
                    {isAr ? item.ar : item.en}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Quick Search (Ctrl+K), Management ROI View Toggle, Theme Switch, Language & Cloud Sync CTA */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {externalTradeInEquityEgp && externalTradeInEquityEgp > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('demo')}
                  className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? `مقدم استبدال: ${externalTradeInEquityEgp.toLocaleString('en-US')} ج.م`
                      : `Trade-In: ${externalTradeInEquityEgp.toLocaleString('en-US')} EGP`}
                  </span>
                </button>
              )}

              {/* Narrated Showcase Tour trigger (mirrors the floating FAB) */}
              <ShowcaseHeaderButton isAr={isAr} />

              {/* Customer Experience vs. Management ROI Mode Toggle */}
              <button
                type="button"
                data-tour-id="tour-nav-management"
                onClick={handleToggleManagementMode}
                aria-label={
                  isAr ? 'التبديل بين واجهة العميل ومنظور الإدارة' : 'Toggle Management ROI View'
                }
                className={`min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-lg border text-[11px] sm:text-xs font-bold transition whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  managementMode
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-[#111726] border-white/15 text-slate-300 hover:border-[#D4AF37]'
                }`}
              >
                <Presentation className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="hidden sm:inline">
                  {managementMode
                    ? isAr
                      ? 'وضع الإدارة ✓'
                      : 'Admin ROI ✓'
                    : isAr
                    ? 'عرض الإدارة'
                    : 'Management'}
                </span>
              </button>

              {/* Global Command Search Trigger (Ctrl+K) */}
              <button
                type="button"
                onClick={() => {
                  setModalMode('search');
                  setModalOpen(true);
                }}
                aria-label={isAr ? 'البحث السريع الشامل' : 'Global Command Search'}
                className="min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#111726] border border-white/15 text-xs font-bold text-slate-200 hover:border-[#16A3AF] transition whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#16A3AF]" />
                <span className="hidden xl:inline">{isAr ? 'بحث' : 'Search'}</span>
              </button>

              {/* Light / Dark Showroom Theme Switcher */}
              <button
                type="button"
                onClick={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label={
                  themeMode === 'dark'
                    ? isAr
                      ? 'تفعيل وضع صالة العرض النهاري'
                      : 'Switch to Light Showroom Theme'
                    : isAr
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Theme'
                }
                className="min-h-[36px] px-2 py-1.5 rounded-lg bg-[#111726] border border-white/15 text-xs font-bold text-slate-200 hover:border-[#D4AF37] transition shrink-0 flex items-center justify-center cursor-pointer"
              >
                {themeMode === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[#16A3AF]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
                className="min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#111726] border border-white/15 text-xs font-bold text-slate-200 hover:border-[#D4AF37] transition whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{isAr ? 'EN' : 'عربي'}</span>
              </button>

              {authReady && (
                <button
                  type="button"
                  onClick={handleGoogleAuthToggle}
                  aria-label={isAr ? 'حفظ الحجز سحابياً' : 'Sync Deal to Cloud'}
                  className="min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#AE383C] text-white font-bold text-xs hover:bg-[#942d31] transition whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  {currentUser ? (
                    <>
                      <LogOut className="w-3.5 h-3.5" />
                      <span className="hidden 2xl:inline">
                        {isAr ? 'حسابي السحابي' : 'Cloud Account'}
                      </span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-3.5 h-3.5" />
                      <span className="hidden 2xl:inline">{isAr ? 'حفظ الحجز' : 'Sync Deal'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </header>

        {/* TRANSIENT NOTIFICATION BANNER */}
        {toastNotice && (
          <div className="bg-emerald-950/95 border-b border-emerald-500/40 text-emerald-200 px-4 py-2.5 text-xs font-medium">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{toastNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setToastNotice(null)}
                className="text-emerald-400 hover:text-white font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* MAIN WORKSPACE CONTENT */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 outline-none"
        >
          {activeTab === 'demo' && (
            <TariqPassDemo
              lang={lang}
              tourStepOverride={tourDemoStep}
              tourComparatorOverride={tourComparatorOpen}
              tourBrandFilterOverride={tourDemoBrandFilter}
              tourSelectedVehicleOverride={tourDemoSelectedVehicleId}
              onActiveStepChange={(s) => {
                demoStepRef.current = s;
              }}
              onComparatorOpenChange={(o) => {
                demoComparatorRef.current = o;
              }}
              onBrandFilterChange={(f) => {
                demoBrandFilterRef.current = f;
              }}
              onSelectedVehicleChange={(id) => {
                demoSelectedVehicleRef.current = id;
              }}
              managementMode={managementMode}
              vehiclesCatalog={vehiclesCatalog}
              onNavigateToMatrix={() => {
                setManagementMode(true);
                setActiveTab('strategy');
                setStrategySubTab('matrix_15');
              }}
              onNavigateToTradeIn={() => setActiveTab('aua_b2b')}
              onOpenWebsiteComparison={() => {
                setModalMode('comparison');
                setModalOpen(true);
              }}
              externalSelectedVehicleId={externalSelectedVehicleId}
              externalTradeInEquityEgp={externalTradeInEquityEgp}
              externalTradeInLabel={externalTradeInLabel}
              onCreateTicket={handleCreateTicket}
              onLogLostDemand={handleLogLostDemand}
            />
          )}

          <Suspense fallback={<TabLoadingSkeleton isAr={isAr} />}>
          {activeTab === 'maps' && (
            <GoogleMapsBranchNetworkHub
              lang={lang}
              onCreateTicket={handleCreateTicket}
            />
          )}

          {activeTab === 'aua_b2b' && (
            <AuaTradeInAndCorporateHub
              lang={lang}
              vehiclesCatalog={vehiclesCatalog}
              onApplyTradeInToDealPass={(equityEgp, carLabel) => {
                handleApplyTradeInToDealPass(equityEgp, carLabel);
                setActiveTab('demo');
              }}
              onCreateTicket={handleCreateTicket}
            />
          )}

          {activeTab === 'aftersales_crm' && (
            <Aftersales3sAndCrmHub
              lang={lang}
              tickets={tickets}
              onCreateTicket={handleCreateTicket}
              onUpdateTicketStatus={handleUpdateTicketStatus}
              onUpgradeFromServiceToShowroom={(equityEgp, carLabel) => {
                handleApplyTradeInToDealPass(equityEgp, carLabel);
                setExternalSelectedVehicleId('dfsk-e5-2027');
                setActiveTab('demo');
              }}
              onLogLostDemand={handleLogLostDemand}
            />
          )}

          {activeTab === 'nexus' && (
            <EnterpriseNexusHub
              lang={lang}
              vehiclesCatalog={vehiclesCatalog}
              externalSubTab={nexusSubTab}
              tickets={tickets}
              dealJackets={dealJackets}
              lostDemandSignals={lostDemandSignals}
              branchAnomalies={branchAnomalies}
              agentProposals={agentProposals}
              approvedAgentIds={approvedAgentIds}
              dismissedAgentIds={dismissedAgentIds}
              utmContext={utmContext}
              onChangeUtmContext={setUtmContext}
              onApproveAgentAction={handleApproveAgentAction}
              onDismissAgentAction={(id) =>
                setDismissedAgentIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
              }
              onToggleDealTrack={handleToggleDealTrack}
              onUpdateDealDisposition={handleUpdateDealDisposition}
              onClaimSlaTicket={handleClaimSlaTicket}
              onUpdateVehicleCatalogItem={handleUpdateVehicleCatalogItem}
              onResetCatalogOverrides={handleResetCatalogOverrides}
            />
          )}

          {activeTab === 'strategy' && (
            <div className="space-y-6">
              {/* Clean Executive Sub-Navigation inside the Strategy Module */}
              <div
                data-tour-id="tour-strategy-roi"
                className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-[#111726] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-[#D4AF37] font-semibold">
                    {isAr
                      ? 'ملف الدراسة الاستراتيجية الشاملة — Marketing Manager Innovation Project'
                      : 'Executive Strategic Investigation — Marketing Manager Innovation Project'}
                  </div>
                  <h1 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                    {isAr
                      ? 'نموذج القيمة، مصفوفة الـ 15 فرصة، وسجل الـ 73 دليلاً والـ 28 ملفاً'
                      : 'Value Model, 15-Opportunity Matrix & 73-Record Evidence Ledger'}
                  </h1>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                  {[
                    {
                      id: 'pitch_value' as const,
                      ar: 'العرض التنفيذي والملفات الـ 8',
                      en: 'Pitch, Value Model & 8 Files',
                    },
                    {
                      id: 'matrix_15' as const,
                      ar: 'مصفوفة الـ 15 فرصة',
                      en: '15-Opportunity Matrix',
                    },
                    {
                      id: 'evidence_73' as const,
                      ar: 'سجل الأدلة (73 مصدراً و28 ملفاً)',
                      en: 'Evidence Ledger (73 Sources & 28 Files)',
                    },
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setStrategySubTab(sub.id)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                        strategySubTab === sub.id
                          ? 'bg-[#AE383C] text-white'
                          : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:border-white/25'
                      }`}
                    >
                      {isAr ? sub.ar : sub.en}
                    </button>
                  ))}
                </div>
              </div>

              {strategySubTab === 'pitch_value' && (
                <ExecutivePitchAndValueView lang={lang} />
              )}

              {strategySubTab === 'matrix_15' && (
                <OpportunityMatrixView
                  lang={lang}
                  onLaunchDemo={() => setActiveTab('demo')}
                />
              )}

              {strategySubTab === 'evidence_73' && (
                <BlindSpotInvestigationHub lang={lang} />
              )}
            </div>
          )}
          </Suspense>
        </main>

        {/* COMMAND SEARCH & WEBSITE COMPARISON MODAL (code-split; loads on first open) */}
        {modalLoaded && (
          <Suspense fallback={null}>
            <ElTarekModernizationModal
          lang={lang}
          isOpen={modalOpen}
          initialMode={modalMode}
          themeMode={themeMode}
          vehiclesCatalog={vehiclesCatalog}
          onToggleTheme={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onClose={() => setModalOpen(false)}
          onNavigateTab={(tab) => {
            if (tab === 'strategy' || tab === 'nexus') setManagementMode(true);
            setActiveTab(tab);
          }}
          onSelectVehicleFromSearch={(vid) => setExternalSelectedVehicleId(vid)}
            />
          </Suspense>
        )}

        {/* STREAMLINED FOOTER: 100% Pure Customer Experience by Default; Executive Deliverables in Management ROI Mode */}
        <footer className="border-t border-white/10 bg-[#080B11] py-6 px-4 text-xs text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-bold text-slate-200">
                {isAr
                  ? 'شركة الطارق للسيارات (19850) — أكثر من 45 عاماً من الثقة في سوق السيارات المصري'
                  : 'El Tarek Automotive (19850) — 45+ Years of Trusted Excellence in Egypt'}
              </div>
              <div className="text-[11px] text-slate-400">
                {managementMode
                  ? isAr
                    ? 'منظور الإدارة التنفيذية والعائد التجاري · يتضمن دراسة الفرص، نموذج القيمة، والملفات التنفيذية الـ 8'
                    : 'Executive Management & Commercial ROI View · Includes Opportunity Matrix, Value Model & 8 Deliverables'
                  : isAr
                  ? 'الخط الساخن الموحد: 19850 · المبيعات والتمويل البنكي الفوري ومراكز الصيانة المعتمدة 3S (القاهرة والإسكندرية)'
                  : 'Unified Hotline: 19850 · Authorized Showroom Sales, 5-Bank Instant Financing & 3S Service Centers (Cairo & Alexandria)'}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleManagementMode}
                className="text-[#D4AF37] hover:underline font-bold cursor-pointer"
              >
                {managementMode
                  ? isAr
                    ? 'العودة لواجهة العميل النقية'
                    : 'Switch to Pure Customer View'
                  : isAr
                  ? 'تفعيل منظور الإدارة والعائد التجاري'
                  : 'Enable Management ROI View'}
              </button>
              {managementMode && (
                <>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => {
                      setModalMode('comparison');
                      setModalOpen(true);
                    }}
                    className="text-[#16A3AF] hover:underline font-bold cursor-pointer"
                  >
                    {isAr ? 'مقارنة موقع الطارق الحالي بالمنصة' : 'Live Website Comparison'}
                  </button>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('strategy')}
                    className="text-emerald-400 hover:underline font-bold cursor-pointer"
                  >
                    {isAr ? 'الدراسة الاستراتيجية' : 'Executive Strategy'}
                  </button>
                  <span>·</span>
                  <a
                    href={withBase('/deliverables/ELTAREK_BlindSpot_Discovery_Report.docx')}
                    download
                    className="text-[#D4AF37] hover:underline whitespace-nowrap"
                  >
                    Report.docx
                  </a>
                  <span>·</span>
                  <a
                    href={withBase('/deliverables/ELTAREK_Opportunity_Analysis.csv')}
                    download
                    className="text-[#D4AF37] hover:underline whitespace-nowrap"
                  >
                    Matrix.csv
                  </a>
                  <span>·</span>
                  <a
                    href={withBase('/deliverables/ELTAREK_Innovation_Solution_PRD.docx')}
                    download
                    className="text-[#D4AF37] hover:underline whitespace-nowrap"
                  >
                    PRD.docx
                  </a>
                  <span>·</span>
                  <a
                    href={withBase('/deliverables/ELTAREK_Executive_Pitch.pptx')}
                    download
                    className="text-[#D4AF37] hover:underline whitespace-nowrap"
                  >
                    Pitch.pptx
                  </a>
                  <span>·</span>
                  <a
                    href={withBase('/deliverables/ELTAREK_Pilot_and_KPI_Plan.xlsx')}
                    download
                    className="text-[#D4AF37] hover:underline whitespace-nowrap"
                  >
                    Pilot.xlsx
                  </a>
                </>
              )}
            </div>
          </div>
        </footer>

        {/* MOBILE & TABLET FIXED BOTTOM TAB BAR: Thumb-Zone Ergonomics per references/10_mobile_touch_apps.md */}
        <nav
          aria-label="Mobile Navigation"
          className={`lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#0B0F17]/95 backdrop-blur-md border-t border-white/10 grid ${
            managementMode ? 'grid-cols-6' : 'grid-cols-4'
          } items-center`}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  isActive ? 'text-[#AE383C]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[10px] font-bold tracking-tight whitespace-nowrap truncate max-w-[68px]">
                  {isAr ? item.shortAr : item.shortEn}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
      </ShowcaseProvider>
    </AppErrorBoundary>
  );
}
