import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MessageCircle } from 'lucide-react';
import { formatIndianRupee } from '../config/businessConfig';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { products, wishlistIds, businessConfig, triggerWhatsAppEnquiry, t } = useStore();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleBulkEnquiry = () => {
    const lines = savedProducts
      .map((p, i) => `${i + 1}. ${p.name} (Sample Price: ${formatIndianRupee(p.samplePrice)})`)
      .join('\n');
    const msg = `Hello Murali Furniture Mall, I have shortlisted these items on your website:\n${lines}\n\nCould you please share availability, showroom pricing, and delivery details?`;
    triggerWhatsAppEnquiry(msg);
  };

  return (
    <>
      <PageSEO
        title={`Wishlist | ${businessConfig.businessName}`}
        description="Your saved furniture wishlist at Murali Furniture Mall, Anakapalle."
      />

      <section className="bg-[#F8F5EF] py-12 border-b border-[#38271D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
              {t.nav.wishlist}
            </h1>
            <p className="text-sm text-[#252525]/70 mt-1 tabular-nums">
              {savedProducts.length} saved furniture {savedProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={handleBulkEnquiry}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] cursor-pointer whitespace-nowrap self-start"
            >
              <MessageCircle className="w-4 h-4 text-[#B58B52]" />
              Enquire All on WhatsApp
            </button>
          )}
        </div>
      </section>

      <section className="py-14 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {savedProducts.length === 0 ? (
            <div className="bg-[#F8F5EF] rounded-2xl p-12 text-center border border-[#38271D]/10 max-w-xl mx-auto space-y-4">
              <Heart className="w-10 h-10 text-[#B58B52] mx-auto" />
              <h2 className="font-serif text-2xl font-semibold text-[#38271D]">
                Your Wishlist is Empty
              </h2>
              <p className="text-sm text-[#252525]/70">
                Tap the heart icon on any sofa, bed, dining table, or wardrobe to save it here for quick showroom comparison.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium"
              >
                Explore Products
                <ArrowRight className="w-4 h-4 text-[#B58B52]" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
