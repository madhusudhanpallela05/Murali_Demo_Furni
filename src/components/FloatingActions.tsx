import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Home, Layers, MessageCircle, Phone, Scale, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const FloatingActions: React.FC = () => {
  const { compareIds, clearCompare, triggerWhatsAppEnquiry, triggerCall, t } = useStore();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      {/* Desktop Floating Action Cluster (WhatsApp + Scroll Top) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3">
        {compareIds.length > 0 && (
          <div className="flex items-center gap-2 bg-[#38271D] text-[#F8F5EF] px-4 py-2.5 rounded-xl shadow-lg border border-[#B58B52]/30">
            <Scale className="w-4 h-4 text-[#B58B52]" />
            <span className="text-xs font-medium tabular-nums">
              {t.nav.compare} ({compareIds.length}/3)
            </span>
            <button
              type="button"
              onClick={() => navigate('/compare')}
              className="ml-1 px-2.5 py-1 rounded bg-[#B58B52] text-white text-xs font-medium hover:bg-[#9C7540] cursor-pointer"
            >
              View
            </button>
            <button
              type="button"
              onClick={clearCompare}
              aria-label="Clear comparison"
              className="p-1 text-[#F8F5EF]/70 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {showScrollTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="w-11 h-11 rounded-full bg-white text-[#38271D] border border-[#38271D]/15 shadow-md hover:bg-[#F8F5EF] flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              triggerWhatsAppEnquiry(
                'Hello Murali Furniture Mall, I would like to enquire about your showroom furniture.'
              )
            }
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#38271D] text-[#F8F5EF] border border-[#B58B52]/40 shadow-lg hover:bg-[#4E3729] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-[#B58B52]" />
            <span className="text-sm font-medium whitespace-nowrap">WhatsApp Enquiry</span>
          </button>
        </div>
      </div>

      {/* Mobile Sticky Bottom Navigation (<= 56px height to respect <=15% viewport cap) */}
      <nav
        aria-label="Mobile quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#38271D]/15 grid grid-cols-4"
      >
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            location.pathname === '/' ? 'text-[#38271D]' : 'text-[#252525]/70'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>{t.mobileBar.home}</span>
        </Link>
        <Link
          to="/products"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            location.pathname.startsWith('/products') ? 'text-[#38271D]' : 'text-[#252525]/70'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{t.mobileBar.products}</span>
        </Link>
        <button
          type="button"
          onClick={triggerCall}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#38271D] cursor-pointer"
        >
          <Phone className="w-4 h-4" />
          <span>{t.mobileBar.call}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            triggerWhatsAppEnquiry(
              'Hello Murali Furniture Mall, I would like to enquire about your furniture.'
            )
          }
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold bg-[#38271D] text-[#F8F5EF] cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#B58B52]" />
          <span>{t.mobileBar.whatsapp}</span>
        </button>
      </nav>
    </>
  );
};
