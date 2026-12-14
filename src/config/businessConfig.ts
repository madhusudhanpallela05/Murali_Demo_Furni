import { BusinessConfig, DemoReview } from '../types/furniture';

/**
 * Central Business Configuration for Murali Furniture Mall.
 * Update these fields in code or temporarily via the /admin demo dashboard.
 * Contact fields remain unconfigured (empty) until supplied by the showroom owner.
 */
export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'Murali Furniture Mall',
  locationLabel: 'Anakapalle, Andhra Pradesh, India',
  fullAddress: '',
  phoneNumber: '',
  whatsappNumber: '',
  businessHours: '',
  googleMapsProfileUrl: '',
  // Default town center viewport for Anakapalle until live Place search resolves showroom coordinates
  coordinates: {
    lat: 17.6913,
    lng: 83.0039,
  },
  offerHeading: 'Make Your Dream Home a Reality',
  offerSubheading: 'Explore our latest furniture collections and showroom offers.',
  aboutHeadline: 'Crafted for Comfort. Styled for Every Room.',
  aboutBody:
    'At Murali Furniture Mall, we believe that every home deserves furniture that reflects its personality. Explore furniture collections designed to bring comfort, functionality and elegance to your living spaces.',
  demoNoticeText:
    'Demonstration Preview: Sample furniture listings and indicative prices are shown for preview purposes. Contact the showroom directly for live stock and final pricing.',
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  whyChooseItems: [
    {
      id: 'in-person',
      title: 'Explore Furniture in Person',
      description: 'Visit our Anakapalle showroom floor to inspect wood grains, upholstery textures, and build finish firsthand.',
      icon: 'Store',
    },
    {
      id: 'personalized',
      title: 'Personalized Product Enquiries',
      description: 'Speak directly with showroom staff regarding dimensions, fabric shades, and home suitability.',
      icon: 'MessageSquareHeart',
    },
    {
      id: 'wide-range',
      title: 'Wide Range of Furniture Categories',
      description: 'Browse living room sofas, bedroom sets, dining tables, wardrobes, and office seating under one roof.',
      icon: 'LayoutGrid',
    },
    {
      id: 'assistance',
      title: 'Direct Showroom Assistance',
      description: 'Receive straightforward guidance on sizing, placement, and material care before deciding.',
      icon: 'Users',
    },
    {
      id: 'whatsapp',
      title: 'Easy WhatsApp Communication',
      description: 'Send any shortlisted product straight to WhatsApp to check availability and showroom details.',
      icon: 'MessageCircle',
    },
    {
      id: 'delivery',
      title: 'Delivery Enquiries',
      description: 'Discuss local Anakapalle and regional transport arrangements directly with our showroom team.',
      icon: 'Truck',
    },
  ],
};

export const DEMO_TESTIMONIALS: DemoReview[] = [
  {
    id: 'demo-rev-1',
    authorName: 'Srinivas Rao K.',
    location: 'Anakapalle',
    rating: 5,
    categoryBought: 'Living Room Sofa Set',
    comment:
      'Sample demonstration review: Visiting the showroom made it easy to compare sofa comfort and wood polish tones in person before finalizing our living room set.',
    isDemo: true,
  },
  {
    id: 'demo-rev-2',
    authorName: 'Lakshmi Narayana M.',
    location: 'Visakhapatnam District',
    rating: 5,
    categoryBought: 'King Size Storage Bed',
    comment:
      'Sample demonstration review: Helpful staff explained storage bed dimensions and mattress options clearly. WhatsApp enquiry saved us time before visiting.',
    isDemo: true,
  },
  {
    id: 'demo-rev-3',
    authorName: 'Padmavathi Devi P.',
    location: 'Anakapalle',
    rating: 5,
    categoryBought: '6-Seater Dining Table',
    comment:
      'Sample demonstration review: Wide selection of dining sets and wardrobes under one roof with prompt assistance on delivery scheduling.',
    isDemo: true,
  },
  {
    id: 'demo-rev-4',
    authorName: 'Venkatesh Babu G.',
    location: 'Elamanchili',
    rating: 5,
    categoryBought: 'Office Desk & Chair',
    comment:
      'Sample demonstration review: Found ergonomic seating and a solid study desk cleanly presented on the showroom floor.',
    isDemo: true,
  },
];

export function formatIndianRupee(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function sanitizePhoneNumber(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function buildProductWhatsAppMessage(productName: string, price: number): string {
  const formatted = price.toLocaleString('en-IN');
  return `Hello Murali Furniture Mall, I am interested in the ${productName} displayed on your website for ₹${formatted}. Could you please share availability, actual price, delivery details and any available offers?`;
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string | null {
  const digits = whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
