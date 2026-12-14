import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { ProductCard } from '../components/ProductCard';

export const ProductsPage: React.FC = () => {
  const { products, categories, businessConfig, t } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') ?? 'All');
  const [selectedRoom, setSelectedRoom] = useState(searchParams.get('room') ?? 'All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  const [sortOrder, setSortOrder] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Sync URL query params if navigated from nav/category cards
  useEffect(() => {
    const qParam = searchParams.get('q') ?? '';
    const catParam = searchParams.get('category') ?? 'All';
    const roomParam = searchParams.get('room') ?? 'All';
    setSearchQuery(qParam);
    setSelectedCategory(catParam);
    setSelectedRoom(roomParam);
  }, [searchParams]);

  // Brief subtle skeleton loading transition on filter changes
  const triggerFilterTransition = () => {
    setIsTransitioning(true);
    window.setTimeout(() => setIsTransitioning(false), 180);
  };

  const materialOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.material.toLowerCase().includes('teak')) set.add('Teakwood');
      if (p.material.toLowerCase().includes('sheesham')) set.add('Sheesham Wood');
      if (p.material.toLowerCase().includes('walnut')) set.add('Walnut');
      if (p.material.toLowerCase().includes('bouclé') || p.material.toLowerCase().includes('linen') || p.material.toLowerCase().includes('velvet'))
        set.add('Upholstered Fabric');
      if (p.material.toLowerCase().includes('engineered') || p.material.toLowerCase().includes('laminate'))
        set.add('Engineered Wood');
      if (p.material.toLowerCase().includes('travertine') || p.material.toLowerCase().includes('stone') || p.material.toLowerCase().includes('glass'))
        set.add('Stone & Glass');
    });
    return Array.from(set);
  }, [products]);

  const colorOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      p.colors.forEach((c) => {
        if (c.name.toLowerCase().includes('walnut')) set.add('Walnut');
        else if (c.name.toLowerCase().includes('teak') || c.name.toLowerCase().includes('oak')) set.add('Teak / Oak');
        else if (c.name.toLowerCase().includes('cream') || c.name.toLowerCase().includes('ivory')) set.add('Cream / Ivory');
        else if (c.name.toLowerCase().includes('charcoal') || c.name.toLowerCase().includes('black')) set.add('Charcoal / Black');
        else if (c.name.toLowerCase().includes('cognac') || c.name.toLowerCase().includes('mocha')) set.add('Cognac / Mocha');
      });
    });
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (selectedRoom !== 'All' && p.room !== selectedRoom) return false;
        if (p.samplePrice > maxPrice) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q);
          if (!match) return false;
        }

        if (selectedMaterial !== 'All') {
          const m = p.material.toLowerCase();
          if (selectedMaterial === 'Teakwood' && !m.includes('teak')) return false;
          if (selectedMaterial === 'Sheesham Wood' && !m.includes('sheesham')) return false;
          if (selectedMaterial === 'Walnut' && !m.includes('walnut')) return false;
          if (
            selectedMaterial === 'Upholstered Fabric' &&
            !m.includes('bouclé') &&
            !m.includes('linen') &&
            !m.includes('velvet') &&
            !m.includes('fabric')
          )
            return false;
          if (
            selectedMaterial === 'Engineered Wood' &&
            !m.includes('engineered') &&
            !m.includes('laminate')
          )
            return false;
          if (
            selectedMaterial === 'Stone & Glass' &&
            !m.includes('travertine') &&
            !m.includes('stone') &&
            !m.includes('glass')
          )
            return false;
        }

        if (selectedColor !== 'All') {
          const colorNames = p.colors.map((c) => c.name.toLowerCase()).join(' ');
          if (selectedColor === 'Walnut' && !colorNames.includes('walnut')) return false;
          if (
            selectedColor === 'Teak / Oak' &&
            !colorNames.includes('teak') &&
            !colorNames.includes('oak')
          )
            return false;
          if (
            selectedColor === 'Cream / Ivory' &&
            !colorNames.includes('cream') &&
            !colorNames.includes('ivory')
          )
            return false;
          if (
            selectedColor === 'Charcoal / Black' &&
            !colorNames.includes('charcoal') &&
            !colorNames.includes('black')
          )
            return false;
          if (
            selectedColor === 'Cognac / Mocha' &&
            !colorNames.includes('cognac') &&
            !colorNames.includes('mocha')
          )
            return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOrder === 'price-asc') return a.samplePrice - b.samplePrice;
        if (sortOrder === 'price-desc') return b.samplePrice - a.samplePrice;
        return Number(b.featured) - Number(a.featured);
      });
  }, [
    products,
    selectedCategory,
    selectedRoom,
    maxPrice,
    searchQuery,
    selectedMaterial,
    selectedColor,
    sortOrder,
  ]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedRoom('All');
    setSelectedMaterial('All');
    setSelectedColor('All');
    setMaxPrice(50000);
    setSortOrder('featured');
    setSearchParams({});
    triggerFilterTransition();
  };

  return (
    <>
      <PageSEO
        title={`Furniture Catalog | ${businessConfig.businessName}`}
        description="Browse over 30 furniture pieces across sofas, beds, dining tables, wardrobes, office chairs, TV units, and coffee tables."
      />

      {/* Header Band */}
      <section className="bg-[#F8F5EF] py-12 border-b border-[#38271D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#B58B52]">
            {businessConfig.businessName} · Demo Catalog
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D] mt-1">
            {selectedCategory !== 'All'
              ? selectedCategory
              : selectedRoom !== 'All'
              ? `${selectedRoom} Collection`
              : 'Furniture Collection'}
          </h1>
          <p className="text-sm text-[#252525]/70 mt-2 max-w-2xl">
            {t.sections.featuredProductsSub}
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-white min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search + Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#38271D]/10">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#38271D]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  triggerFilterTransition();
                }}
                placeholder={t.filters.searchProducts}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#38271D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#252525]/50 hover:text-[#38271D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-[#252525]/65 tabular-nums">
                {filteredProducts.length} {t.filters.productsFound}
              </span>

              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                aria-label={t.filters.sortBy}
                className="px-3.5 py-2 rounded-lg border border-[#38271D]/15 bg-white text-xs font-medium text-[#38271D] focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
              >
                <option value="featured">{t.filters.sortFeatured}</option>
                <option value="price-asc">{t.filters.sortPriceAsc}</option>
                <option value="price-desc">{t.filters.sortPriceDesc}</option>
              </select>

              <div className="inline-flex rounded-lg border border-[#38271D]/15 p-0.5 bg-[#F8F5EF]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-2 rounded-md cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-[#38271D] shadow-xs' : 'text-[#252525]/60'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-2 rounded-md cursor-pointer ${
                    viewMode === 'list' ? 'bg-white text-[#38271D] shadow-xs' : 'text-[#252525]/60'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-3 space-y-6">
              <div className="bg-[#F8F5EF] rounded-2xl p-5 border border-[#38271D]/10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#38271D]">
                    <SlidersHorizontal className="w-4 h-4 text-[#B58B52]" />
                    Filters
                  </span>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="text-xs font-medium text-[#B58B52] hover:text-[#38271D] underline cursor-pointer"
                  >
                    {t.filters.clearFilters}
                  </button>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#38271D] mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      triggerFilterTransition();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#38271D]/15 text-xs focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  >
                    <option value="All">{t.filters.allCategories}</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Room Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#38271D] mb-2">Room</label>
                  <select
                    value={selectedRoom}
                    onChange={(e) => {
                      setSelectedRoom(e.target.value);
                      triggerFilterTransition();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#38271D]/15 text-xs focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  >
                    <option value="All">All Rooms</option>
                    <option value="Living Room">Living Room</option>
                    <option value="Bedroom">Bedroom</option>
                    <option value="Dining Room">Dining Room</option>
                    <option value="Home Office">Home Office</option>
                  </select>
                </div>

                {/* Price Range Filter */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-[#38271D]">
                      {t.filters.priceRange}
                    </label>
                    <span className="text-xs font-medium text-[#38271D] tabular-nums">
                      Up to ₹{maxPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={50000}
                    step={2500}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#38271D] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#252525]/55 tabular-nums mt-1">
                    <span>₹5,000</span>
                    <span>₹50,000</span>
                  </div>
                </div>

                {/* Material Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#38271D] mb-2">
                    {t.product.material}
                  </label>
                  <select
                    value={selectedMaterial}
                    onChange={(e) => {
                      setSelectedMaterial(e.target.value);
                      triggerFilterTransition();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#38271D]/15 text-xs focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  >
                    <option value="All">{t.filters.allMaterials}</option>
                    {materialOptions.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Color Filter */}
                <div>
                  <label className="block text-xs font-semibold text-[#38271D] mb-2">
                    Finish / Color
                  </label>
                  <select
                    value={selectedColor}
                    onChange={(e) => {
                      setSelectedColor(e.target.value);
                      triggerFilterTransition();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#38271D]/15 text-xs focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  >
                    <option value="All">{t.filters.allColors}</option>
                    {colorOptions.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </aside>

            {/* Product Results */}
            <div className="lg:col-span-9">
              {isTransitioning ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#38271D]/10 overflow-hidden bg-white animate-pulse"
                    >
                      <div className="aspect-[4/3] bg-[#F8F5EF]" />
                      <div className="p-5 space-y-3">
                        <div className="h-3 w-2/3 bg-[#F8F5EF] rounded" />
                        <div className="h-5 w-4/5 bg-[#F8F5EF] rounded" />
                        <div className="h-4 w-1/3 bg-[#F8F5EF] rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="bg-[#F8F5EF] rounded-2xl p-12 text-center border border-[#38271D]/10 space-y-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#38271D]">
                    {t.filters.noResultsTitle}
                  </h3>
                  <p className="text-sm text-[#252525]/70 max-w-md mx-auto">
                    {t.filters.noResultsBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="px-5 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] cursor-pointer"
                  >
                    {t.filters.clearFilters}
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} viewMode="grid" />
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} viewMode="list" />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
