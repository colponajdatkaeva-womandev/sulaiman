import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/i18n';
import { COMING_SOON } from '../data/launch';

interface LocationSectionProps {
  lang: Language;
}

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI: string;
}

const LOCATION_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    addressLabel: string;
    defaultAddress: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    openInMaps: string;
    markerTitle: string;
    infoSubtitle: string;
    mapPlace: string;
    loadError: string;
    searchQuery: string;
  }
> = {
  ru: {
    kicker: 'Как нас найти',
    title: 'Казарман — автомойка и кафе «Сулайман»',
    lead: 'Мы находимся в Казармане. Откройте карту, чтобы посмотреть расположение или проложить маршрут.',
    addressLabel: 'Адрес',
    defaultAddress: 'Казарман, Кыргызстан (рядом с кафе «Сулайман»)',
    hoursLabel: 'Режим работы',
    hoursValue: 'Ежедневно, 08:00–23:00',
    phoneLabel: 'Телефон',
    openInMaps: 'Открыть в Google Картах',
    markerTitle: 'Автомойка и кафе «Сулайман» — Казарман',
    infoSubtitle: '3 закрытых бокса и кафе рядом',
    mapPlace: 'Казарман, Кыргызстан',
    loadError: 'Не удалось уточнить координаты на карте. Проверьте подключение к сети.',
    searchQuery: 'Kazarman, Kyrgyzstan',
  },
  ky: {
    kicker: 'Бизди кантип тапса болот',
    title: 'Казарман — унаа жуучу жай жана «Сулайман» кафеси',
    lead: 'Биз Казарманда жайгашканбыз. Картадан жайгашкан жерибизди көрүңүз же маршрут түзүңүз.',
    addressLabel: 'Дарек',
    defaultAddress: 'Казарман, Кыргызстан («Сулайман» кафесинин жанында)',
    hoursLabel: 'Иш убактысы',
    hoursValue: 'Күн сайын, 08:00–23:00',
    phoneLabel: 'Телефон',
    openInMaps: 'Google Картадан ачуу',
    markerTitle: '«Сулайман» унаа жуучу жайы жана кафеси — Казарман',
    infoSubtitle: '3 жабык бокс жана жанында кафе',
    mapPlace: 'Казарман, Кыргызстан',
    loadError: 'Картадан координаттарды алуу мүмкүн болбоду. Интернет байланышын текшериңиз.',
    searchQuery: 'Kazarman, Kyrgyzstan',
  },
  en: {
    kicker: 'Find Us',
    title: 'Kazarman — Sulayman Car Wash & Cafe',
    lead: 'Located in Kazarman. Open the map to view the area or get directions.',
    addressLabel: 'Address',
    defaultAddress: 'Kazarman, Kyrgyzstan (next to Sulayman Cafe)',
    hoursLabel: 'Opening Hours',
    hoursValue: 'Daily, 08:00–23:00',
    phoneLabel: 'Phone',
    openInMaps: 'Open in Google Maps',
    markerTitle: 'Sulayman Car Wash & Cafe — Kazarman',
    infoSubtitle: '3 enclosed bays & cafe next door',
    mapPlace: 'Kazarman, Kyrgyzstan',
    loadError: 'Could not load exact location details right now. Please check your connection.',
    searchQuery: 'Kazarman, Kyrgyzstan',
  },
};

const FALLBACK_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Kazarman%2C+Kyrgyzstan';

// Neutral wide regional center (Kyrgyzstan) shown only until Places API resolves Kazarman.
const INITIAL_REGIONAL_CENTER = { lat: 41.2, lng: 74.7 };

const COMING_SOON_LEAD: Record<Language, string> = {
  ru: 'Автомойка откроется в Казармане. Точное место покажем на карте ближе к открытию.',
  ky: 'Унаа жуучу жай Казарманда ачылат. Так жерин ачылышка жакын картадан көрсөтөбүз.',
  en: 'The car wash will open in Kazarman. We will show the exact spot on the map closer to opening.',
};

