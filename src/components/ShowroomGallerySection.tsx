import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';
import { useStore } from '../context/StoreContext';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  sourceLabel: string;
  isGoogleMapsPhoto: boolean;
  attributionName?: string;
  attributionUri?: string;
  googleMapsURI?: string;
}

const REPRESENTATIVE_SHOWROOM_ITEMS: GalleryItem[] = [
  {
    id: 'rep-sofa',
    src: '/src/assets/images/product_wooden_sofa_1797255282586.jpg',
    title: 'Hand-Carved Solid Wood Sofa Collection',
    sourceLabel: 'Representative Showroom Preview Visual',
    isGoogleMapsPhoto: false,
  },
  {
    id: 'rep-living',
    src: '/src/assets/images/hero_living_room_1797255284199.jpg',
    title: 'Modern Living Room L-Shaped Lounge',
    sourceLabel: 'Representative Showroom Preview Visual',
    isGoogleMapsPhoto: false,
  },
  {
    id: 'rep-bedroom',
    src: '/src/assets/images/hero_bedroom_suite_1797255284398.jpg',
    title: 'King Size Hydraulic Bedroom Suite',
    sourceLabel: 'Representative Showroom Preview Visual',
    isGoogleMapsPhoto: false,
  },
  {
    id: 'rep-dining',
    src: '/src/assets/images/hero_dining_room_1797255284196.jpg',
    title: 'Teakwood & Travertine Dining Room',
    sourceLabel: 'Representative Showroom Preview Visual',
    isGoogleMapsPhoto: false,
  },
  {
    id: 'rep-wardrobe',
    src: '/src/assets/images/product_sliding_wardrobe_1797255284071.jpg',
    title: 'Fluted Glass Sliding Wardrobe Display',
    sourceLabel: 'Representative Showroom Preview Visual',
    isGoogleMapsPhoto: false,
  },
  {
    id: 'rep-office',
    src: '/src/assets/images/product_office_recliner_1797255284743.jpg',
    title: 'Executive Home Office & Ergonomic Seating',
    sourceLabel: 'Representative Showroom Preview Visual',
    isGoogleMapsPhoto: false,
  },
];

export const ShowroomGallerySection: React.FC = () => {
  const { t } = useStore();
  const googlePlace = useGoogleMapsPlace();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const [showAllMapsPhotos, setShowAllMapsPhotos] = useState(false);

  const googleMapsItems: GalleryItem[] = googlePlace.photos.map((photo, idx) => ({
    id: `gmp-photo-${idx}`,
    src: photo.uri,
    title: `${googlePlace.displayName || 'Murali Furniture Mall'} — Google Maps Photo ${idx + 1}`,
    sourceLabel: 'From Google Maps',
    isGoogleMapsPhoto: true,
    attributionName: photo.authorAttributions[0]?.displayName,
    attributionUri: photo.authorAttributions[0]?.uri,
    googleMapsURI: photo.googleMapsURI || googlePlace.googleMapsURI,
  }));

  const visibleGoogleMapsItems = showAllMapsPhotos
    ? googleMapsItems
    : googleMapsItems.slice(0, 6);

  const loadedGoogleMapsCount = visibleGoogleMapsItems.filter(
    (item) => !failedUrls[item.src]
  ).length;
  const allVisibleMapsFailed =
    visibleGoogleMapsItems.length > 0 && loadedGoogleMapsCount === 0;

  const combinedItems = [...visibleGoogleMapsItems, ...REPRESENTATIVE_SHOWROOM_ITEMS].filter(
    (item) => !failedUrls[item.src]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % combinedItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + combinedItems.length) % combinedItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, combinedItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? combinedItems[lightboxIndex] ?? null : null;

  return (
    <section className="py-20 lg:py-24 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
              {t.sections.galleryTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#252525]/70 mt-2 max-w-2xl">
              {t.sections.gallerySub}
            </p>
            <p className="text-xs text-[#252525]/60 mt-1.5">
              {googlePlace.status === 'loading' && 'Loading live showroom photos from Google Maps...'}
              {googlePlace.status === 'loaded' &&
                loadedGoogleMapsCount > 0 &&
                `Showing ${loadedGoogleMapsCount} of ${googleMapsItems.length} live Google Maps photos along with representative showroom visuals.`}
              {googlePlace.status === 'loaded' &&
                allVisibleMapsFailed &&
                'Live Google Maps photo URLs could not be loaded (demo quota or referrer restriction). Use the Google Maps link to view customer photos directly.'}
              {googlePlace.status === 'loaded' &&
                googleMapsItems.length === 0 &&
                'Showing representative showroom visuals (Google Maps returned no public photos for this listing).'}
              {(googlePlace.status === 'error' || googlePlace.status === 'not-found') &&
                'Showing representative showroom visuals. Use the Google Maps link to view customer-uploaded photos directly on Google Maps.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {googleMapsItems.length > 6 && !showAllMapsPhotos && (
              <button
                type="button"
                onClick={() => setShowAllMapsPhotos(true)}
                className="px-4 py-2 rounded-lg border border-[#38271D]/20 bg-white text-xs font-medium text-[#38271D] hover:bg-[#38271D] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Show All {googleMapsItems.length} Google Maps Photos
              </button>
            )}
            <a
              href={
                googlePlace.googleMapsURI ||
                'https://www.google.com/maps/search/?api=1&query=Murali+Furniture+Mall+Anakapalle+Andhra+Pradesh+India'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38271D] hover:text-[#B58B52] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View Google Maps Photos
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Masonry-style responsive grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {combinedItems.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid bg-white rounded-xl overflow-hidden border border-[#38271D]/10 group"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full overflow-hidden text-left cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy={item.isGoogleMapsPhoto ? 'origin' : 'no-referrer'}
                  onError={() =>
                    setFailedUrls((prev) => ({
                      ...prev,
                      [item.src]: true,
                    }))
                  }
                  className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <p className="font-medium text-[#38271D] truncate">{item.title}</p>
                  <p className="text-[#252525]/60 truncate">
                    {item.sourceLabel}
                    {item.attributionName ? ` · Photo by ${item.attributionName}` : ''}
                  </p>
                </div>
                {item.isGoogleMapsPhoto && item.attributionUri && (
                  <a
                    href={item.attributionUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B58B52] hover:underline shrink-0"
                  >
                    Credit
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + combinedItems.length) % combinedItems.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.title}
              referrerPolicy={activeLightboxItem.isGoogleMapsPhoto ? 'origin' : 'no-referrer'}
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
            />
            <div className="text-center text-white/90 text-sm">
              <p className="font-serif font-medium text-base">{activeLightboxItem.title}</p>
              <p className="text-xs text-white/65 mt-0.5">
                {activeLightboxItem.sourceLabel}
                {activeLightboxItem.attributionName && (
                  <>
                    {' '}
                    · Contributor:{' '}
                    {activeLightboxItem.attributionUri ? (
                      <a
                        href={activeLightboxItem.attributionUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-[#B58B52]"
                      >
                        {activeLightboxItem.attributionName}
                      </a>
                    ) : (
                      activeLightboxItem.attributionName
                    )}
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % combinedItems.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
