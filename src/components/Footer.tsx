import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';

export const Footer: React.FC = () => {
  const { businessConfig, categories, language, setLanguage, t, triggerWhatsAppEnquiry, triggerCall } =
    useStore();
  const googlePlace = useGoogleMapsPlace();

  const resolvedAddress =
    businessConfig.fullAddress || googlePlace.formattedAddress || businessConfig.locationLabel;
  const resolvedHours =
    businessConfig.businessHours || googlePlace.weekdayDescriptions?.[0] || 'Configurable in Demo Admin';
  const directionsUrl =
    businessConfig.googleMapsProfileUrl ||
    googlePlace.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Murali Furniture Mall Anakapalle Andhra Pradesh India'
    )}`;

  return (
    <footer className="bg-[#38271D] text-[#F8F5EF] pt-16 pb-24 md:pb-12 border-t border-[#B58B52]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F8F5EF]/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <svg
                width="36"
                height="36"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="40" height="40" rx="8" fill="#F8F5EF" />
                <path
                  d="M10 28V13L20 22L30 13V28"
                  stroke="#38271D"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M14 28H26" stroke="#B58B52" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span className="font-serif text-xl font-semibold text-[#F8F5EF]">
                {businessConfig.businessName}
              </span>
            </div>
            <p className="text-sm text-[#F8F5EF]/75 leading-relaxed">
              {businessConfig.aboutBody}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded text-xs cursor-pointer transition-colors ${
                  language === 'en' ? 'bg-[#B58B52] text-white' : 'bg-white/10 text-[#F8F5EF]/80'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('te')}
                className={`px-2.5 py-1 rounded text-xs cursor-pointer transition-colors ${
                  language === 'te' ? 'bg-[#B58B52] text-white' : 'bg-white/10 text-[#F8F5EF]/80'
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5EF]/75">
              <li>
                <Link to="/" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.collections}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.wishlist}
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.compare}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#B58B52] transition-colors">
                  {t.nav.admin}
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              {t.footer.categories}
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#F8F5EF]/75">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#B58B52] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Contact & Directions */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              {t.footer.showroomContact}
            </h3>
            <div className="space-y-3 text-sm text-[#F8F5EF]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B58B52] shrink-0 mt-0.5" />
                <span>{resolvedAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B58B52] shrink-0 mt-0.5" />
                <span>{resolvedHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B58B52] shrink-0" />
                <button
                  type="button"
                  onClick={triggerCall}
                  className="hover:text-[#B58B52] text-left transition-colors cursor-pointer"
                >
                  {businessConfig.phoneNumber || 'Phone configurable in Demo Admin'}
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B58B52] text-white text-xs font-medium hover:bg-[#9C7540] transition-colors whitespace-nowrap"
              >
                {t.contactForm.getDirections}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() =>
                  triggerWhatsAppEnquiry(
                    'Hello Murali Furniture Mall, I visited your website and would like to know more about your furniture collections.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#F8F5EF]/25 text-[#F8F5EF] text-xs font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Demo Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F5EF]/60">
          <p>
            © {new Date().getFullYear()} {businessConfig.businessName},{' '}
            {businessConfig.locationLabel}. {t.footer.rightsReserved}
          </p>
          <p>
            Showroom Demo Preview — Sample products &amp; prices are illustrative until confirmed by showroom.
          </p>
        </div>
      </div>
    </footer>
  );
};
