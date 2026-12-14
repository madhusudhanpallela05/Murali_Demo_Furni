import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, MessageCircle, Scale } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, formatIndianRupee } from '../config/businessConfig';
import { Product } from '../types/furniture';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const {
    isInWishlist,
    toggleWishlist,
    isInCompare,
    toggleCompare,
    setQuickViewProduct,
    triggerWhatsAppEnquiry,
    t,
  } = useStore();

  const wishlisted = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  if (viewMode === 'list') {
    return (
      <article className="group bg-white rounded-xl border border-[#38271D]/10 overflow-hidden grid grid-cols-1 sm:grid-cols-[260px_1fr] transition-shadow hover:shadow-md">
        <Link to={`/product/${product.slug}`} className="relative aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden bg-[#F8F5EF]">
          <ProductVisual
            product={product}
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#252525]/60">
                  {product.category} · {product.material}
                </p>
                <Link to={`/product/${product.slug}`}>
                  <h3 className="font-serif text-xl font-semibold text-[#38271D] mt-1 hover:text-[#B58B52] transition-colors">
                    {product.name}
                  </h3>
                </Link>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  aria-label="Compare product"
                  title={t.product.compare}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    compared
                      ? 'bg-[#38271D] border-[#38271D] text-white'
                      : 'border-[#38271D]/15 text-[#38271D] hover:bg-[#F8F5EF]'
                  }`}
                >
                  <Scale className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="w-9 h-9 rounded-full border border-[#38271D]/15 flex items-center justify-center text-[#38271D] hover:bg-[#F8F5EF] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${wishlisted ? 'fill-[#B58B52] text-[#B58B52]' : ''}`}
                  />
                </button>
              </div>
            </div>

            <p className="text-sm text-[#252525]/75 mt-2.5 line-clamp-2">{product.description}</p>
            <p className="text-xs text-[#252525]/55 mt-2 tabular-nums">
              {t.product.dimensions}: {product.dimensions}
              {product.seatingCapacity ? ` · ${product.seatingCapacity}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#38271D]/10">
            <div>
              <p className="text-xl font-semibold text-[#38271D] tabular-nums">
                {formatIndianRupee(product.samplePrice)}
              </p>
              <p className="text-[11px] text-[#252525]/55">Sample Demo Price</p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                className="px-4 py-2 rounded-lg border border-[#38271D]/20 text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" />
                {t.product.quickView}
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerWhatsAppEnquiry(
                    buildProductWhatsAppMessage(product.name, product.samplePrice)
                  )
                }
                className="px-4 py-2 rounded-lg bg-[#38271D] text-[#F8F5EF] text-xs font-medium hover:bg-[#4E3729] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#B58B52]" />
                {t.product.enquireWhatsapp}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-xl border border-[#38271D]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Image Zone (65%+ visual weight) */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F5EF]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <ProductVisual
            product={product}
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Wishlist & Compare Corner Actions */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label="Compare product"
            title={t.product.compare}
            className={`w-9 h-9 rounded-full backdrop-blur-sm border flex items-center justify-center transition-colors cursor-pointer ${
              compared
                ? 'bg-[#38271D] border-[#38271D] text-white'
                : 'bg-white/90 border-[#38271D]/10 text-[#38271D] hover:bg-white'
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-[#38271D]/10 flex items-center justify-center text-[#38271D] hover:bg-white transition-colors cursor-pointer"
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#B58B52] text-[#B58B52]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Content Zone */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#252525]/60 truncate">
            {product.category} · {product.material}
          </p>
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-lg font-semibold text-[#38271D] mt-1 leading-snug hover:text-[#B58B52] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#38271D] tabular-nums">
              {formatIndianRupee(product.samplePrice)}
            </span>
            <span className="text-[11px] text-[#252525]/50">Sample Price</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#38271D]/8">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="py-2 px-3 rounded-lg border border-[#38271D]/15 text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            {t.product.quickView}
          </button>
          <button
            type="button"
            onClick={() =>
              triggerWhatsAppEnquiry(
                buildProductWhatsAppMessage(product.name, product.samplePrice)
              )
            }
            className="py-2 px-3 rounded-lg bg-[#38271D] text-[#F8F5EF] text-xs font-medium hover:bg-[#4E3729] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#B58B52]" />
            WhatsApp
          </button>
        </div>
      </div>
    </article>
  );
};
