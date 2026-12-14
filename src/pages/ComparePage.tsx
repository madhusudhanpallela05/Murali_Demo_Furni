import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Scale, Trash2 } from 'lucide-react';
import { buildProductWhatsAppMessage, formatIndianRupee } from '../config/businessConfig';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { ProductVisual } from '../components/ProductVisual';

export const ComparePage: React.FC = () => {
  const {
    products,
    compareIds,
    toggleCompare,
    clearCompare,
    businessConfig,
    triggerWhatsAppEnquiry,
    t,
  } = useStore();

  const comparedProducts = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageSEO
        title={`Compare Furniture | ${businessConfig.businessName}`}
        description="Compare dimensions, materials, finishes, and sample prices side by side."
      />

      <section className="bg-[#F8F5EF] py-12 border-b border-[#38271D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
              Compare Furniture ({comparedProducts.length}/3)
            </h1>
            <p className="text-sm text-[#252525]/70 mt-1">
              Side-by-side comparison of dimensions, materials, and sample pricing.
            </p>
          </div>
          {comparedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="px-4 py-2 rounded-lg border border-[#38271D]/20 bg-white text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] cursor-pointer self-start"
            >
              Clear Comparison
            </button>
          )}
        </div>
      </section>

      <section className="py-14 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {comparedProducts.length === 0 ? (
            <div className="bg-[#F8F5EF] rounded-2xl p-12 text-center border border-[#38271D]/10 max-w-xl mx-auto space-y-4">
              <Scale className="w-10 h-10 text-[#B58B52] mx-auto" />
              <h2 className="font-serif text-2xl font-semibold text-[#38271D]">
                No Products Selected to Compare
              </h2>
              <p className="text-sm text-[#252525]/70">
                Select up to 3 furniture items using the compare button on any product card.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium"
              >
                Browse Products
                <ArrowRight className="w-4 h-4 text-[#B58B52]" />
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#38271D]/10 rounded-2xl">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F5EF] border-b border-[#38271D]/10">
                    <th className="p-5 w-48 text-xs font-semibold text-[#38271D] align-top">
                      Specification
                    </th>
                    {comparedProducts.map((p) => (
                      <th key={p.id} className="p-5 align-top border-l border-[#38271D]/10">
                        <div className="space-y-3">
                          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#38271D]/10">
                            <ProductVisual product={p} />
                          </div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${p.slug}`}
                              className="font-serif text-base font-semibold text-[#38271D] hover:text-[#B58B52]"
                            >
                              {p.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleCompare(p.id)}
                              aria-label={`Remove ${p.name}`}
                              className="p-1.5 rounded text-[#252525]/50 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#38271D]/10 text-sm">
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">
                      Sample Price
                    </td>
                    {comparedProducts.map((p) => (
                      <td
                        key={p.id}
                        className="p-4 border-l border-[#38271D]/10 font-semibold text-[#38271D] tabular-nums"
                      >
                        {formatIndianRupee(p.samplePrice)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">Category</td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#38271D]/10">
                        {p.category} ({p.room})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">
                      {t.product.material}
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#38271D]/10">
                        {p.material}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">
                      {t.product.dimensions}
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#38271D]/10 tabular-nums">
                        {p.dimensions}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">
                      {t.product.seatingCapacity}
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#38271D]/10">
                        {p.seatingCapacity || '—'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">Finishes</td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#38271D]/10">
                        <div className="flex flex-wrap gap-1.5">
                          {p.colors.map((c) => (
                            <span
                              key={c.name}
                              className="inline-flex items-center gap-1.5 text-xs text-[#252525]/80"
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/15"
                                style={{ backgroundColor: c.hex }}
                              />
                              {c.name}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#252525]/70 bg-[#F8F5EF]/40">Enquire</td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-[#38271D]/10">
                        <button
                          type="button"
                          onClick={() =>
                            triggerWhatsAppEnquiry(
                              buildProductWhatsAppMessage(p.name, p.samplePrice)
                            )
                          }
                          className="w-full py-2.5 px-3 rounded-lg bg-[#38271D] text-[#F8F5EF] text-xs font-medium hover:bg-[#4E3729] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#B58B52]" />
                          WhatsApp
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
