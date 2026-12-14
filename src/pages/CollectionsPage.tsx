import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES_META, ROOMS_META } from '../data/catalogMeta';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';
import { ProductStudioArtwork } from '../components/ProductStudioArtwork';

export const CollectionsPage: React.FC = () => {
  const { products, businessConfig, t } = useStore();
  const [budgetTier, setBudgetTier] = useState<'under15' | '15to30' | 'above30'>('15to30');

  const budgetProducts = products
    .filter((p) => {
      if (budgetTier === 'under15') return p.samplePrice < 15000;
      if (budgetTier === '15to30') return p.samplePrice >= 15000 && p.samplePrice <= 30000;
      return p.samplePrice > 30000;
    })
    .slice(0, 6);

  return (
    <>
      <PageSEO
        title={`Collections & Rooms | ${businessConfig.businessName}`}
        description="Explore all 10 furniture categories and room-by-room showroom inspirations at Murali Furniture Mall, Anakapalle."
      />

      <section className="bg-[#F8F5EF] py-14 border-b border-[#38271D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#B58B52]">{businessConfig.locationLabel}</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#38271D] mt-1">
            {t.nav.collections}
          </h1>
          <p className="text-sm sm:text-base text-[#252525]/70 mt-3 max-w-2xl">
            Browse curated collections by category, room layout, or budget range.
          </p>
        </div>
      </section>

      {/* Shop by Room */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D] mb-8">
            {t.sections.shopByRoom}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROOMS_META.map((room) => {
              const roomCount = products.filter((p) => p.room === room.name).length;
              return (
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
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                    <p className="text-xs text-[#B58B52] font-medium">
                      {room.subtitle} · {roomCount} pieces
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                      {room.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-2 max-w-md">
                      {room.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* All 10 Categories */}
      <section className="py-16 lg:py-20 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D] mb-8">
            {t.sections.shopByCategory}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CATEGORIES_META.map((cat) => {
              const count = products.filter((p) => p.category === cat.name).length;
              return (
                <Link
                  key={cat.name}
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="group bg-white rounded-xl overflow-hidden border border-[#38271D]/10 flex flex-col hover:shadow-md transition-all"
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
                      <p className="text-xs text-[#252525]/60 mt-1">{cat.tagline}</p>
                    </div>
                    <span className="inline-flex items-center justify-between text-xs font-medium text-[#38271D] pt-2 border-t border-[#38271D]/8">
                      <span className="tabular-nums">{count} items</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B58B52]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Budget Recommender */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D]">
                {t.sections.budgetFinder}
              </h2>
              <p className="text-sm text-[#252525]/70 mt-1">{t.sections.budgetFinderSub}</p>
            </div>
            <div className="inline-flex p-1 bg-[#F8F5EF] rounded-xl border border-[#38271D]/10 self-start">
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
                    budgetTier === tab.key ? 'bg-[#38271D] text-[#F8F5EF]' : 'text-[#252525]/75'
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
    </>
  );
};
