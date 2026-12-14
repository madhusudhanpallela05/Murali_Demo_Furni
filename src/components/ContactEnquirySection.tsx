import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useGoogleMapsPlace } from '../context/GoogleMapsDataContext';
import { useStore } from '../context/StoreContext';
import { ShowroomMap } from './ShowroomMap';

export const ContactEnquirySection: React.FC = () => {
  const { businessConfig, categories, triggerWhatsAppEnquiry, triggerCall, t } = useStore();
  const googlePlace = useGoogleMapsPlace();

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [category, setCategory] = useState<string>(categories[0] || 'Sofa Sets');
  const [budget, setBudget] = useState('₹20,000 – ₹40,000');
  const [message, setMessage] = useState('');
  const [confirmedPreview, setConfirmedPreview] = useState<string | null>(null);

  const resolvedAddress =
    businessConfig.fullAddress ||
    googlePlace.formattedAddress ||
    `${businessConfig.locationLabel} (Full street address configurable in Demo Admin)`;

  const resolvedHours =
    businessConfig.businessHours ||
    (googlePlace.weekdayDescriptions && googlePlace.weekdayDescriptions.length > 0
      ? googlePlace.weekdayDescriptions.join(' · ')
      : 'Showroom timings configurable in Demo Admin');

  const directionsUrl =
    businessConfig.googleMapsProfileUrl ||
    googlePlace.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Murali Furniture Mall Anakapalle Andhra Pradesh India'
    )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = `Hello Murali Furniture Mall,
I would like to submit a furniture enquiry:
• Name: ${fullName.trim()}
• Mobile: ${mobileNumber.trim()}
• Interested Category: ${category}
• Estimated Budget: ${budget}
• Details: ${message.trim() || 'Looking for showroom guidance and available options.'}`;
    setConfirmedPreview(formatted);
  };

  return (
    <section id="contact-section" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38271D]">
            {t.sections.contactTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#252525]/70 mt-2">{t.sections.contactSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Map + Showroom Info */}
          <div className="lg:col-span-7 space-y-6">
            <ShowroomMap />

            <div className="bg-[#F8F5EF] rounded-2xl p-6 border border-[#38271D]/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#38271D]">
                  <MapPin className="w-4 h-4 text-[#B58B52]" />
                  <span>{t.contactForm.showroomAddress}</span>
                </div>
                <p className="text-sm text-[#252525]/80 leading-relaxed">{resolvedAddress}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#38271D]">
                  <Clock className="w-4 h-4 text-[#B58B52]" />
                  <span>{t.contactForm.showroomHours}</span>
                </div>
                <p className="text-sm text-[#252525]/80 leading-relaxed">{resolvedHours}</p>
              </div>

              <div className="sm:col-span-2 pt-3 border-t border-[#38271D]/10 flex flex-wrap items-center gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors whitespace-nowrap"
                >
                  {t.contactForm.getDirections}
                  <ExternalLink className="w-4 h-4 text-[#B58B52]" />
                </a>

                <button
                  type="button"
                  onClick={triggerCall}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#38271D]/20 bg-white text-[#38271D] text-sm font-medium hover:bg-[#F8F5EF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#B58B52]" />
                  {businessConfig.phoneNumber || t.product.callNow}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Customer Enquiry Form */}
          <div className="lg:col-span-5 bg-[#F8F5EF] rounded-2xl p-6 sm:p-8 border border-[#38271D]/10">
            <h3 className="font-serif text-2xl font-semibold text-[#38271D]">
              Send a Showroom Enquiry
            </h3>
            <p className="text-xs text-[#252525]/65 mt-1 mb-6">
              Fill out your requirements below to review and send directly via WhatsApp.
            </p>

            {!confirmedPreview ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                    {t.contactForm.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#38271D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                    {t.contactForm.mobileNumber}
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#38271D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      {t.contactForm.category}
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#38271D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                      {t.contactForm.budget}
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#38271D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                    >
                      <option value="Under ₹15,000">Under ₹15,000</option>
                      <option value="₹15,000 – ₹30,000">₹15,000 – ₹30,000</option>
                      <option value="₹20,000 – ₹40,000">₹20,000 – ₹40,000</option>
                      <option value="₹40,000 – ₹75,000">₹40,000 – ₹75,000</option>
                      <option value="₹75,000+">₹75,000+ (Full Room / Home)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#38271D] mb-1.5">
                    {t.contactForm.message}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share room sizes, preferred wood finish, or delivery area..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#38271D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#B58B52]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#B58B52]" />
                  {t.contactForm.previewEnquiry}
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-[#38271D]/15 space-y-2">
                  <p className="text-xs font-semibold text-[#B58B52]">
                    Confirm Your WhatsApp Enquiry
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-[#252525]/85 leading-relaxed">
                    {confirmedPreview}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => triggerWhatsAppEnquiry(confirmedPreview)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#38271D] text-[#F8F5EF] text-sm font-medium hover:bg-[#4E3729] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B58B52]" />
                    {t.contactForm.confirmAndSend}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmedPreview(null)}
                    className="py-3 px-4 rounded-xl border border-[#38271D]/20 bg-white text-xs font-medium text-[#38271D] hover:bg-[#F8F5EF] cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
