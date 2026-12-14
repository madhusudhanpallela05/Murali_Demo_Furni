import React from 'react';
import { useStore } from '../context/StoreContext';
import { ContactEnquirySection } from '../components/ContactEnquirySection';
import { PageSEO } from '../components/PageSEO';
import { ShowroomGallerySection } from '../components/ShowroomGallerySection';

export const ContactPage: React.FC = () => {
  const { businessConfig, t } = useStore();

  return (
    <>
      <PageSEO
        title={`Contact & Showroom Location | ${businessConfig.businessName}`}
        description={`Visit ${businessConfig.businessName} in ${businessConfig.locationLabel}. View Google Maps directions, showroom hours, and send a WhatsApp enquiry.`}
      />

      <section className="bg-[#F8F5EF] py-12 border-b border-[#38271D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#B58B52]">{businessConfig.locationLabel}</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#38271D] mt-1">
            {t.nav.contact}
          </h1>
          <p className="text-sm sm:text-base text-[#252525]/70 mt-2 max-w-2xl">
            {t.sections.contactSub}
          </p>
        </div>
      </section>

      <ContactEnquirySection />
      <ShowroomGallerySection />
    </>
  );
};
