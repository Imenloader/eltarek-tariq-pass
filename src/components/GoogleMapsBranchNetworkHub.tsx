import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMapsLibrary,
  useMap,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Navigation,
  Search,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Star,
  Route as RouteIcon,
  MessageSquare,
  Building2,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { BRANCHES_DATA, BranchRecord } from '../data/eltarekIntelligence';
import { LivePlatformTicket } from '../data/eltarekOperationsData';

interface Props {
  lang: 'ar' | 'en';
  onCreateTicket: (ticket: LivePlatformTicket) => void;
}

interface LatLngCoords {
  lat: number;
  lng: number;
}

interface LivePlaceRecord {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: LatLngCoords;
  rating: number | null;
  userRatingCount: number | null;
  businessStatus: string | null;
}

interface RouteMetrics {
  distanceMeters: number;
  durationMillis: number;
}

interface PlacesAutocompleteSuggestionItem {
  placePrediction?: {
    placeId: string;
    text: { text: string };
    toPlace: () => {
      id?: string;
      displayName?: string;
      formattedAddress?: string;
      location?: {
        lat: number | (() => number);
        lng: number | (() => number);
      } | null;
      fetchFields: (opts: { fields: string[] }) => Promise<unknown>;
    };
  } | null;
}

interface ImperativePolyline {
  setMap: (map: unknown) => void;
  getMap: () => unknown;
  setOptions: (opts: { strokeColor?: string; strokeWeight?: number }) => void;
}

const PRESET_SEARCH_QUERIES = [
  {
    id: 'all-eltarek',
    labelAr: 'فروع الطارق للسيارات مصر',
    labelEn: 'El Tarek Automotive Egypt',
    query: 'El Tarek Automotive Egypt',
  },
  {
    id: 'katameya-dfsk',
    labelAr: 'مجمع القطامية DFSK القاهرة',
    labelEn: 'DFSK El Tarek Katameya Cairo',
    query: 'El Tarek Automotive Katameya Cairo',
  },
  {
    id: 'mall-of-arabia',
    labelAr: 'معرض الطارق مول العرب 6 أكتوبر',
    labelEn: 'El Tarek Automotive Mall of Arabia',
    query: 'El Tarek Automotive Mall of Arabia',
  },
  {
    id: 'alexandria-3s',
    labelAr: 'أوتومول ونيسان الطارق الإسكندرية',
    labelEn: 'El Tarek Automotive Alexandria',
    query: 'El Tarek Automotive Alexandria',
  },
];

