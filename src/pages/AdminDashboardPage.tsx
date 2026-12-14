import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Check,
  ExternalLink,
  FolderPlus,
  LayoutDashboard,
  MapPin,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { formatIndianRupee } from '../config/businessConfig';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';
import { useStore } from '../context/StoreContext';
import { PageSEO } from '../components/PageSEO';
import { CategoryName, IllustrationVariant, Product, RoomName } from '../types/furniture';

type AdminTab = 'overview' | 'products' | 'categories' | 'business';

const ILLUSTRATION_VARIANTS: IllustrationVariant[] = [
  'carved-sofa',
  'l-sofa',
  'chesterfield-sofa',
  'loveseat',
  'king-storage-bed',
  'queen-bed',
  'upholstered-bed',
  'mattress',
  'dining-6-marble',
  'dining-4-wood',
  'dining-classic',
  'sliding-wardrobe',
  'hinged-wardrobe',
  'mirror-wardrobe',
  'executive-chair',
  'executive-desk',
  'mesh-chair',
  'recliner',
  'teak-armchair',
  'accent-chair',
  'tv-unit-low',
  'tv-unit-fluted',
  'tv-unit-wall',
  'dressing-arch',
  'dressing-compact',
  'dressing-vanity',
  'coffee-designer',
  'coffee-round',
  'coffee-nesting',
  'sideboard',
  'shoe-cabinet',
  'bookshelf',
];

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    categories,
    businessConfig,
    wishlistIds,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    removeCategory,
    updateBusinessConfig,
    resetDemoData,
    showToast,
  } = useStore();
  const googlePlace = useGoogleMapsPlace();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Business form state
  const [bizForm, setBizForm] = useState({
    fullAddress: businessConfig.fullAddress,
    phoneNumber: businessConfig.phoneNumber,
    whatsappNumber: businessConfig.whatsappNumber,
    businessHours: businessConfig.businessHours,
    googleMapsProfileUrl: businessConfig.googleMapsProfileUrl,
    offerHeading: businessConfig.offerHeading,
    offerSubheading: businessConfig.offerSubheading,
  });

  const handleOpenNewProduct = () => {
    setIsCreatingNew(true);
    setEditingProduct({
      id: `mfm-${Date.now()}`,
      slug: `custom-furniture-${Date.now()}`,
      name: '',
      category: categories[0] || 'Sofa Sets',
      room: 'Living Room',
      samplePrice: 19999,
      material: 'Solid Sheesham Wood',
      dimensions: '180 x 85 x 85 cm',
      seatingCapacity: '',
      colors: [{ name: 'Dark Walnut', hex: '#38271D' }],
      imageUrl: '',
      illustrationVariant: 'carved-sofa',
      description: '',
      featured: true,
      isDemoData: true,
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const slug = editingProduct.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const cleaned: Product = {
      ...editingProduct,
      slug: slug || editingProduct.slug,
      imageUrl: editingProduct.imageUrl?.trim() || undefined,
      seatingCapacity: editingProduct.seatingCapacity?.trim() || undefined,
    };

    if (isCreatingNew) {
      addProduct(cleaned);
      showToast('Product added to demo catalog');
    } else {
      updateProduct(cleaned);
      showToast('Product updated in demo catalog');
    }
    setEditingProduct(null);
    setIsCreatingNew(false);
  };

  const handleInlinePriceChange = (product: Product, newPrice: number) => {
    if (Number.isNaN(newPrice) || newPrice < 0) return;
    updateProduct({ ...product, samplePrice: newPrice });
  };

  const handleSaveBusiness = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessConfig(bizForm);
    showToast('Showroom contact details & banner updated');
  };

  const handleFillFromGoogleMaps = () => {
    const next = {
      ...bizForm,
      fullAddress: googlePlace.formattedAddress || bizForm.fullAddress,
      phoneNumber: googlePlace.nationalPhoneNumber || bizForm.phoneNumber,
      businessHours:
        googlePlace.weekdayDescriptions?.slice(0, 2).join(' · ') || bizForm.businessHours,
      googleMapsProfileUrl: googlePlace.googleMapsURI || bizForm.googleMapsProfileUrl,
    };
    setBizForm(next);
    updateBusinessConfig(next);
    showToast('Imported available showroom details from Google Maps');
  };

  return (
    <>
      <PageSEO
        title={`Demo Admin Dashboard | ${businessConfig.businessName}`}
        description="Demonstration management dashboard for Murali Furniture Mall."
      />

      {/* Explicit Demo Security Disclaimer */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-amber-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-start sm:items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
            <p>
              <strong>Demonstration Dashboard (Local Storage Only):</strong> Changes are stored in this browser&apos;s{' '}
              <code className="bg-amber-100 px-1 rounded">localStorage</code> for previewing. Authentication and a database are required before production use.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-medium hover:bg-amber-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#38271D] text-white text-xs font-medium hover:bg-[#4E3729]"
            >
              Preview Website
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-[#F8F5EF] min-h-screen py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header & Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-[#38271D]">
                Showroom Demo Admin
              </h1>
              <p className="text-sm text-[#252525]/70 mt-1">
                Manage sample products, prices, categories, showroom contact details, and promotional banners.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-[#38271D]/10">
              {[
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'products', label: 'Products', icon: Package },
                { id: 'categories', label: 'Categories', icon: FolderPlus },
                { id: 'business', label: 'Contact & Banners', icon: MapPin },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as AdminTab)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#38271D] text-[#F8F5EF]'
                        : 'text-[#252525]/75 hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white rounded-xl p-6 border border-[#38271D]/10">
                  <p className="text-xs text-[#252525]/60">Catalog Products (Demo)</p>
                  <p className="font-serif text-3xl font-semibold text-[#38271D] mt-2 tabular-nums">
                    {products.length}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-[#38271D]/10">
                  <p className="text-xs text-[#252525]/60">Featured on Home</p>
                  <p className="font-serif text-3xl font-semibold text-[#38271D] mt-2 tabular-nums">
                    {products.filter((p) => p.featured).length}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-[#38271D]/10">
                  <p className="text-xs text-[#252525]/60">Active Categories</p>
                  <p className="font-serif text-3xl font-semibold text-[#38271D] mt-2 tabular-nums">
                    {categories.length}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-[#38271D]/10">
                  <p className="text-xs text-[#252525]/60">Visitor Wishlist (Local)</p>
                  <p className="font-serif text-3xl font-semibold text-[#38271D] mt-2 tabular-nums">
                    {wishlistIds.length}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#38271D]/10 space-y-4">
                <h2 className="font-serif text-xl font-semibold text-[#38271D]">
                  Google Maps Place Status
                </h2>
                <p className="text-sm text-[#252525]/75">
                  Status:{' '}
                  <span className="font-semibold text-[#38271D]">
                    {googlePlace.status === 'loaded'
                      ? `Connected (${googlePlace.photos.length} live Google Maps photos, ${googlePlace.reviews.length} reviews found)`
                      : googlePlace.status === 'loading'
                      ? 'Searching Google Maps...'
                      : 'Using configurable showroom defaults'}
                  </span>
                </p>
                {googlePlace.formattedAddress && (
                  <p className="text-xs text-[#252525]/70">
                    Google Maps Address: {googlePlace.formattedAddress}
                  </p>
                )}
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('business')}
                    className="px-4 py-2 rounded-lg bg-[#38271D] text-[#F8F5EF] text-xs font-medium cursor-pointer"
                  >
                    Configure Phone &amp; WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('products')}
                    className="px-4 py-2 rounded-lg border border-[#38271D]/20 text-xs font-medium text-[#38271D] cursor-pointer"
                  >
                    Manage Products &amp; Prices
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-2xl border border-[#38271D]/10 overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-[#38271D]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#38271D]">
                    Catalog Manager ({products.length})
                  </h2>
                  <p className="text-xs text-[#252525]/65 mt-0.5">
                    Edit sample prices inline, toggle featured status, add, edit, or delete products.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenNewProduct}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-xs font-medium hover:bg-[#4E3729] cursor-pointer self-start"
                >
                  <Plus className="w-4 h-4 text-[#B58B52]" />
                  Add Product
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F8F5EF] text-xs font-semibold text-[#38271D] border-b border-[#38271D]/10">
                      <th className="p-4">Product</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Sample Price (₹)</th>
                      <th className="p-4">Featured</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#38271D]/10">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F8F5EF]/40">
                        <td className="p-4">
                          <p className="font-medium text-[#38271D]">{product.name}</p>
                          <p className="text-xs text-[#252525]/60">{product.material}</p>
                        </td>
                        <td className="p-4 text-xs text-[#252525]/80">
                          {product.category} · {product.room}
                        </td>
                        <td className="p-4">
                          <input
                            type="number"
                            value={product.samplePrice}
                            onChange={(e) =>
                              handleInlinePriceChange(product, Number(e.target.value))
                            }
                            aria-label={`Sample price for ${product.name}`}
                            className="w-28 px-2.5 py-1.5 rounded-lg border border-[#38271D]/15 text-xs font-semibold text-[#38271D] tabular-nums"
                          />
                        </td>
                        <td className="p-4">
                          <button
                            type="button"
                            onClick={() =>
                              updateProduct({ ...product, featured: !product.featured })
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                              product.featured
                                ? 'bg-[#38271D] text-[#F8F5EF]'
                                : 'bg-[#F8F5EF] text-[#252525]/65'
                            }`}
                          >
                            <Star
                              className={`w-3 h-3 ${
                                product.featured ? 'fill-[#B58B52] text-[#B58B52]' : ''
                              }`}
                            />
                            {product.featured ? 'Featured' : 'Standard'}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setIsCreatingNew(false);
                                setEditingProduct(product);
                              }}
                              aria-label={`Edit ${product.name}`}
                              className="p-2 rounded-lg border border-[#38271D]/15 text-[#38271D] hover:bg-[#F8F5EF] cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(product)}
                              aria-label={`Delete ${product.name}`}
                              className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CATEGORIES TAB */}
          {activeTab === 'categories' && (
            <div className="bg-white rounded-2xl p-6 border border-[#38271D]/10 space-y-6">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#38271D]">
                  Manage Categories
                </h2>
                <p className="text-xs text-[#252525]/65 mt-0.5">
                  Add or remove furniture categories in the demo store.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCategoryName.trim()) return;
                  addCategory(newCategoryName.trim() as CategoryName);
                  setNewCategoryName('');
                  showToast('Category added');
                }}
                className="flex flex-wrap gap-3"
              >
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="New category name..."
                  className="px-3.5 py-2 rounded-lg border border-[#38271D]/15 text-sm flex-1 min-w-[220px]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#38271D] text-white text-xs font-medium cursor-pointer"
                >
                  Add Category
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {categories.map((cat) => {
                  const count = products.filter((p) => p.category === cat).length;
                  return (
                    <div
                      key={cat}
                      className="p-4 rounded-xl bg-[#F8F5EF] border border-[#38271D]/10 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-medium text-sm text-[#38271D]">{cat}</p>
                        <p className="text-xs text-[#252525]/60 tabular-nums">{count} products</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          removeCategory(cat);
                          showToast(`Removed category ${cat}`);
                        }}
                        aria-label={`Remove ${cat}`}
                        className="p-1.5 rounded text-[#252525]/50 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* BUSINESS & OFFERS TAB */}
          {activeTab === 'business' && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#38271D]/10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#38271D]">
                    Showroom Contact Details &amp; Promotional Banner
                  </h2>
                  <p className="text-xs text-[#252525]/65 mt-0.5">
                    Configure real phone, WhatsApp, address, hours, and banner text for this preview.
                  </p>
                </div>
                {googlePlace.status === 'loaded' && (
                  <button
                    type="button"
                    onClick={handleFillFromGoogleMaps}
                    className="px-4 py-2 rounded-lg border border-[#B58B52] text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] cursor-pointer self-start"
                  >
                    Fill from Google Maps Listing
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveBusiness} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      Showroom Phone Number (Click-to-Call)
                    </label>
                    <input
                      type="text"
                      value={bizForm.phoneNumber}
                      onChange={(e) => setBizForm({ ...bizForm, phoneNumber: e.target.value })}
                      placeholder="e.g. +91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      WhatsApp Business Number (10 digits or +91...)
                    </label>
                    <input
                      type="text"
                      value={bizForm.whatsappNumber}
                      onChange={(e) => setBizForm({ ...bizForm, whatsappNumber: e.target.value })}
                      placeholder="e.g. 9198XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      Full Showroom Address
                    </label>
                    <input
                      type="text"
                      value={bizForm.fullAddress}
                      onChange={(e) => setBizForm({ ...bizForm, fullAddress: e.target.value })}
                      placeholder="Showroom street address, Anakapalle, Andhra Pradesh"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      Showroom Hours
                    </label>
                    <input
                      type="text"
                      value={bizForm.businessHours}
                      onChange={(e) => setBizForm({ ...bizForm, businessHours: e.target.value })}
                      placeholder="e.g. Mon–Sun: 9:30 AM – 9:00 PM"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      Google Business Profile / Maps URL
                    </label>
                    <input
                      type="url"
                      value={bizForm.googleMapsProfileUrl}
                      onChange={(e) =>
                        setBizForm({ ...bizForm, googleMapsProfileUrl: e.target.value })
                      }
                      placeholder="https://maps.google.com/..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#38271D]/10 grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      Promotional Banner Heading
                    </label>
                    <input
                      type="text"
                      value={bizForm.offerHeading}
                      onChange={(e) => setBizForm({ ...bizForm, offerHeading: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      Promotional Banner Subheading
                    </label>
                    <input
                      type="text"
                      value={bizForm.offerSubheading}
                      onChange={(e) => setBizForm({ ...bizForm, offerSubheading: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#38271D]/15 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] cursor-pointer"
                >
                  <Check className="w-4 h-4 text-[#B58B52]" />
                  Save Demo Changes
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setEditingProduct(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-[#38271D]">
                {isCreatingNew ? 'Add New Furniture Item' : `Edit ${editingProduct.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-1.5 rounded-lg hover:bg-[#F8F5EF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#38271D] mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, name: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as CategoryName,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1">Room</label>
                  <select
                    value={editingProduct.room}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        room: e.target.value as RoomName,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  >
                    <option value="Living Room">Living Room</option>
                    <option value="Bedroom">Bedroom</option>
                    <option value="Dining Room">Dining Room</option>
                    <option value="Home Office">Home Office</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1">
                    Sample Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editingProduct.samplePrice}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        samplePrice: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1">Material</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.material}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, material: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.dimensions}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, dimensions: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1">
                    Studio Silhouette (if no photo)
                  </label>
                  <select
                    value={editingProduct.illustrationVariant}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        illustrationVariant: e.target.value as IllustrationVariant,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  >
                    {ILLUSTRATION_VARIANTS.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#38271D] mb-1">
                    Custom Image URL (optional — leave blank for matching studio visual)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.imageUrl ?? ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, imageUrl: e.target.value })
                    }
                    placeholder="/src/assets/images/..."
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#38271D] mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProduct.description}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#38271D]/15 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-lg border border-[#38271D]/15 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#38271D] text-white text-xs font-medium cursor-pointer"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-xl font-semibold text-[#38271D]">
              Delete &ldquo;{deleteTarget.name}&rdquo;?
            </h3>
            <p className="text-sm text-[#252525]/75">
              This will remove the item ({formatIndianRupee(deleteTarget.samplePrice)}) from your local browser demo catalog.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg border border-[#38271D]/15 text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProduct(deleteTarget.id);
                  setDeleteTarget(null);
                  showToast('Product deleted from demo catalog');
                }}
                className="px-4 py-2 rounded-lg bg-red-700 text-white text-xs font-medium hover:bg-red-800 cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
