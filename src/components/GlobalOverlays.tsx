import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  Copy,
  Heart,
  MessageCircle,
  Phone,
  Scale,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, formatIndianRupee } from '../config/businessConfig';
import { ProductVisual } from './ProductVisual';

export const GlobalOverlays: React.FC = () => {
  const {
    products,
    quickViewProduct,
    setQuickViewProduct,
    searchDrawerOpen,
    setSearchDrawerOpen,
    contactActionNotice,
    closeContactActionNotice,
    toastMessage,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    triggerWhatsAppEnquiry,
    t,
  } = useStore();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedMessage, setCopiedMessage] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setSelectedColorIdx(0);
  }, [quickViewProduct?.id]);

  const filteredSearchProducts = searchQuery.trim()
    ? products.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.room.toLowerCase().includes(q)
        );
      })
    : products.slice(0, 6);

  const handleCopyPreview = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#38271D] text-[#F8F5EF] text-sm font-medium shadow-xl border border-[#B58B52]/30 whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Search Overlay */}
      {searchDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchDrawerOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#38271D]/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-[#38271D]/10 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#38271D]/60 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    setSearchDrawerOpen(false);
                    navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
                placeholder={t.nav.searchPlaceholder}
                className="w-full text-sm sm:text-base text-[#252525] placeholder:text-[#252525]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchDrawerOpen(false)}
                aria-label="Close search"
                className="p-2 rounded-lg text-[#252525]/60 hover:bg-[#F8F5EF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#38271D]/8">
              {filteredSearchProducts.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#252525]/70">
                  {t.filters.noResultsTitle}
                </div>
              ) : (
                filteredSearchProducts.slice(0, 8).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchDrawerOpen(false);
                      navigate(`/product/${item.slug}`);
                    }}
                    className="w-full px-5 py-3.5 flex items-center gap-4 hover:bg-[#F8F5EF] text-left transition-colors cursor-pointer"
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-[#38271D]/10">
                      <ProductVisual product={item} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-[#252525] truncate">{item.name}</p>
                      <p className="text-xs text-[#252525]/60 truncate">
                        {item.category} · {item.material}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#38271D] tabular-nums shrink-0">
                      {formatIndianRupee(item.samplePrice)}
                    </span>
                  </button>
                ))
              )}
            </div>

            {searchQuery.trim() && (
              <div className="p-3 bg-[#F8F5EF] border-t border-[#38271D]/10 text-right">
                <button
                  type="button"
                  onClick={() => {
                    setSearchDrawerOpen(false);
                    navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#38271D] text-white text-xs font-medium hover:bg-[#4E3729] cursor-pointer"
                >
                  See all results for &ldquo;{searchQuery.trim()}&rdquo;
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-[#38271D]/10 overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#F8F5EF]">
              <ProductVisual
                product={quickViewProduct}
                activeColorHex={quickViewProduct.colors[selectedColorIdx]?.hex}
                forceStudioView={selectedColorIdx > 0}
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#B58B52] tracking-wide">
                      {quickViewProduct.category} · {quickViewProduct.room}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#38271D] mt-1">
                      {quickViewProduct.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Close quick view"
                    className="p-2 rounded-lg text-[#252525]/60 hover:bg-[#F8F5EF] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4">
                  <p className="text-2xl font-semibold text-[#38271D] tabular-nums">
                    {formatIndianRupee(quickViewProduct.samplePrice)}
                  </p>
                  <p className="text-xs text-[#252525]/60 mt-1">{t.product.demoPriceNotice}</p>
                </div>

                <p className="text-sm text-[#252525]/80 leading-relaxed mt-4">
                  {quickViewProduct.description}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-2.5 text-sm border-t border-[#38271D]/10 pt-4">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#252525]/60">{t.product.material}</dt>
                    <dd className="font-medium text-right">{quickViewProduct.material}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#252525]/60">{t.product.dimensions}</dt>
                    <dd className="font-medium text-right tabular-nums">{quickViewProduct.dimensions}</dd>
                  </div>
                  {quickViewProduct.seatingCapacity && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#252525]/60">{t.product.seatingCapacity}</dt>
                      <dd className="font-medium text-right">{quickViewProduct.seatingCapacity}</dd>
                    </div>
                  )}
                </dl>

                {/* Color Selection */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#252525]/70 mb-2">
                    {t.product.availableColors}:{' '}
                    <span className="text-[#38271D] font-semibold">
                      {quickViewProduct.colors[selectedColorIdx]?.name}
                    </span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {quickViewProduct.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColorIdx(idx)}
                        title={c.name}
                        aria-label={`Select color ${c.name}`}
                        className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                          selectedColorIdx === idx
                            ? 'border-[#38271D] scale-110 ring-2 ring-[#B58B52]/40'
                            : 'border-black/15 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    triggerWhatsAppEnquiry(
                      buildProductWhatsAppMessage(
                        quickViewProduct.name,
                        quickViewProduct.samplePrice
                      )
                    )
                  }
                  className="w-full py-3 px-4 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#B58B52]" />
                  {t.product.enquireWhatsapp}
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      isInWishlist(quickViewProduct.id)
                        ? 'border-[#B58B52] bg-[#F8F5EF] text-[#38271D]'
                        : 'border-[#38271D]/15 text-[#252525] hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isInWishlist(quickViewProduct.id) ? 'fill-[#B58B52] text-[#B58B52]' : ''
                      }`}
                    />
                    Wishlist
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(quickViewProduct.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      isInCompare(quickViewProduct.id)
                        ? 'border-[#B58B52] bg-[#F8F5EF] text-[#38271D]'
                        : 'border-[#38271D]/15 text-[#252525] hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <Scale className="w-4 h-4" />
                    Compare
                  </button>
                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="py-2.5 px-3 rounded-xl border border-[#38271D]/15 text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] flex items-center justify-center"
                  >
                    {t.product.viewDetails}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Graceful Notice When Showroom Phone/WhatsApp Not Yet Configured */}
      {contactActionNotice && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeContactActionNotice}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#38271D]/15 p-6 sm:p-7 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F8F5EF] flex items-center justify-center text-[#38271D]">
                  {contactActionNotice.type === 'whatsapp' ? (
                    <MessageCircle className="w-5 h-5 text-[#B58B52]" />
                  ) : (
                    <Phone className="w-5 h-5 text-[#B58B52]" />
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#38271D]">
                    {contactActionNotice.type === 'whatsapp'
                      ? 'WhatsApp Number Not Yet Configured'
                      : 'Showroom Phone Not Yet Configured'}
                  </h3>
                  <p className="text-xs text-[#252525]/65">
                    Demo configuration protection — no invented phone numbers are used.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeContactActionNotice}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#252525]/60 hover:bg-[#F8F5EF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#252525]/80 leading-relaxed">
              To test live {contactActionNotice.type === 'whatsapp' ? 'WhatsApp enquiries' : 'click-to-call'} directly from this preview, enter the showroom&apos;s real phone and WhatsApp number in the Demo Admin panel or <code className="text-xs bg-[#F8F5EF] px-1.5 py-0.5 rounded">businessConfig.ts</code>.
            </p>

            {contactActionNotice.messagePreview && (
              <div className="bg-[#F8F5EF] rounded-xl p-4 border border-[#38271D]/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#38271D]">
                    Generated WhatsApp Enquiry Message
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPreview(contactActionNotice.messagePreview!)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B58B52] hover:text-[#38271D] cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#252525]/85 leading-relaxed">
                  {contactActionNotice.messagePreview}
                </p>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeContactActionNotice}
                className="px-4 py-2 rounded-lg border border-[#38271D]/15 text-xs font-medium text-[#252525] hover:bg-[#F8F5EF] cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/admin"
                onClick={closeContactActionNotice}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#38271D] text-[#F8F5EF] text-xs font-medium hover:bg-[#4E3729]"
              >
                <Settings className="w-3.5 h-3.5 text-[#B58B52]" />
                Configure in Demo Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