function LiveGoogleMapsCanvas({
  isRtl,
  activeQuery,
  selectedPlace,
  onSelectPlace,
  onPlacesLoaded,
  originPlace,
  onSelectOriginPlace,
  onRouteSummary,
}: {
  isRtl: boolean;
  activeQuery: string;
  selectedPlace: LivePlaceRecord | null;
  onSelectPlace: (place: LivePlaceRecord | null) => void;
  onPlacesLoaded: (places: LivePlaceRecord[]) => void;
  originPlace: LivePlaceRecord | null;
  onSelectOriginPlace: (place: LivePlaceRecord | null) => void;
  onRouteSummary: (metrics: RouteMetrics | null) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();

  const [places, setPlaces] = useState<LivePlaceRecord[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  // Autocomplete state for customer origin search
  const [originInput, setOriginInput] = useState('');
  const [suggestions, setSuggestions] = useState<PlacesAutocompleteSuggestionItem[]>([]);
  const [autoError, setAutoError] = useState<string | null>(null);
  const sessionTokenRef = useRef<unknown>(null);
  const lastAutoKeyRef = useRef<string | null>(null);

  // Deduplication refs for Place.searchByText
  const lastSearchKeyRef = useRef<string | null>(null);
  const inFlightSearchRef = useRef<{
    key: string;
    promise: Promise<{
      places?: Array<{
        id?: string;
        displayName?: string;
        formattedAddress?: string;
        location?: {
          lat: number | (() => number);
          lng: number | (() => number);
        } | null;
        rating?: number | null;
        userRatingCount?: number | null;
        businessStatus?: string | null;
      }>;
    }>;
  } | null>(null);

  // Deduplication and imperative Polyline ref for Route.computeRoutes
  const polylinesRef = useRef<ImperativePolyline[]>([]);
  const lastRouteKeyRef = useRef<string | null>(null);
  const inFlightRouteRef = useRef<{
    key: string;
    promise: Promise<{
      routes?: Array<{
        createPolylines: () => ImperativePolyline[];
        viewport?: unknown;
        distanceMeters?: number;
        durationMillis?: number;
      }>;
    }>;
  } | null>(null);

  const onPlacesLoadedRef = useRef(onPlacesLoaded);
  const onSelectPlaceRef = useRef(onSelectPlace);
  const onRouteSummaryRef = useRef(onRouteSummary);

  useEffect(() => {
    onPlacesLoadedRef.current = onPlacesLoaded;
    onSelectPlaceRef.current = onSelectPlace;
    onRouteSummaryRef.current = onRouteSummary;
  });

  // 1. Live Places API (New) Text Search (`Place.searchByText`)
  const trimmedQuery = activeQuery.trim();
  const languageCode = isRtl ? 'ar' : 'en';

  useEffect(() => {
    if (!placesLib || !trimmedQuery) return;

    const requestKey = `${trimmedQuery}::${languageCode}::${retryToken}`;
    if (lastSearchKeyRef.current === requestKey) return;

    let cancelled = false;
    const reusesInFlight = inFlightSearchRef.current?.key === requestKey;
    let activePromise: NonNullable<typeof inFlightSearchRef.current>['promise'];

    if (reusesInFlight && inFlightSearchRef.current) {
      activePromise = inFlightSearchRef.current.promise;
    } else {
      const request = {
        textQuery: trimmedQuery,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'businessStatus',
        ],
        language: languageCode,
        region: 'EG',
        maxResultCount: 8,
      };
      const placeClass = (placesLib as unknown as {
        Place: {
          searchByText: (req: typeof request) => NonNullable<typeof inFlightSearchRef.current>['promise'];
        };
      }).Place;
      activePromise = placeClass.searchByText(request);
      inFlightSearchRef.current = { key: requestKey, promise: activePromise };
    }

    setSearchLoading(true);
    setSearchError(null);

    activePromise
      .then((res) => {
        if (cancelled) return;
        if (inFlightSearchRef.current?.key === requestKey) {
          inFlightSearchRef.current = null;
        }
        lastSearchKeyRef.current = requestKey;
        setSearchLoading(false);

        const mapped: LivePlaceRecord[] = (res?.places ?? [])
          .filter((p) => p.location != null)
          .map((p) => {
            const loc = p.location!;
            const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
            const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
            return {
              id: p.id || `${lat},${lng}`,
              displayName: p.displayName || trimmedQuery,
              formattedAddress: p.formattedAddress || '',
              location: { lat, lng },
              rating: p.rating ?? null,
              userRatingCount: p.userRatingCount ?? null,
              businessStatus: p.businessStatus ?? null,
            };
          });

        setPlaces(mapped);
        onPlacesLoadedRef.current(mapped);
        if (mapped.length > 0) {
          onSelectPlaceRef.current(mapped[0]);
          if (map) {
            map.panTo(mapped[0].location);
            map.setZoom(11);
          }
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightSearchRef.current?.key === requestKey) {
          inFlightSearchRef.current = null;
        }
        // Keep lastSearchKeyRef latched so failed requests never auto-retry
        lastSearchKeyRef.current = requestKey;
        setSearchLoading(false);
        setSearchError(
          err instanceof Error
            ? err.message
            : 'Unable to load Places API (New) results. Check your API key or network.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, trimmedQuery, languageCode, retryToken]);

  // 2. Debounced Places API (New) Autocomplete (`AutocompleteSuggestion.fetchAutocompleteSuggestions`)
  const trimmedOrigin = originInput.trim();
  useEffect(() => {
    if (!placesLib) return;
    if (!trimmedOrigin) {
      lastAutoKeyRef.current = null;
      setSuggestions([]);
      setAutoError(null);
      return;
    }

    const autoKey = `${trimmedOrigin}::${languageCode}`;
    if (lastAutoKeyRef.current === autoKey) return;

    let cancelled = false;
    let completed = false;

    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      lastAutoKeyRef.current = autoKey;

      const typedPlacesLib = placesLib as unknown as {
        AutocompleteSessionToken: new () => unknown;
        AutocompleteSuggestion: {
          fetchAutocompleteSuggestions: (req: {
            input: string;
            language: string;
            region: string;
            sessionToken: unknown;
          }) => Promise<{ suggestions?: PlacesAutocompleteSuggestionItem[] }>;
        };
      };

      if (!sessionTokenRef.current) {
        sessionTokenRef.current = new typedPlacesLib.AutocompleteSessionToken();
      }

      typedPlacesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
        input: trimmedOrigin,
        language: languageCode,
        region: 'EG',
        sessionToken: sessionTokenRef.current,
      })
        .then((res) => {
          if (cancelled) return;
          completed = true;
          setSuggestions(res?.suggestions ?? []);
        })
        .catch((err: unknown) => {
          if (cancelled) return;
          completed = true;
          setSuggestions([]);
          setAutoError(
            err instanceof Error ? err.message : 'Unable to fetch autocomplete predictions.'
          );
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (!completed && lastAutoKeyRef.current === autoKey) {
        lastAutoKeyRef.current = null;
      }
    };
  }, [placesLib, trimmedOrigin, languageCode]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: PlacesAutocompleteSuggestionItem) => {
      if (!placesLib || !suggestion.placePrediction) return;
      const place = suggestion.placePrediction.toPlace();
      try {
        await place.fetchFields({
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
        });
        if (place.location) {
          const lat =
            typeof place.location.lat === 'function'
              ? place.location.lat()
              : Number(place.location.lat);
          const lng =
            typeof place.location.lng === 'function'
              ? place.location.lng()
              : Number(place.location.lng);
          onSelectOriginPlace({
            id: place.id || `${lat},${lng}`,
            displayName: place.displayName || suggestion.placePrediction.text.text,
            formattedAddress: place.formattedAddress || '',
            location: { lat, lng },
            rating: null,
            userRatingCount: null,
            businessStatus: null,
          });
        }
        setOriginInput('');
        setSuggestions([]);
        sessionTokenRef.current = null;
        lastAutoKeyRef.current = null;
      } catch (err: unknown) {
        console.error('Origin place fetchFields halted:', err);
      }
    },
    [placesLib, onSelectOriginPlace]
  );

  // 3. Modern Routes API (`Route.computeRoutes`) with primitive dependency keys & useRef Polylines
  const originKey = originPlace
    ? `${originPlace.location.lat},${originPlace.location.lng}`
    : '';
  const destinationKey = selectedPlace
    ? `${selectedPlace.location.lat},${selectedPlace.location.lng}`
    : '';

  useEffect(() => {
    if (!originKey || !destinationKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastRouteKeyRef.current = null;
      inFlightRouteRef.current = null;
      onRouteSummaryRef.current(null);
      return;
    }

    if (!routesLib || !map) return;

    const routeKey = `${originKey}->${destinationKey}:DRIVING`;
    if (lastRouteKeyRef.current === routeKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    const reusesInFlight = inFlightRouteRef.current?.key === routeKey;
    let activePromise: NonNullable<typeof inFlightRouteRef.current>['promise'];

    if (reusesInFlight && inFlightRouteRef.current) {
      activePromise = inFlightRouteRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastRouteKeyRef.current = null;

      const [oLat, oLng] = originKey.split(',').map(Number);
      const [dLat, dLng] = destinationKey.split(',').map(Number);

      const typedRoutesLib = routesLib as unknown as {
        Route: {
          computeRoutes: (req: {
            origin: LatLngCoords;
            destination: LatLngCoords;
            travelMode: string;
            fields: string[];
          }) => NonNullable<typeof inFlightRouteRef.current>['promise'];
        };
      };

      activePromise = typedRoutesLib.Route.computeRoutes({
        origin: { lat: oLat, lng: oLng },
        destination: { lat: dLat, lng: dLng },
        travelMode: 'DRIVING',
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      });
      inFlightRouteRef.current = { key: routeKey, promise: activePromise };
    }

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRouteRef.current?.key === routeKey) {
          inFlightRouteRef.current = null;
        }
        lastRouteKeyRef.current = routeKey;

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onRouteSummaryRef.current(null);
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: ImperativePolyline) => {
          polyline.setOptions({
            strokeColor: '#E11D48',
            strokeWeight: 5,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport as Parameters<typeof map.fitBounds>[0]);
        }

        onRouteSummaryRef.current({
          distanceMeters: primaryRoute.distanceMeters ?? 0,
          durationMillis: primaryRoute.durationMillis ?? 0,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRouteRef.current?.key === routeKey) {
          inFlightRouteRef.current = null;
        }
        lastRouteKeyRef.current = routeKey;
        console.error('Route.computeRoutes failed:', err);
        onRouteSummaryRef.current(null);
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originKey, destinationKey]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800 flex flex-col justify-between h-[480px]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-3 py-1 rounded-md border border-amber-400/30">
            <AlertTriangle className="w-3.5 h-3.5" />
            {isRtl
              ? 'خرائط جوجل جاهزة للتفعيل عبر مفتاح VITE_GOOGLE_MAPS_API_KEY'
              : 'Google Maps SDK Awaiting Active VITE_GOOGLE_MAPS_API_KEY'}
          </span>
          <h4 className="text-lg font-extrabold mt-3">
            {isRtl
              ? 'محرك الخرائط التفاعلي (@vis.gl/react-google-maps + Places API New + Routes API)'
              : 'Interactive Maps Engine (@vis.gl/react-google-maps + Places New + Routes API)'}
          </h4>
          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
            {isRtl
              ? 'تم بناء المكون وفق أحدث معايير Google Maps Platform (AdvancedMarkerElement, Place.searchByText, AutocompleteSuggestion, Route.computeRoutes). لتشغيل الخريطة الحية، يرجى تفعيل المفتاح من لوحة إعدادات Google Maps في AI Studio.'
              : 'Built with zero-legacy Google Maps Platform SDKs (AdvancedMarkerElement, Place.searchByText, AutocompleteSuggestion, Route.computeRoutes). Enable your key in the AI Studio Google Maps Settings Panel to stream live tiles.'}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
          {PRESET_SEARCH_QUERIES.slice(1).map((q) => (
            <div
              key={q.id}
              className="bg-slate-950/90 border border-slate-800 rounded-lg p-3.5 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-mono text-rose-400">{q.query}</div>
                <div className="text-xs font-bold text-white mt-1">
                  {isRtl ? q.labelAr : q.labelEn}
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q.query)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300"
              >
                <ExternalLink className="w-3 h-3" />
                {isRtl ? 'فتح الموقع على خرائط جوجل' : 'Open on Google Maps'}
              </a>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-3 flex items-center justify-between">
          <span>
            {isRtl
              ? 'يخضع استخدام ميزات خرائط جوجل لشروط خدمة Google Maps الإضافية وسياسة خصوصية Google.'
              : 'Use of Google Maps features is subject to Google Maps End User Additional Terms and Google Privacy Policy.'}
          </span>
          <span className="font-mono text-slate-500" dir="ltr">
            mapId="DEMO_MAP_ID"
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Live Origin Autocomplete Input (Places API New) */}
      <div className="bg-slate-900 text-white p-3.5 rounded-xl border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2">
            <Navigation className="w-4 h-4 text-rose-400 shrink-0" />
            <input
              type="text"
              value={originInput}
              onChange={(e) => setOriginInput(e.target.value)}
              placeholder={
                isRtl
                  ? 'أدخل موقع انطلاقك لحساب المسار والزمن عبر Routes API (مثال: المهندسين، سموحة)...'
                  : 'Enter your starting point to calculate live route via Routes API (e.g. Maadi, Smouha)...'
              }
              className="bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none w-full"
            />
          </div>
          {suggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-full mt-1 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-30 max-h-48 overflow-y-auto divide-y divide-slate-800">
              {suggestions.map((s, idx) => {
                const pred = s.placePrediction;
                if (!pred) return null;
                return (
                  <li key={pred.placeId || idx}>
                    <button
                      type="button"
                      onClick={() => void handleSelectSuggestion(s)}
                      className="w-full text-start px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                    >
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span className="truncate">{pred.text.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {originPlace && (
          <div className="flex items-center gap-2 text-xs bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 px-3 py-1.5 rounded-lg">
            <RouteIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-[200px]">{originPlace.displayName}</span>
            <button
              type="button"
              onClick={() => onSelectOriginPlace(null)}
              className="text-[11px] underline text-emerald-200 hover:text-white ms-1"
            >
              {isRtl ? 'مسح' : 'Clear'}
            </button>
          </div>
        )}
        {searchError && (
          <button
            type="button"
            onClick={() => {
              lastSearchKeyRef.current = null;
              setRetryToken((c) => c + 1);
            }}
            className="inline-flex items-center gap-1 text-xs bg-amber-500/20 text-amber-300 px-3 py-1.5 rounded-lg border border-amber-400/30"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {isRtl ? 'إعادة المحاولة' : 'Retry Places Search'}
          </button>
        )}
      </div>

      {autoError && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          {autoError}
        </div>
      )}

      {/* Sized Map Container (CF2 & CF9 compliant) */}
      <div
        className="relative rounded-xl overflow-hidden border border-slate-300 shadow-sm bg-slate-100"
        style={{ width: '100%', height: '480px' }}
      >
        <GoogleMap
          defaultCenter={{ lat: 30.0444, lng: 31.2357 }}
          defaultZoom={8}
          mapId="DEMO_MAP_ID"
          gestureHandling="greedy"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          {/* Render AdvancedMarkers strictly from live Places API (New) responses */}
          {places.map((p) => (
            <AdvancedMarker
              key={p.id}
              position={p.location}
              title={p.displayName}
              onClick={() => onSelectPlace(p)}
            >
              <Pin
                background={selectedPlace?.id === p.id ? '#E11D48' : '#0F172A'}
                borderColor="#FFFFFF"
                glyphColor="#FFFFFF"
              />
            </AdvancedMarker>
          ))}

          {originPlace && (
            <AdvancedMarker position={originPlace.location} title={originPlace.displayName}>
              <Pin background="#10B981" borderColor="#FFFFFF" glyphColor="#FFFFFF" />
            </AdvancedMarker>
          )}

          {selectedPlace && (
            <InfoWindow
              position={selectedPlace.location}
              onCloseClick={() => onSelectPlace(null)}
            >
              <div className="p-1 max-w-[240px] text-slate-900">
                <div className="font-bold text-xs">{selectedPlace.displayName}</div>
                {selectedPlace.formattedAddress && (
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    {selectedPlace.formattedAddress}
                  </div>
                )}
                {selectedPlace.rating != null && (
                  <div className="flex items-center gap-1 mt-1 text-[11px] font-semibold text-amber-600">
                    <span>★ {selectedPlace.rating.toFixed(1)}</span>
                    {selectedPlace.userRatingCount != null && (
                      <span className="text-slate-500">
                        ({selectedPlace.userRatingCount})
                      </span>
                    )}
                  </div>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {(!isLoaded || searchLoading) && (
          <div className="absolute top-3 right-3 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-lg border border-slate-700 shadow">
            {isRtl ? 'جاري البحث عبر Places API (New)...' : 'Querying Places API (New)...'}
          </div>
        )}
      </div>
    </div>
  );
}

export default function GoogleMapsBranchNetworkHub({ lang, onCreateTicket }: Props) {
  const isRtl = lang === 'ar';
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

  const [activeQuery, setActiveQuery] = useState<string>(PRESET_SEARCH_QUERIES[0].query);
  const [customQueryInput, setCustomQueryInput] = useState<string>('');
  const [livePlaces, setLivePlaces] = useState<LivePlaceRecord[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<LivePlaceRecord | null>(null);
  const [originPlace, setOriginPlace] = useState<LivePlaceRecord | null>(null);
  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics | null>(null);

  // Governance & Duplicate Pin Consolidation state (S-028 .. S-036)
  const [mergedPins, setMergedPins] = useState<Record<string, boolean>>({
    'BR-12': false,
    'BR-13': false,
    'BR-10': false,
    'BR-15': false,
  });
  const [vocRepliedBranches, setVocRepliedBranches] = useState<Record<string, boolean>>({});
  const [selectedAuditBranch, setSelectedAuditBranch] = useState<BranchRecord>(BRANCHES_DATA[3]); // Mall of Arabia BR-12
  const [fastTrackConfirmed, setFastTrackConfirmed] = useState<string | null>(null);

  const handleMergeDuplicatePin = (branchId: string) => {
    setMergedPins((prev) => ({ ...prev, [branchId]: true }));
  };

  const handleDispatchFastTrackBooking = (branch: BranchRecord) => {
    const code = `TP-MAP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: LivePlatformTicket = {
      id: code,
      createdAt: isRtl ? 'الآن · خرائط جوجل' : 'Just now · Google Maps Hub',
      type: 'VOC_ESCALATION',
      customerName: isRtl ? 'زائر مسار سريع — حجز خريطة الفروع' : 'Fast-Track Branch Visitor',
      customerPhone: '19850-FAST-TRACK',
      branchId: branch.id,
      branchNameAr: branch.nameAr,
      branchNameEn: branch.nameEn,
      summaryAr: `حجز زيارة مسار سريع لتفادي ازدحام الفرع (${branch.nameAr}) + إشعار فريق الاستقبال قبل الوصول بـ 15 دقيقة`,
      summaryEn: `Fast-Track branch visit slot (${branch.nameEn}) + 15-min pre-arrival showroom reception alert`,
      amountEgp: 0,
      status: 'ASSIGNED_SLA_15M',
    };
    onCreateTicket(newTicket);
    setFastTrackConfirmed(code);
  };

  return (
    <div data-tour-id="tour-maps-hub" className="space-y-6 sm:space-y-8">
      {/* Header Banner */}
      <div className="bg-[#111726] text-white rounded-2xl p-5 sm:p-8 border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#D4AF37]">
              {isRtl
                ? 'شبكة الفروع ومراكز الصيانة المعتمدة · 14 موقعاً في القاهرة والإسكندرية والدلتا'
                : 'Official Showroom & 3S Service Network · 14 Locations in Cairo, Alexandria & Delta'}
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold">
              {isRtl
                ? 'دليل الفروع ومراكز خدمة 3S التفاعلي وحجز المسار السريع'
                : 'Interactive Showroom & 3S Service Locator + Fast-Track Visit Pass'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
              {isRtl
                ? 'استكشف أقرب معرض أو مركز صيانة متكامل (3S) لشركة الطارق للسيارات عبر خرائط Google، واحسب مسار القيادة وزمن الوصول، أو احجز موعد زيارة مسار سريع (Fast-Track) للاستقبال الفوري دون انتظار.'
                : 'Locate the nearest El Tarek showroom or 3S service facility via Google Maps, calculate real-time driving routes, or book a Fast-Track Showroom Pass for zero-wait reception.'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 bg-[#0B0F17] p-3.5 rounded-xl border border-white/10 text-xs shrink-0">
            <div>
              <div className="text-slate-400">
                {isRtl ? 'تقييمات العملاء الموثقة' : 'Customer Reviews'}
              </div>
              <div className="text-base sm:text-lg font-extrabold text-white font-mono tabular-nums mt-0.5" dir="ltr">
                3,697 Reviews
              </div>
            </div>
            <div>
              <div className="text-slate-400">
                {isRtl ? 'التزام الرد وخدمة العملاء' : 'Customer Care SLA'}
              </div>
              <div className="text-base sm:text-lg font-extrabold text-emerald-400 font-mono tabular-nums mt-0.5" dir="ltr">
                &lt; 24h SLA
              </div>
            </div>
          </div>
        </div>

        {/* Preset Query Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {PRESET_SEARCH_QUERIES.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setActiveQuery(preset.query)}
              className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeQuery === preset.query
                  ? 'bg-[#D4AF37] text-[#0B0F17]'
                  : 'bg-[#0B0F17] text-slate-300 border border-white/10 hover:border-white/25'
              }`}
            >
              {isRtl ? preset.labelAr : preset.labelEn}
            </button>
          ))}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (customQueryInput.trim()) {
                setActiveQuery(customQueryInput.trim());
              }
            }}
            className="flex items-center gap-2 ms-auto w-full md:w-auto mt-2 md:mt-0"
          >
            <div className="flex items-center gap-2 bg-[#0B0F17] border border-white/15 rounded-xl px-3 min-h-[42px] flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={customQueryInput}
                onChange={(e) => setCustomQueryInput(e.target.value)}
                placeholder={
                  isRtl ? 'ابحث عن فرع أو منطقة...' : 'Search branch or city...'
                }
                className="bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
            <button
              type="submit"
              className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              {isRtl ? 'بحث' : 'Search'}
            </button>
          </form>
        </div>
      </div>

      {/* Main Two-Column Layout: Live Map on Left, Live Places + Branch Directory on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {apiKey.trim() ? (
            <APIProvider
              apiKey={apiKey}
              language={isRtl ? 'ar' : 'en'}
              region="EG"
            >
              <LiveGoogleMapsCanvas
                isRtl={isRtl}
                activeQuery={activeQuery}
                selectedPlace={selectedPlace}
                onSelectPlace={setSelectedPlace}
                onPlacesLoaded={setLivePlaces}
                originPlace={originPlace}
                onSelectOriginPlace={setOriginPlace}
                onRouteSummary={setRouteMetrics}
              />
            </APIProvider>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#111726] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    {isRtl
                      ? 'خريطة Google التفاعلية وحساب المسارات الحية'
                      : 'Interactive Google Map & Live Route Calculation'}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {isRtl
                      ? 'لتفعيل الخريطة التفاعلية الحية، اربط مفتاح Google Maps من لوحة الإعدادات'
                      : 'Connect Your Google Maps Key in Settings to Enable Live Interactive Map'}
                  </h3>
                </div>
                <span className="text-xs font-mono text-amber-300">
                  VITE_GOOGLE_MAPS_API_KEY
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {isRtl
                  ? 'تعمل الخريطة التفاعلية عبر Google Maps Platform (Places API New وRoutes API) لعرض المواقع الدقيقة لفروع الطارق للسيارات وحساب زمن الوصول من موقعك الحالي. يمكنك تفعيل المفتاح من لوحة إعدادات Google Maps في AI Studio، أو تصفح دليل الفروع الموثق وحجز موعد زيارة فوري من القائمة المجاورة.'
                  : 'Powered by Google Maps Platform (Places API New & Routes API) for live showroom discovery and driving ETA calculation. Enable your key in the AI Studio Google Maps panel, or browse the verified 14-branch directory and book a Fast-Track visit directly.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10">
                  <div className="font-bold text-[#D4AF37]">
                    {isRtl ? '1. البحث الجغرافي الحي' : '1. Live Places Search'}
                  </div>
                  <p className="text-slate-400 mt-1">
                    {isRtl
                      ? 'استعلام فوري عن الفروع ومراكز الصيانة والتقييمات المحدثة.'
                      : 'Real-time showroom lookup with verified ratings and addresses.'}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10">
                  <div className="font-bold text-emerald-400">
                    {isRtl ? '2. حساب المسار وزمن الوصول' : '2. Driving Route & ETA'}
                  </div>
                  <p className="text-slate-400 mt-1">
                    {isRtl
                      ? 'حساب مسافة القيادة والوقت المتوقع للوصول إلى الفرع المختار.'
                      : 'Live turn-by-turn distance and travel duration to any branch.'}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-white/10">
                  <div className="font-bold text-sky-400">
                    {isRtl ? '3. حجز المسار السريع VIP' : '3. VIP Fast-Track Pass'}
                  </div>
                  <p className="text-slate-400 mt-1">
                    {isRtl
                      ? 'إشعار فريق استقبال الفرع قبل وصولك لتفادي أي انتظار.'
                      : 'Pre-arrival showroom reception alert for zero waiting time.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <a
                  href="https://console.cloud.google.com/google/maps-apis/api-list?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B0F17] font-bold hover:bg-[#e3be42] transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>
                    {isRtl
                      ? 'فتح إعدادات Google Cloud Maps'
                      : 'Open Google Cloud Maps APIs'}
                  </span>
                </a>
              </div>
            </div>
          )}

          {/* Route Summary Banner (from Routes API `Route.computeRoutes`) */}
          {routeMetrics && (
            <div className="bg-emerald-950 text-emerald-100 border border-emerald-700 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <RouteIcon className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs font-bold text-emerald-400">
                    {isRtl
                      ? 'مسار القيادة وزمن الوصول المتوقع'
                      : 'Live Driving Route & Estimated Arrival'}
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {originPlace?.displayName} → {selectedPlace?.displayName}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-sm tabular-nums" dir="ltr">
                <span className="bg-emerald-900/80 px-3 py-1 rounded-md border border-emerald-700 font-bold">
                  {(routeMetrics.distanceMeters / 1000).toFixed(1)} km
                </span>
                <span className="bg-emerald-900/80 px-3 py-1 rounded-md border border-emerald-700 font-bold">
                  {Math.max(1, Math.round(routeMetrics.durationMillis / 60000))} mins
                </span>
              </div>
            </div>
          )}

          {/* Live Places API (New) Results Feed */}
          {livePlaces.length > 0 && (
            <div className="bg-[#111726] rounded-xl border border-white/10 p-5">
              <h3 className="text-sm font-extrabold text-white flex items-center justify-between">
                <span>
                  {isRtl
                    ? `نتائج البحث على الخريطة لـ "${activeQuery}"`
                    : `Live Map Search Results for "${activeQuery}"`}
                </span>
                <span className="text-xs font-mono text-slate-400 tabular-nums" dir="ltr">
                  {livePlaces.length} locations
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                {livePlaces.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlace(p)}
                    className={`min-h-[60px] text-start p-3 rounded-lg border transition-all cursor-pointer ${
                      selectedPlace?.id === p.id
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                        : 'border-white/10 hover:border-white/25 bg-[#0B0F17]'
                    }`}
                  >
                    <div className="font-bold text-xs text-white flex items-center justify-between gap-2">
                      <span className="truncate">{p.displayName}</span>
                      {p.rating != null && (
                        <span
                          className="inline-flex items-center gap-0.5 text-[11px] font-mono font-bold text-[#D4AF37] tabular-nums shrink-0"
                          dir="ltr"
                        >
                          ★ {p.rating.toFixed(1)} ({p.userRatingCount ?? 0})
                        </span>
                      )}
                    </div>
                    {p.formattedAddress && (
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {p.formattedAddress}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: 14-Branch Official Directory & Fast-Track Booking */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#111726] rounded-2xl border border-white/10 p-5">
            <div className="text-xs font-semibold text-[#D4AF37]">
              {isRtl ? 'الدليل الرسمي المعتمد للفروع ومراكز الخدمة' : 'Official Verified Branch & 3S Directory'}
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-white mt-1">
              {isRtl
                ? 'فروع ومراكز خدمة الطارق للسيارات (14 موقعاً)'
                : 'El Tarek Showrooms & 3S Service Network (14 Locations)'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isRtl
                ? 'اختر الفرع المناسب لك لحجز موعد استقبال مسار سريع (Fast-Track) أو توحيد النقاط المكررة.'
                : 'Select any branch to book a Fast-Track reception slot or inspect branch details.'}
            </p>

            <div className="mt-4 space-y-2.5 max-h-[380px] overflow-y-auto pe-1">
              {BRANCHES_DATA.map((b) => {
                const isSelected = selectedAuditBranch.id === b.id;
                const isMerged = mergedPins[b.id];
                const isReplied = vocRepliedBranches[b.id];
                return (
                  <div
                    key={b.id}
                    data-tour-id={`tour-branch-${b.id}`}
                    onClick={() => setSelectedAuditBranch(b)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return;
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedAuditBranch(b);
                      }
                    }}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white'
                        : 'border-white/10 bg-[#0B0F17] hover:border-white/25 text-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-[#D4AF37] font-semibold">
                          <span>{isRtl ? b.govAr : b.govEn}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="font-mono">{b.id}</span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-extrabold mt-0.5 text-white">
                          {isRtl ? b.nameAr : b.nameEn}
                        </h4>
                      </div>
                      <div className="text-end shrink-0" dir="ltr">
                        {b.rating != null ? (
                          <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#D4AF37] tabular-nums">
                            <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                            {b.rating.toFixed(1)} ({b.reviews})
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold text-emerald-400">
                            {isRtl ? 'متاح أونلاين' : 'Online Active'}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs mt-1 text-slate-300">
                      {isRtl ? b.activityAr : b.activityEn}
                    </p>

                    {b.duplicatePinNoteAr && (
                      <div
                        className={`mt-2 p-2.5 rounded-lg text-[11px] flex items-center justify-between gap-2 ${
                          isMerged
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                        }`}
                      >
                        <span>
                          {isMerged
                            ? isRtl
                              ? '✓ تم توحيد موقع الفرع في النقطة الرسمية المعتمدة'
                              : '✓ Consolidated into Canonical Official Map Pin'
                            : isRtl
                              ? b.duplicatePinNoteAr
                              : b.duplicatePinNoteEn}
                        </span>
                        {!isMerged && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMergeDuplicatePin(b.id);
                            }}
                            className="min-h-[32px] px-2.5 py-1 rounded bg-[#D4AF37] hover:bg-[#e3be42] text-[#0B0F17] font-bold text-[11px] shrink-0 cursor-pointer"
                          >
                            {isRtl ? 'توحيد النقطة' : 'Merge Pin'}
                          </button>
                        )}
                      </div>
                    )}

                    {isReplied && (
                      <div className="mt-1.5 text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isRtl
                          ? 'خدمة الرد السريع لعملاء الفرع مفعّلة (خلال 24 ساعة)'
                          : '24h Customer Care Response Active'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Bar for Selected Branch */}
            <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleDispatchFastTrackBooking(selectedAuditBranch)}
                  className="min-h-[44px] flex-1 bg-[#D4AF37] hover:bg-[#e3be42] text-[#0B0F17] text-xs font-extrabold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>
                    {isRtl
                      ? `حجز زيارة مسار سريع — ${selectedAuditBranch.nameAr.split('(')[0].trim()}`
                      : `Book Fast-Track Visit — ${selectedAuditBranch.id}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setVocRepliedBranches((prev) => ({
                      ...prev,
                      [selectedAuditBranch.id]: true,
                    }))
                  }
                  className="min-h-[44px] bg-[#0B0F17] hover:bg-white/10 border border-white/15 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{isRtl ? 'تفعيل إشعار الاستقبال' : 'Notify Reception'}</span>
                </button>
              </div>

              {fastTrackConfirmed && (
                <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 rounded-lg p-3 text-xs flex items-center justify-between gap-2">
                  <span>
                    {isRtl
                      ? `تم إصدار تذكرة المسار السريع (${fastTrackConfirmed}) وإشعار استقبال الفرع!`
                      : `Fast-Track Visitor Pass (${fastTrackConfirmed}) sent to showroom reception!`}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              )}
            </div>
          </div>

          {/* Official Brand Verification Notice */}
          <div className="bg-[#111726] border border-[#D4AF37]/30 rounded-2xl p-4">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#D4AF37]">
                  {isRtl
                    ? 'تنبيه الفروع الرسمية المعتمدة في القاهرة الكبرى'
                    : 'Official Greater Cairo Showroom Verification Notice'}
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {isRtl
                    ? 'فروع شركة الطارق للسيارات (19850) الرسمية في القاهرة الكبرى هي: مجمع القطامية، العجوزة، مول العرب (6 أكتوبر)، والشيخ زايد فقط. الشركة غير مسؤولة عن أي معارض أخرى تحمل أسماء مشابهة في مدينة نصر.'
                    : 'Official El Tarek Automotive (19850) locations in Greater Cairo are strictly Katameya Flagship Hub, Agouza, Mall of Arabia (6th of October), and Sheikh Zayed. Lookalike showrooms in Nasr City are unaffiliated.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
