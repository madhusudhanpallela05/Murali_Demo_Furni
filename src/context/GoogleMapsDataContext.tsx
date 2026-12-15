import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import {
  GoogleMapsPhotoItem,
  GoogleMapsPlaceData,
  GoogleMapsReviewItem,
} from '../types/furniture';

interface PlacesAuthorAttribution {
  displayName?: string | null;
  uri?: string | null;
  photoURI?: string | null;
}

interface PlacesPhoto {
  widthPx?: number | null;
  heightPx?: number | null;
  googleMapsURI?: string | null;
  authorAttributions?: PlacesAuthorAttribution[] | null;
  getURI: (opts?: { maxWidth?: number; maxHeight?: number }) => string;
}

interface PlacesReview {
  authorAttribution?: PlacesAuthorAttribution | null;
  rating?: number | null;
  relativePublishTimeDescription?: string | null;
  text?: string | null;
}

interface PlacesSearchPlace {
  id?: string;
  displayName?: string | null;
  formattedAddress?: string | null;
  location?: { lat: (() => number) | number; lng: (() => number) | number } | null;
  rating?: number | null;
  userRatingCount?: number | null;
  regularOpeningHours?: { weekdayDescriptions?: string[] | null } | null;
  nationalPhoneNumber?: string | null;
  googleMapsURI?: string | null;
  photos?: PlacesPhoto[] | null;
  reviews?: PlacesReview[] | null;
}

const INITIAL_PLACE_DATA: GoogleMapsPlaceData = {
  photos: [],
  reviews: [],
  status: 'idle',
};

const GoogleMapsDataContext = createContext<GoogleMapsPlaceData>(INITIAL_PLACE_DATA);

/**
 * Fetches live Google Maps Place details, photos (with author attributions),
 * reviews, coordinates, and hours for Murali Furniture Mall in Anakapalle.
 * Photo URIs are kept strictly in React state (never cached in localStorage per ToS).
 */
export const GoogleMapsDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const placesLib = useMapsLibrary('places');
  const [placeData, setPlaceData] = useState<GoogleMapsPlaceData>(INITIAL_PLACE_DATA);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    let cancelled = false;

    const loadShowroomPlace = async () => {
      setPlaceData((prev) => ({ ...prev, status: 'loading' }));
      try {
        const fields = [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'regularOpeningHours',
          'nationalPhoneNumber',
          'googleMapsURI',
          'photos',
          'reviews',
        ];

        const anakapalleBias = {
          center: { lat: 17.6913, lng: 83.0039 },
          radius: 15000,
        };

        let { places } = (await placesLib.Place.searchByText({
          textQuery: 'Murali Furniture Mall Anakapalle',
          fields,
          locationBias: anakapalleBias,
          language: 'en',
          region: 'IN',
          maxResultCount: 5,
        })) as unknown as { places: PlacesSearchPlace[] };

        // Try more specific street/area query if first search returned no photos
        const hasAnyPhoto = (places ?? []).some((p) => (p.photos?.length ?? 0) > 0);
        if (!cancelled && (!places || places.length === 0 || !hasAnyPhoto)) {
          const second = (await placesLib.Place.searchByText({
            textQuery: 'Murali Furniture Woodpeta Anakapalle',
            fields,
            locationBias: anakapalleBias,
            language: 'en',
            region: 'IN',
            maxResultCount: 5,
          })) as unknown as { places: PlacesSearchPlace[] };
          if (second.places && second.places.length > 0) {
            places = [...(places ?? []), ...second.places];
          }
        }

        if (cancelled) return;

        if (!places || places.length === 0) {
          setPlaceData({
            photos: [],
            reviews: [],
            status: 'not-found',
          });
          return;
        }

        // Prefer a place matching Murali Furniture that actually has photos
        const matched =
          places.find(
            (p) =>
              p.displayName?.toLowerCase().includes('murali') && (p.photos?.length ?? 0) > 0
          ) ??
          places.find((p) => p.displayName?.toLowerCase().includes('murali')) ??
          places[0];

        const photos: GoogleMapsPhotoItem[] = (matched.photos ?? [])
          .slice(0, 10)
          .map((photo) => {
            let uri = '';
            try {
              uri = photo.getURI({ maxWidth: 1000 });
            } catch {
              uri = '';
            }
            return {
              uri,
              widthPx: photo.widthPx ?? undefined,
              heightPx: photo.heightPx ?? undefined,
              googleMapsURI: photo.googleMapsURI ?? undefined,
              authorAttributions: (photo.authorAttributions ?? []).map((a) => ({
                displayName: a.displayName ?? undefined,
                uri: a.uri ?? undefined,
                photoURI: a.photoURI ?? undefined,
              })),
            };
          })
          .filter((p) => Boolean(p.uri));

        const reviews: GoogleMapsReviewItem[] = (matched.reviews ?? []).map((rev) => ({
          authorName: rev.authorAttribution?.displayName ?? 'Google Maps Reviewer',
          authorUri: rev.authorAttribution?.uri ?? undefined,
          rating: rev.rating ?? undefined,
          relativePublishTimeDescription: rev.relativePublishTimeDescription ?? undefined,
          text: rev.text ?? undefined,
        }));

        const loc = matched.location
          ? {
              lat:
                typeof matched.location.lat === 'function'
                  ? matched.location.lat()
                  : Number(matched.location.lat),
              lng:
                typeof matched.location.lng === 'function'
                  ? matched.location.lng()
                  : Number(matched.location.lng),
            }
          : undefined;

        setPlaceData({
          placeId: matched.id,
          displayName: matched.displayName ?? undefined,
          formattedAddress: matched.formattedAddress ?? undefined,
          location: loc,
          rating: matched.rating ?? undefined,
          userRatingCount: matched.userRatingCount ?? undefined,
          weekdayDescriptions: matched.regularOpeningHours?.weekdayDescriptions ?? undefined,
          nationalPhoneNumber: matched.nationalPhoneNumber ?? undefined,
          googleMapsURI: matched.googleMapsURI ?? undefined,
          photos,
          reviews,
          status: 'loaded',
        });
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('429') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setPlaceData({
          photos: [],
          reviews: [],
          status: 'error',
          errorMessage: 'Unable to load Google Maps Place details at this time.',
        });
      }
    };

    void loadShowroomPlace();
    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  return (
    <GoogleMapsDataContext.Provider value={placeData}>
      {children}
    </GoogleMapsDataContext.Provider>
  );
};

export function useGoogleMapsPlace(): GoogleMapsPlaceData {
  return useContext(GoogleMapsDataContext);
}
