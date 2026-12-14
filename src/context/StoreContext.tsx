import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import initialProductsRaw from '../data/products.json';
import {
  DEFAULT_BUSINESS_CONFIG,
  buildWhatsAppUrl,
  sanitizePhoneNumber,
} from '../config/businessConfig';
import { CATEGORIES_META } from '../data/catalogMeta';
import { TRANSLATIONS, Translations } from '../i18n/translations';
import { BusinessConfig, CategoryName, LanguageCode, Product } from '../types/furniture';

const STORAGE_KEYS = {
  PRODUCTS: 'mfm_demo_products_v1',
  CATEGORIES: 'mfm_demo_categories_v1',
  BUSINESS: 'mfm_demo_business_v1',
  WISHLIST: 'mfm_wishlist_v1',
  COMPARE: 'mfm_compare_v1',
  RECENT: 'mfm_recent_v1',
  LANGUAGE: 'mfm_lang_v1',
};

interface ContactActionNotice {
  type: 'whatsapp' | 'call';
  messagePreview?: string;
}

interface StoreContextValue {
  products: Product[];
  categories: CategoryName[];
  businessConfig: BusinessConfig;
  wishlistIds: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  language: LanguageCode;
  t: Translations;
  quickViewProduct: Product | null;
  searchDrawerOpen: boolean;
  contactActionNotice: ContactActionNotice | null;
  toastMessage: string | null;
  setLanguage: (lang: LanguageCode) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setSearchDrawerOpen: (open: boolean) => void;
  closeContactActionNotice: () => void;
  showToast: (msg: string) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
  recordRecentlyViewed: (productId: string) => void;
  triggerWhatsAppEnquiry: (message: string) => void;
  triggerCall: () => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (name: CategoryName) => void;
  removeCategory: (name: CategoryName) => void;
  updateBusinessConfig: (next: Partial<BusinessConfig>) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    safeReadStorage<Product[]>(STORAGE_KEYS.PRODUCTS, initialProductsRaw as Product[])
  );

  const [categories, setCategories] = useState<CategoryName[]>(() =>
    safeReadStorage<CategoryName[]>(
      STORAGE_KEYS.CATEGORIES,
      CATEGORIES_META.map((c) => c.name)
    )
  );

  const [businessConfig, setBusinessConfig] = useState<BusinessConfig>(() => ({
    ...DEFAULT_BUSINESS_CONFIG,
    ...safeReadStorage<Partial<BusinessConfig>>(STORAGE_KEYS.BUSINESS, {}),
  }));

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );

  const [compareIds, setCompareIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.COMPARE, [])
  );

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.RECENT, [])
  );

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const stored = safeReadStorage<string>(STORAGE_KEYS.LANGUAGE, 'en');
    return stored === 'te' ? 'te' : 'en';
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
  const [contactActionNotice, setContactActionNotice] = useState<ContactActionNotice | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // ignore quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch {
      // ignore
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BUSINESS, JSON.stringify(businessConfig));
    } catch {
      // ignore
    }
  }, [businessConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewedIds));
    } catch {
      // ignore
    }
  }, [recentlyViewedIds]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, JSON.stringify(lang));
    } catch {
      // ignore
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
        return next;
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleCompare = useCallback(
    (productId: string) => {
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          showToast('Removed from compare list');
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 3) {
          showToast('You can compare up to 3 furniture pieces at a time');
          return prev;
        }
        showToast('Added to product comparison');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInCompare = useCallback(
    (productId: string) => compareIds.includes(productId),
    [compareIds]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 6);
    });
  }, []);

  const triggerWhatsAppEnquiry = useCallback(
    (message: string) => {
      const url = buildWhatsAppUrl(businessConfig.whatsappNumber, message);
      if (!url) {
        setContactActionNotice({ type: 'whatsapp', messagePreview: message });
        return;
      }
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    },
    [businessConfig.whatsappNumber]
  );

  const triggerCall = useCallback(() => {
    const clean = sanitizePhoneNumber(businessConfig.phoneNumber);
    if (!clean) {
      setContactActionNotice({ type: 'call' });
      return;
    }
    window.location.href = `tel:${clean}`;
  }, [businessConfig.phoneNumber]);

  const closeContactActionNotice = useCallback(() => {
    setContactActionNotice(null);
  }, []);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const updateProduct = useCallback((product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const addCategory = useCallback((name: CategoryName) => {
    setCategories((prev) => (prev.includes(name) ? prev : [...prev, name]));
  }, []);

  const removeCategory = useCallback((name: CategoryName) => {
    setCategories((prev) => prev.filter((c) => c !== name));
  }, []);

  const updateBusinessConfig = useCallback((next: Partial<BusinessConfig>) => {
    setBusinessConfig((prev) => ({ ...prev, ...next }));
  }, []);

  const resetDemoData = useCallback(() => {
    setProducts(initialProductsRaw as Product[]);
    setCategories(CATEGORIES_META.map((c) => c.name));
    setBusinessConfig(DEFAULT_BUSINESS_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
      localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
      localStorage.removeItem(STORAGE_KEYS.BUSINESS);
    } catch {
      // ignore
    }
    showToast('Demo catalog and settings restored to defaults');
  }, [showToast]);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      categories,
      businessConfig,
      wishlistIds,
      compareIds,
      recentlyViewedIds,
      language,
      t: TRANSLATIONS[language],
      quickViewProduct,
      searchDrawerOpen,
      contactActionNotice,
      toastMessage,
      setLanguage,
      setQuickViewProduct,
      setSearchDrawerOpen,
      closeContactActionNotice,
      showToast,
      toggleWishlist,
      isInWishlist,
      toggleCompare,
      isInCompare,
      clearCompare,
      recordRecentlyViewed,
      triggerWhatsAppEnquiry,
      triggerCall,
      addProduct,
      updateProduct,
      deleteProduct,
      addCategory,
      removeCategory,
      updateBusinessConfig,
      resetDemoData,
    }),
    [
      products,
      categories,
      businessConfig,
      wishlistIds,
      compareIds,
      recentlyViewedIds,
      language,
      quickViewProduct,
      searchDrawerOpen,
      contactActionNotice,
      toastMessage,
      setLanguage,
      closeContactActionNotice,
      showToast,
      toggleWishlist,
      isInWishlist,
      toggleCompare,
      isInCompare,
      clearCompare,
      recordRecentlyViewed,
      triggerWhatsAppEnquiry,
      triggerCall,
      addProduct,
      updateProduct,
      deleteProduct,
      addCategory,
      removeCategory,
      updateBusinessConfig,
      resetDemoData,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
