import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const {
    businessConfig,
    wishlistIds,
    compareIds,
    language,
    setLanguage,
    t,
    setSearchDrawerOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoNoticeDismissed, setDemoNoticeDismissed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.collections, to: '/collections' },
    { label: t.nav.products, to: '/products' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      {/* Slim Demo Preview Notice & Language Bar (<= 36px) */}
      {!demoNoticeDismissed && (
        <div className="bg-[#38271D] text-[#F8F5EF] text-xs border-b border-[#B58B52]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
            <p className="truncate opacity-90">{businessConfig.demoNoticeText}</p>
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                    language === 'en' ? 'bg-[#B58B52] text-white font-medium' : 'text-[#F8F5EF]/80 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <span className="opacity-40" aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setLanguage('te')}
                  className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                    language === 'te' ? 'bg-[#B58B52] text-white font-medium' : 'text-[#F8F5EF]/80 hover:text-white'
                  }`}
                >
                  తెలుగు
                </button>
              </div>
              <Link
                to="/admin"
                className="hidden sm:inline-block text-[#F8F5EF]/85 hover:text-[#B58B52] underline underline-offset-4 whitespace-nowrap"
              >
                {t.nav.admin}
              </Link>
              <button
                type="button"
                onClick={() => setDemoNoticeDismissed(true)}
                aria-label="Dismiss demo notice"
                className="text-[#F8F5EF]/70 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky 3-Zone Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#38271D]/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Custom Elegant Monogram + Single-Line Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B52] rounded"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="40" height="40" rx="8" fill="#38271D" />
              <path
                d="M10 28V13L20 22L30 13V28"
                stroke="#F8F5EF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M14 28H26" stroke="#B58B52" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#38271D]">
              {businessConfig.businessName}
            </span>
          </Link>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#252525]/80">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#38271D] ${
                  isActive(link.to)
                    ? 'text-[#38271D] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#B58B52]'
                    : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: Search, Wishlist & Primary Visit Showroom Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchDrawerOpen(true)}
              aria-label="Search furniture"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#38271D] hover:bg-[#F8F5EF] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#38271D] hover:bg-[#F8F5EF] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B58B52] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.visitShowroom}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-11 h-11 rounded-lg flex items-center justify-center text-[#38271D] hover:bg-[#F8F5EF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#38271D]/10 bg-white px-4 py-5 space-y-4">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive(link.to)
                      ? 'bg-[#F8F5EF] text-[#38271D]'
                      : 'text-[#252525] hover:bg-[#F8F5EF]/60'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {compareIds.length > 0 && (
                <Link
                  to="/compare"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-lg text-base font-medium text-[#252525] hover:bg-[#F8F5EF]/60"
                >
                  {t.nav.compare} ({compareIds.length})
                </Link>
              )}
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#38271D]/80 hover:bg-[#F8F5EF]/60"
              >
                {t.nav.admin}
              </Link>
            </nav>

            <div className="pt-3 border-t border-[#38271D]/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-2 rounded-md text-xs font-medium cursor-pointer ${
                    language === 'en' ? 'bg-[#38271D] text-white' : 'bg-[#F8F5EF] text-[#38271D]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('te')}
                  className={`px-3 py-2 rounded-md text-xs font-medium cursor-pointer ${
                    language === 'te' ? 'bg-[#38271D] text-white' : 'bg-[#F8F5EF] text-[#38271D]'
                  }`}
                >
                  తెలుగు
                </button>
              </div>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-sm font-medium whitespace-nowrap"
              >
                {t.nav.visitShowroom}
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
