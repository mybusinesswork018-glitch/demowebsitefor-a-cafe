/// <reference types="google.maps" />
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import type { TranslationBundle } from '../i18n/translations';

interface ResolvedPlace {
  position: google.maps.LatLngLiteral;
  title: string;
  address: string;
  googleMapsUri?: string;
}

function useAdvancedMarkerRef() {
  const [marker, setMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const refCallback = useCallback(
    (m: google.maps.marker.AdvancedMarkerElement | null) => {
      setMarker(m);
    },
    []
  );

  return [refCallback, marker] as const;
}

function MapFallbackCard({
  reason,
  t,
}: {
  reason?: string;
  t: TranslationBundle['location'];
}) {
  return (
    <div className="w-full h-[420px] md:h-[480px] rounded-xl border border-[#D4A359]/20 bg-[#1C1511] flex flex-col items-center justify-center p-8 text-center">
      <div className="w-12 h-12 rounded-full bg-[#D4A359]/15 text-[#D4A359] flex items-center justify-center mb-4">
        <MapPin className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
        {CAFE_INFO.name}
      </h3>
      <p className="text-sm text-[#C7B8A5] max-w-md mt-2 leading-relaxed">
        {t.addressValue}
      </p>
      {reason && (
        <p className="text-xs text-[#A89680] mt-2 max-w-sm">{reason}</p>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={CAFE_INFO.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#D4A359] text-[#120D0A] rounded-md hover:bg-[#E2B66E] transition-colors"
        >
          <Navigation className="w-4 h-4" />
          <span>{t.directionsBtn}</span>
        </a>
        <a
          href={CAFE_INFO.mapsSearchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border border-[#D4A359]/25 text-[#F5EFE6] rounded-md hover:bg-[#241B15] transition-colors"
        >
          <span>{t.openGoogleMaps}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function CafeMapInner({ t }: { t: TranslationBundle['location'] }) {
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setHasError(true);
      setIsLoading(false);
    }
  }, [apiStatus]);

  useEffect(() => {
    if (!placesLib || hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    let cancelled = false;

    const resolveCafeLocation = async () => {
      try {
        const primary = await placesLib.Place.searchByText({
          textQuery:
            "AD's Cafe, Anant University Road, Bopal, Godhavi, Ahmedabad, Gujarat 382115, India",
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          region: 'IN',
          language: 'en',
          maxResultCount: 1,
        });

        let match = primary.places?.[0];

        if (!match?.location) {
          const fallback = await placesLib.Place.searchByText({
            textQuery:
              'Anant University Road, Bopal, Godhavi, Ahmedabad, Gujarat 382115, India',
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            region: 'IN',
            language: 'en',
            maxResultCount: 1,
          });
          match = fallback.places?.[0];
        }

        if (cancelled) return;

        if (match?.location) {
          setResolvedPlace({
            position: match.location.toJSON(),
            title: match.displayName || CAFE_INFO.name,
            address: match.formattedAddress || CAFE_INFO.address,
            googleMapsUri: match.googleMapsURI ?? undefined,
          });
        } else {
          setHasError(true);
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.toLowerCase().includes('quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setHasError(true);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void resolveCafeLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (hasError) {
    return <MapFallbackCard reason={t.mapUnavailable} t={t} />;
  }

  if (isLoading || !resolvedPlace) {
    return (
      <div className="w-full h-[420px] md:h-[480px] rounded-xl border border-[#D4A359]/20 bg-[#1C1511] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-8 h-8 border-2 border-[#D4A359] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm font-medium text-[#C7B8A5]">{t.mapLocating}</p>
      </div>
    );
  }

  return (
    <div className="w-full h-[420px] md:h-[480px] rounded-xl overflow-hidden border border-[#D4A359]/25 shadow-xl">
      <GoogleMap
        defaultCenter={resolvedPlace.position}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.position}
          title={CAFE_INFO.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#8C5327"
            borderColor="#D4A359"
            glyphColor="#F5EFE6"
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 max-w-[230px] font-sans text-[#161514]">
              <p className="font-serif text-lg font-semibold text-[#161514] leading-tight">
                {CAFE_INFO.name}
              </p>
              <p className="text-xs text-[#4A4640] mt-1 leading-relaxed">
                {t.addressValue}
              </p>
              <a
                href={resolvedPlace.googleMapsUri || CAFE_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#1B3B2B] hover:underline"
              >
                <span>{t.directionsBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function LocationMap({ t }: { t: TranslationBundle['location'] }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return <MapFallbackCard reason={t.mapFallbackMsg} t={t} />;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="IN"
      libraries={['places', 'marker']}
    >
      <CafeMapInner t={t} />
    </APIProvider>
  );
}

export default LocationMap;
