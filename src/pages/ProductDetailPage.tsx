import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Phone,
  Scale,
  Share2,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { buildProductWhatsAppMessage, formatIndianRupee } from '../config/businessConfig';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

type GalleryMode = 'primary' | 'studio' | 'blueprint';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    products,
    businessConfig,
    isInWishlist,
    toggleWishlist,
    isInCompare,
    toggleCompare,
    recordRecentlyViewed,
    triggerWhatsAppEnquiry,
    triggerCall,
    t,
  } = useStore();

  const product = products.find((p) => p.slug === slug);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [galleryMode, setGalleryMode] = useState<GalleryMode>('primary');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (product) {
      recordRecentlyViewed(product.id);
      setSelectedColorIdx(0);
      setGalleryMode(product.imageUrl ? 'primary' : 'studio');
      setZoomed(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product?.id, recordRecentlyViewed]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-serif text-3xl font-semibold text-[#38271D]">Product Not Found</h1>
        <p className="text-sm text-[#252525]/70">
          This furniture listing may have been removed or updated in the demo catalog.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#38271D] text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Furniture Catalog
        </Link>
      </div>
    );
  }

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const wishlisted = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.room === product.room))
    .slice(0, 3);

  const whatsappMessage = buildProductWhatsAppMessage(product.name, product.samplePrice);

  const deliveryMessage = `Hello Murali Furniture Mall, I would like to enquire about delivery availability and transport charges to my location in/near Anakapalle for the ${product.name} (Sample Price: ₹${product.samplePrice.toLocaleString('en-IN')}).`;

  const shareMessage = `Check out "${product.name}" (Sample Price: ${formatIndianRupee(
    product.samplePrice
  )}) at ${businessConfig.businessName}, ${businessConfig.locationLabel}: ${window.location.href}`;

  const thumbnails: Array<{ mode: GalleryMode; label: string }> = [
    ...(product.imageUrl ? [{ mode: 'primary' as GalleryMode, label: 'Showroom View' }] : []),
    { mode: 'studio', label: 'Finish Studio View' },
    { mode: 'blueprint', label: 'Dimensions Spec' },
  ];

  return (
    <>
      <PageSEO
        title={`${product.name} | ${businessConfig.businessName}`}
        description={`${product.name} — ${product.material}. Sample demo price ${formatIndianRupee(product.samplePrice)}. Enquire on WhatsApp with Murali Furniture Mall, Anakapalle.`}
      />

      <div className="bg-white py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#252525]/60 mb-8">
            <Link to="/" className="hover:text-[#38271D]">
              {t.nav.home}
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#38271D]">
              {t.nav.products}
            </Link>
            <span>/</span>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="hover:text-[#38271D]"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#38271D] font-medium">{product.name}</span>
          </nav>

          {/* Main Product Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Sticky Gallery + Thumbnails */}
            <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
              <div
                onClick={() => setZoomed((z) => !z)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#38271D]/10 bg-[#F8F5EF] cursor-zoom-in"
              >
                <div
                  className={`w-full h-full transition-transform duration-500 ease-out ${
                    zoomed ? 'scale-125' : 'scale-100'
                  }`}
                >
                  <ProductVisual
                    product={product}
                    activeColorHex={activeColor?.hex}
                    forceStudioView={galleryMode === 'studio'}
                    blueprintMode={galleryMode === 'blueprint'}
                  />
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed((z) => !z);
                  }}
                  aria-label="Toggle image zoom"
                  className="absolute bottom-4 right-4 px-3 py-2 rounded-lg bg-white/90 backdrop-blur-sm border border-[#38271D]/15 text-xs font-medium text-[#38271D] inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#B58B52]" />
                  {zoomed ? 'Reset Zoom' : 'Zoom View'}
                </button>
              </div>

              {/* Thumbnail Strip */}
              <div className="grid grid-cols-3 gap-3">
                {thumbnails.map((thumb) => (
                  <button
                    key={thumb.mode}
                    type="button"
                    onClick={() => {
                      setGalleryMode(thumb.mode);
                      setZoomed(false);
                    }}
                    className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      galleryMode === thumb.mode
                        ? 'border-[#38271D] ring-2 ring-[#B58B52]/40'
                        : 'border-[#38271D]/10 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-[#F8F5EF]">
                      <ProductVisual
                        product={product}
                        activeColorHex={activeColor?.hex}
                        forceStudioView={thumb.mode === 'studio'}
                        blueprintMode={thumb.mode === 'blueprint'}
                      />
                    </div>
                    <p className="px-2.5 py-1.5 text-[11px] font-medium text-[#38271D] bg-white truncate">
                      {thumb.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Contiguous Purchase & Enquiry Module */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#B58B52]">
                  {product.category} · {product.room}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D] mt-1.5 leading-tight">
                  {product.name}
                </h1>
              </div>

              <div className="pb-5 border-b border-[#38271D]/10">
                <p className="text-3xl font-semibold text-[#38271D] tabular-nums">
                  {formatIndianRupee(product.samplePrice)}
                </p>
                <p className="text-xs text-[#252525]/60 mt-1">{t.product.demoPriceNotice}</p>
              </div>

              <p className="text-sm sm:text-base text-[#252525]/80 leading-relaxed">
                {product.description}
              </p>

              {/* Color Swatches */}
              <div>
                <p className="text-xs font-medium text-[#252525]/70 mb-2.5">
                  {t.product.availableColors}:{' '}
                  <span className="text-[#38271D] font-semibold">{activeColor?.name}</span>
                </p>
                <div className="flex items-center gap-3">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        if (!product.imageUrl || idx > 0) {
                          setGalleryMode('studio');
                        }
                      }}
                      title={color.name}
                      aria-label={`Select color ${color.name}`}
                      className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                        selectedColorIdx === idx
                          ? 'border-[#38271D] scale-110 ring-2 ring-[#B58B52]/40'
                          : 'border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Specifications Table */}
              <div className="bg-[#F8F5EF] rounded-xl p-5 border border-[#38271D]/10 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#252525]/65">{t.product.material}</span>
                  <span className="font-medium text-right text-[#38271D]">{product.material}</span>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-[#38271D]/8">
                  <span className="text-[#252525]/65">{t.product.dimensions}</span>
                  <span className="font-medium text-right text-[#38271D] tabular-nums">
                    {product.dimensions}
                  </span>
                </div>
                {product.seatingCapacity && (
                  <div className="flex justify-between gap-4 pt-2 border-t border-[#38271D]/8">
                    <span className="text-[#252525]/65">{t.product.seatingCapacity}</span>
                    <span className="font-medium text-right text-[#38271D]">
                      {product.seatingCapacity}
                    </span>
                  </div>
                )}
              </div>

              {/* Primary CTAs */}
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => triggerWhatsAppEnquiry(whatsappMessage)}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#B58B52]" />
                  {t.product.enquireWhatsapp}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={triggerCall}
                    className="py-3 px-4 rounded-xl border border-[#38271D]/20 text-sm font-medium text-[#38271D] hover:bg-[#F8F5EF] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[#B58B52]" />
                    {t.product.callNow}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerWhatsAppEnquiry(deliveryMessage)}
                    className="py-3 px-4 rounded-xl border border-[#38271D]/20 text-sm font-medium text-[#38271D] hover:bg-[#F8F5EF] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Truck className="w-4 h-4 text-[#B58B52]" />
                    {t.product.deliveryEnquiry}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      wishlisted
                        ? 'border-[#B58B52] bg-[#F8F5EF] text-[#38271D]'
                        : 'border-[#38271D]/15 text-[#252525] hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#B58B52] text-[#B58B52]' : ''}`} />
                    {wishlisted ? 'Saved' : 'Wishlist'}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleCompare(product.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      compared
                        ? 'border-[#B58B52] bg-[#F8F5EF] text-[#38271D]'
                        : 'border-[#38271D]/15 text-[#252525] hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <Scale className="w-4 h-4" />
                    {compared ? 'Comparing' : 'Compare'}
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerWhatsAppEnquiry(shareMessage)}
                    className="py-2.5 px-3 rounded-xl border border-[#38271D]/15 text-xs font-medium text-[#252525] hover:bg-[#F8F5EF] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20 pt-14 border-t border-[#38271D]/10">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38271D] mb-8">
                {t.product.relatedProducts}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
};