const COMING_SOON_TITLE: Record<Language, string> = {
  ru: 'Казарман — здесь откроется «Сулайман»',
  ky: 'Казарман — «Сулайман» ушул жерде ачылат',
  en: 'Kazarman — the future home of Sulayman',
};

function getLocationCopy(lang: Language) {
  const copy = LOCATION_COPY[lang];
  if (!COMING_SOON) return copy;
  const { footer } = TRANSLATIONS[lang];
  return {
    ...copy,
    title: COMING_SOON_TITLE[lang],
    lead: COMING_SOON_LEAD[lang],
    defaultAddress: footer.address,
    hoursLabel: footer.hoursLabel,
    hoursValue: footer.hours,
  };
}

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? err.message : String(err);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('429')
  );
}

interface InnerMapProps {
  lang: Language;
  copy: (typeof LOCATION_COPY)['ru'];
  onResolved: (place: ResolvedPlace) => void;
  onError: (msg: string) => void;
}

function KazarmanMapInner({ lang, copy, onResolved, onError }: InnerMapProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string>('');
  const onResolvedRef = useRef(onResolved);
  const onErrorRef = useRef(onError);
  const searchQueryRef = useRef(copy.searchQuery);
  const loadErrorRef = useRef(copy.loadError);

  useEffect(() => {
    onResolvedRef.current = onResolved;
    onErrorRef.current = onError;
    searchQueryRef.current = copy.searchQuery;
    loadErrorRef.current = copy.loadError;
  });

  useEffect(() => {
    if (!map || !placesLibrary) return;

    const requestKey = `kazarman:${lang}`;
    if (lastFetchedKeyRef.current === requestKey) return;
    if (inFlightRef.current?.key === requestKey) return;

    let cancelled = false;

    const searchByText = (
      placesLibrary as unknown as {
        Place?: {
          searchByText?: (req: Record<string, unknown>) => Promise<{
            places?: Array<{
              location?: { lat: () => number; lng: () => number };
              viewport?: unknown;
              displayName?: string;
              formattedAddress?: string;
              googleMapsURI?: string;
            }>;
          }>;
        };
      }
    ).Place?.searchByText;

    if (typeof searchByText !== 'function') {
      return;
    }

    const promise = searchByText({
      textQuery: searchQueryRef.current,
      fields: ['displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI'],
      maxResultCount: 1,
      language: lang,
      region: 'KG',
    })
      .then((res) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const first = res.places?.[0];
        if (!first?.location) {
          onErrorRef.current(loadErrorRef.current);
          return;
        }

        const lat = first.location.lat();
        const lng = first.location.lng();
        const nextPlace: ResolvedPlace = {
          lat,
          lng,
          displayName: first.displayName || 'Kazarman',
          formattedAddress: first.formattedAddress || 'Kazarman, Kyrgyzstan',
          googleMapsURI: first.googleMapsURI || FALLBACK_MAPS_URL,
        };

        setResolved(nextPlace);
        onResolvedRef.current(nextPlace);

        if (first.viewport && typeof map.fitBounds === 'function') {
          map.fitBounds(first.viewport as Parameters<typeof map.fitBounds>[0]);
        } else {
          map.setCenter({ lat, lng });
          map.setZoom(13);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onErrorRef.current(loadErrorRef.current);
      })
      .finally(() => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      });

    inFlightRef.current = { key: requestKey, promise };

    return () => {
      cancelled = true;
    };
  }, [map, placesLibrary, lang]);

  return (
    <GoogleMap
      defaultCenter={INITIAL_REGIONAL_CENTER}
      defaultZoom={7}
      mapId="DEMO_MAP_ID"
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      {resolved && (
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: resolved.lat, lng: resolved.lng }}
          title={copy.markerTitle}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#D4AF37"
            borderColor="#1C1A16"
            glyphColor="#1C1A16"
            scale={1.15}
          />
        </AdvancedMarker>
      )}
      {resolved && infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="text-[#1C1A16] p-1">
            <div className="font-semibold text-sm">{copy.markerTitle}</div>
            <div className="text-xs text-[#595246] mt-0.5">
              {resolved.formattedAddress}
            </div>
            <div className="text-xs text-[#8A6510] mt-1 font-medium">
              {copy.infoSubtitle}
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function LocationSection({ lang }: LocationSectionProps) {
  const copy = getLocationCopy(lang);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [mapError, setMapError] = useState<string>('');

  const mapsLink = resolvedPlace?.googleMapsURI || FALLBACK_MAPS_URL;

  return (
    <section id="location" className="py-20 lg:py-24 bg-[#F8F5EE] border-t hairline-gold">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFFDFA] border hairline-gold p-6 sm:p-8">
            <div>
              <p className="text-sm font-semibold text-[#8A6510] mb-3">
                {copy.kicker}
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] text-[#1C1A16] text-balance">
                {copy.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.6] text-[#595246]">
                {copy.lead}
              </p>

              <dl className="mt-7 pt-6 border-t hairline-gold space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6510] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6E6557]">{copy.addressLabel}</dt>
                    <dd className="mt-0.5 text-[#1C1A16] font-medium">
                      {copy.defaultAddress}
                    </dd>
                    {resolvedPlace?.formattedAddress && (
                      <dd className="mt-0.5 text-xs text-[#595246]">
                        {resolvedPlace.formattedAddress}
                      </dd>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8A6510] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6E6557]">{copy.hoursLabel}</dt>
                    <dd className="mt-0.5 text-[#1C1A16] font-medium tabular-nums">
                      {copy.hoursValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8A6510] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6E6557]">{copy.phoneLabel}</dt>
                    <dd className="mt-0.5">
                      <a
                        href="tel:+996558857565"
                        className="text-[#1C1A16] hover:text-[#8A6510] font-medium tabular-nums transition-colors"
                      >
                        +996 558 857 565
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              {mapError && (
                <p
                  role="alert"
                  className="mt-5 text-xs sm:text-sm text-[#8F1D1D] bg-[#FDF1F1] border border-[#C95C5C]/40 px-3.5 py-2.5"
                >
                  {mapError}
                </p>
              )}
            </div>

            {apiKey && (
              <div className="mt-8">
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-6 py-2.5 text-sm font-semibold text-[#1C1A16] bg-[#D4AF37] hover:bg-[#E2BE48] transition-colors whitespace-nowrap"
                >
                  <span>{copy.openInMaps}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 border hairline-gold bg-[#EFEBE1] overflow-hidden">
            <div className="w-full h-[380px] sm:h-[440px] lg:h-full lg:min-h-[440px]">
              {!apiKey ? (
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full h-full flex flex-col items-center justify-center px-6 text-center bg-[#EFEBE1]"
                >
                  <MapPin className="w-12 h-12 text-[#8A6510] mb-4" />
                  <span className="font-display text-2xl font-bold text-[#1C1A16]">
                    {copy.mapPlace}
                  </span>
                  <span className="mt-6 inline-flex items-center justify-center gap-2 min-h-[56px] px-8 py-3 text-base font-semibold text-[#1C1A16] bg-[#D4AF37] group-hover:bg-[#E2BE48] transition-colors">
                    {copy.openInMaps}
                    <ExternalLink className="w-5 h-5" />
                  </span>
                </a>
              ) : (
                <APIProvider
                  apiKey={apiKey}
                  libraries={['places', 'marker']}
                  language={lang}
                  region="KG"
                >
                  <KazarmanMapInner
                    lang={lang}
                    copy={copy}
                    onResolved={setResolvedPlace}
                    onError={setMapError}
                  />
                </APIProvider>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
