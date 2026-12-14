import React, { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';
import { useStore } from '../context/StoreContext';

export const ShowroomMap: React.FC = () => {
  const { businessConfig } = useStore();
  const googlePlace = useGoogleMapsPlace();
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const hasApiKey = Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY);
  const center = googlePlace.location ?? businessConfig.coordinates;

  const directionsUrl =
    businessConfig.googleMapsProfileUrl ||
    googlePlace.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Murali Furniture Mall Anakapalle Andhra Pradesh India'
    )}`;

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  if (!hasApiKey || loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] rounded-2xl bg-[#F8F5EF] border border-[#38271D]/15 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <MapPin className="w-8 h-8 text-[#B58B52]" />
        <p className="font-serif text-lg font-semibold text-[#38271D]">
          {businessConfig.businessName} — {businessConfig.locationLabel}
        </p>
        <p className="text-sm text-[#252525]/70 max-w-md">
          Interactive map preview unavailable. Open Google Maps directly for live directions to Anakapalle.
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729]"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4 text-[#B58B52]" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden border border-[#38271D]/15 bg-[#F8F5EF]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        center={center}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={center}
          onClick={handleMarkerClick}
          title={googlePlace.displayName || businessConfig.businessName}
        >
          <Pin background="#38271D" borderColor="#B58B52" glyphColor="#F8F5EF" scale={1.15} />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
            <div className="p-1 space-y-1.5 text-[#252525]">
              <p className="font-serif font-semibold text-sm text-[#38271D]">
                {googlePlace.displayName || businessConfig.businessName}
              </p>
              <p className="text-xs text-[#252525]/75 leading-snug">
                {businessConfig.fullAddress ||
                  googlePlace.formattedAddress ||
                  businessConfig.locationLabel}
              </p>
              {googlePlace.rating && (
                <p className="text-xs font-medium text-[#B58B52]">
                  {googlePlace.rating.toFixed(1)} ★ on Google Maps ({googlePlace.userRatingCount ?? 0} reviews)
                </p>
              )}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#38271D] underline underline-offset-2 pt-0.5"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};
