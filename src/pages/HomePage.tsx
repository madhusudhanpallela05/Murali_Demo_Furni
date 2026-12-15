import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  MessageCircle,
  MessageSquareHeart,
  Star,
  Store,
  Truck,
  Users,
} from 'lucide-react';
import { CATEGORIES_META, HERO_SLIDES, ROOMS_META } from '../data/catalogMeta';
import { DEMO_TESTIMONIALS } from '../config/businessConfig';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';
import { useStore } from '../context/StoreContext';
import { ContactEnquirySection } from '../components/ContactEnquirySection';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';
import { ProductStudioArtwork } from '../components/ProductStudioArtwork';
import { ShowroomGallerySection } from '../components/ShowroomGallerySection';

const WHY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Store,
  MessageSquareHeart,
  LayoutGrid,
  Users,
  MessageCircle,
  Truck,
};

export const HomePage: React.FC = () => {
  const { products, businessConfig, recentlyViewedIds, triggerWhatsAppEnquiry, t } = useStore();
  const googlePlace = useGoogleMapsPlace();
  const navigate = useNavigate();

  const [heroIndex, setHeroIndex] = useState(0);
  const [budgetTier, setBudgetTier] = useState<'under15' | '15to30' | 'above30'>('15to30');
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 9);

  const budgetProducts = products
    .filter((p) => {
      if (budgetTier === 'under15') return p.samplePrice < 15000;
      if (budgetTier === '15to30') return p.samplePrice >= 15000 && p.samplePrice <= 30000;
      return p.samplePrice > 30000;
    })
    .slice(0, 3);

  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);

  // Combine Google Maps reviews (when returned) with clearly labeled demo testimonials
  const googleReviewsFormatted = googlePlace.reviews.map((rev, i) => ({
    id: `gmp-rev-${i}`,
    authorName: rev.authorName,
    location: rev.relativePublishTimeDescription || 'Google Maps Review',
    rating: rev.rating ?? 5,
    categoryBought: 'Verified Google Maps Listing',
    comment: rev.text || 'Rated on Google Maps.',
    isDemo: false,
  }));

  const allReviews =
    googleReviewsFormatted.length > 0
      ? [...googleReviewsFormatted, ...DEMO_TESTIMONIALS]
      : DEMO_TESTIMONIALS;

  const currentReview = allReviews[reviewIndex % allReviews.length];

  const googleReviewsLink =
    businessConfig.googleMapsProfileUrl ||
    googlePlace.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Murali Furniture Mall Anakapalle Andhra Pradesh India'
    )}`;

  // Prefer live Google Maps showroom photo in About Us if available
  const aboutShowroomPhoto =
    googlePlace.photos[0]?.uri || '/src/assets/images/hero_living_room_1797255284199.jpg';
  const aboutPhotoAttribution = googlePlace.photos[0]?.authorAttributions[0]?.displayName;

  return (
    <>
      <PageSEO
        title={`${businessConfig.businessName} | Anakapalle Furniture Showroom`}
        description="Explore handcrafted sofas, storage beds, dining tables, wardrobes, and office furniture at Murali Furniture Mall in Anakapalle, Andhra Pradesh."
      />

      {/* 1. CINEMATIC HERO SLIDER */}
      <section className="relative w-full min-h-[560px] h-[78vh] max-h-[820px] overflow-hidden bg-[#38271D]">
        <AnimatePresence mode="wait">
          <motion.div
            key={HERO_SLIDES[heroIndex].id}
            initial={{ opacity: 0.35, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[heroIndex].imageUrl}
              alt={HERO_SLIDES[heroIndex].caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-14 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-5"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wider text-[#F8F5EF]/90">
              {t.hero.eyebrow} · {HERO_SLIDES[heroIndex].caption}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] tracking-tight">
              {t.hero.headingLine1}
              <br />
              {t.hero.headingLine2}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#F8F5EF]/90 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B58B52] text-white text-sm font-medium hover:bg-[#9C7540] transition-colors whitespace-nowrap"
              >
                {t.hero.exploreCollections}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  triggerWhatsAppEnquiry(
                    'Hello Murali Furniture Mall, I visited your website and would like to enquire about your furniture collections.'
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/35 text-white text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#F8F5EF]" />
                {t.hero.enquireWhatsapp}
              </button>
            </div>
          </motion.div>

          {/* Slide Indicators */}
          <div className="mt-8 flex items-center gap-2.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setHeroIndex(idx)}
                aria-label={`Show ${slide.caption}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  heroIndex === idx ? 'w-10 bg-[#B58B52]' : 'w-4 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (10 Categories) */}
      <section className="py-20 lg:py-24 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
                {t.sections.shopByCategory}
              </h2>
              <p className="text-sm sm:text-base text-[#252525]/70 mt-2">
                {t.sections.shopByCategorySub}
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38271D] hover:text-[#B58B52] whitespace-nowrap shrink-0"
            >
              {t.nav.collections}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CATEGORIES_META.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group bg-white rounded-xl overflow-hidden border border-[#38271D]/10 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F8F5EF]">
                  {cat.imageUrl ? (
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <ProductStudioArtwork variant={cat.illustrationVariant} />
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#38271D] group-hover:text-[#B58B52] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#252525]/60 mt-1 line-clamp-2">{cat.tagline}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B58B52] pt-1">
                    {t.sections.exploreCollection}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
                {t.sections.featuredProducts}
              </h2>
              <p className="text-sm sm:text-base text-[#252525]/70 mt-2 max-w-2xl">
                {t.sections.featuredProductsSub}
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors whitespace-nowrap shrink-0"
            >
              {t.sections.viewAllProducts} ({products.length})
              <ArrowRight className="w-4 h-4 text-[#B58B52]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BUDGET-BASED PRODUCT RECOMMENDER */}
      <section className="py-16 lg:py-20 bg-[#F8F5EF] border-y border-[#38271D]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D]">
                {t.sections.budgetFinder}
              </h2>
              <p className="text-sm text-[#252525]/70 mt-1">{t.sections.budgetFinderSub}</p>
            </div>

            <div className="inline-flex p-1 bg-white rounded-xl border border-[#38271D]/10 self-start">
              {[
                { key: 'under15', label: 'Under ₹15,000' },
                { key: '15to30', label: '₹15,000 – ₹30,000' },
                { key: 'above30', label: '₹30,000+' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setBudgetTier(tab.key as 'under15' | '15to30' | 'above30')}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    budgetTier === tab.key
                      ? 'bg-[#38271D] text-[#F8F5EF]'
                      : 'text-[#252525]/75 hover:text-[#38271D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgetProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHOP BY ROOM (Editorial 2x2) */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
              {t.sections.shopByRoom}
            </h2>
            <p className="text-sm sm:text-base text-[#252525]/70 mt-2">{t.sections.shopByRoomSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROOMS_META.map((room) => (
              <Link
                key={room.name}
                to={`/products?room=${encodeURIComponent(room.name)}`}
                className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#38271D]"
              >
                <img
                  src={room.imageUrl}
                  alt={room.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                  <p className="text-xs font-medium text-[#B58B52]">{room.subtitle}</p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                    {room.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-2 max-w-md line-clamp-2">
                    {room.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F5EF] mt-4 group-hover:text-[#B58B52] transition-colors">
                    Explore {room.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SPECIAL OFFERS EDITORIAL BANNER */}
      <section className="relative bg-[#38271D] text-[#F8F5EF] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
              {businessConfig.offerHeading}
            </h2>
            <p className="text-base sm:text-lg text-[#F8F5EF]/80 max-w-xl">
              {businessConfig.offerSubheading}
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/collections')}
                className="px-6 py-3 rounded-xl bg-[#B58B52] text-white text-sm font-medium hover:bg-[#9C7540] transition-colors cursor-pointer whitespace-nowrap"
              >
                View Collections
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-6 py-3 rounded-xl border border-[#F8F5EF]/30 text-[#F8F5EF] text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact Showroom
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#B58B52]/30">
              <img
                src="/src/assets/images/hero_dining_room_1797255284196.jpg"
                alt="Showroom dining collection"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE MURALI FURNITURE MALL */}
      <section className="py-20 lg:py-24 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
              {t.sections.whyChooseTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#252525]/70 mt-2">{t.sections.whyChooseSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessConfig.whyChooseItems.map((item) => {
              const IconComp = WHY_ICONS[item.icon] || Store;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-6 border border-[#38271D]/10 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F8F5EF] flex items-center justify-center text-[#38271D]">
                    <IconComp className="w-5 h-5 text-[#B58B52]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#38271D]">{item.title}</h3>
                  <p className="text-sm text-[#252525]/75 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. ABOUT US SPLIT SCREEN */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#38271D]/10 relative bg-[#F8F5EF]">
              <img
                src={aboutShowroomPhoto}
                alt="Murali Furniture Mall showroom interior"
                loading="lazy"
                referrerPolicy={googlePlace.photos[0] ? 'origin' : 'no-referrer'}
                className="w-full h-full object-cover"
              />
              {googlePlace.photos[0] && (
                <div className="absolute bottom-3 left-3 right-3 bg-black/65 backdrop-blur-xs text-white text-[11px] px-3 py-1.5 rounded-lg">
                  Google Maps Showroom Photo
                  {aboutPhotoAttribution ? ` · Photo by ${aboutPhotoAttribution}` : ''}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#B58B52]">
              {businessConfig.locationLabel}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D] leading-tight">
              {t.sections.aboutTitle}
            </h2>
            <p className="text-base text-[#252525]/80 leading-relaxed">
              {businessConfig.aboutBody}
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors whitespace-nowrap"
              >
                {t.sections.visitOurShowroom}
                <ArrowRight className="w-4 h-4 text-[#B58B52]" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#38271D]/20 text-[#38271D] text-sm font-medium hover:bg-[#F8F5EF] transition-colors whitespace-nowrap"
              >
                {t.nav.about}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SHOWROOM GALLERY (Live Google Maps Photos + Representative Visuals) */}
      <ShowroomGallerySection />

      {/* 10. CUSTOMER REVIEWS CAROUSEL */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#38271D]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
                {t.sections.reviewsTitle}
              </h2>
              <p className="text-sm text-[#252525]/70 mt-1.5">
                {googlePlace.rating
                  ? `Google Maps Rating: ${googlePlace.rating.toFixed(1)} ★ (${googlePlace.userRatingCount ?? 0} reviews) · Includes labeled demo testimonials`
                  : `${t.sections.reviewsSub} (Clearly labeled demo testimonials until genuine reviews are added)`}
              </p>
            </div>
            <a
              href={googleReviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#38271D]/20 text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] whitespace-nowrap shrink-0"
            >
              {t.sections.viewGoogleReviews}
              <ExternalLink className="w-3.5 h-3.5 text-[#B58B52]" />
            </a>
          </div>

          <div className="bg-[#F8F5EF] rounded-2xl p-7 sm:p-10 border border-[#38271D]/10">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-1 text-[#B58B52]" aria-label={`${currentReview.rating} out of 5 stars`}>
                {Array.from({ length: Math.round(currentReview.rating) }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#B58B52]" />
                ))}
              </div>
              <span className="text-xs font-medium text-[#252525]/60">
                {currentReview.isDemo ? 'Demo Testimonial Preview' : 'From Google Maps'}
              </span>
            </div>

            <blockquote className="font-serif text-xl sm:text-2xl text-[#38271D] leading-relaxed">
              &ldquo;{currentReview.comment}&rdquo;
            </blockquote>

            <div className="mt-6 pt-5 border-t border-[#38271D]/10 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-sm text-[#38271D]">{currentReview.authorName}</p>
                <p className="text-xs text-[#252525]/65">
                  {currentReview.location} · {currentReview.categoryBought}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIndex((prev) => (prev - 1 + allReviews.length) % allReviews.length)
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full bg-white border border-[#38271D]/15 flex items-center justify-center text-[#38271D] hover:bg-[#38271D] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setReviewIndex((prev) => (prev + 1) % allReviews.length)}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full bg-white border border-[#38271D]/15 flex items-center justify-center text-[#38271D] hover:bg-[#38271D] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. RECENTLY VIEWED PRODUCTS (Shown when visitor browses products) */}
      {recentlyViewedProducts.length > 0 && (
        <section className="py-16 bg-[#F8F5EF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D] mb-8">
              {t.sections.recentlyViewed}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentlyViewedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. CONTACT & GOOGLE MAPS LOCATION */}
      <ContactEnquirySection />
    </>
  );
};
