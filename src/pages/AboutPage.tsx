import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, MessageCircle, MessageSquareHeart, Store, Truck, Users } from 'lucide-react';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { ShowroomGallerySection } from '../components/ShowroomGallerySection';

const WHY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Store,
  MessageSquareHeart,
  LayoutGrid,
  Users,
  MessageCircle,
  Truck,
};

export const AboutPage: React.FC = () => {
  const { businessConfig, t } = useStore();
  const googlePlace = useGoogleMapsPlace();

  const showroomPhoto =
    googlePlace.photos[0]?.uri || '/src/assets/images/hero_living_room_1797255284199.jpg';

  return (
    <>
      <PageSEO
        title={`About Us | ${businessConfig.businessName}`}
        description={`Learn about ${businessConfig.businessName} in ${businessConfig.locationLabel}.`}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#B58B52]">{businessConfig.locationLabel}</p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#38271D] leading-tight">
              {t.sections.aboutTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#252525]/80 leading-relaxed">
              {businessConfig.aboutBody}
            </p>
            <p className="text-sm text-[#252525]/70 leading-relaxed">
              Whether you are furnishing a new apartment, refreshing a family living room, or selecting ergonomic workspace pieces, our showroom floor brings practical dimensions, warm finishes, and straightforward guidance together in one place.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729]"
              >
                {t.sections.visitOurShowroom}
                <ArrowRight className="w-4 h-4 text-[#B58B52]" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#38271D]/20 text-[#38271D] text-sm font-medium hover:bg-[#F8F5EF]"
              >
                {t.hero.exploreCollections}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#38271D]/10 bg-[#F8F5EF] relative">
              <img
                src={showroomPhoto}
                alt="Murali Furniture Mall Showroom"
                referrerPolicy={googlePlace.photos[0] ? 'origin' : 'no-referrer'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8F5EF] border-t border-[#38271D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D] mb-10">
            {t.sections.whyChooseTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessConfig.whyChooseItems.map((item) => {
              const IconComp = WHY_ICONS[item.icon] || Store;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-6 border border-[#38271D]/10 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F8F5EF] flex items-center justify-center">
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

      <ShowroomGallerySection />
    </>
  );
};
