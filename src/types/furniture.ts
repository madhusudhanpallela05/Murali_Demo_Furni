export type CategoryName =
  | 'Sofa Sets'
  | 'Beds & Mattresses'
  | 'Dining Tables'
  | 'Wardrobes'
  | 'Office Furniture'
  | 'Chairs & Recliners'
  | 'TV Units'
  | 'Dressing Tables'
  | 'Coffee Tables'
  | 'Storage Furniture';

export type RoomName = 'Living Room' | 'Bedroom' | 'Dining Room' | 'Home Office';

export type IllustrationVariant =
  | 'l-sofa'
  | 'carved-sofa'
  | 'chesterfield-sofa'
  | 'loveseat'
  | 'king-storage-bed'
  | 'queen-bed'
  | 'upholstered-bed'
  | 'mattress'
  | 'dining-6-marble'
  | 'dining-4-wood'
  | 'dining-classic'
  | 'sliding-wardrobe'
  | 'hinged-wardrobe'
  | 'mirror-wardrobe'
  | 'executive-chair'
  | 'executive-desk'
  | 'mesh-chair'
  | 'recliner'
  | 'teak-armchair'
  | 'accent-chair'
  | 'tv-unit-low'
  | 'tv-unit-fluted'
  | 'tv-unit-wall'
  | 'dressing-arch'
  | 'dressing-compact'
  | 'dressing-vanity'
  | 'coffee-designer'
  | 'coffee-round'
  | 'coffee-nesting'
  | 'sideboard'
  | 'shoe-cabinet'
  | 'bookshelf';

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryName;
  room: RoomName;
  samplePrice: number;
  material: string;
  dimensions: string;
  seatingCapacity?: string;
  colors: ProductColorOption[];
  imageUrl?: string;
  illustrationVariant: IllustrationVariant;
  description: string;
  featured: boolean;
  isDemoData: boolean;
}

export interface BusinessConfig {
  businessName: string;
  locationLabel: string;
  fullAddress: string;
  phoneNumber: string;
  whatsappNumber: string;
  businessHours: string;
  googleMapsProfileUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  offerHeading: string;
  offerSubheading: string;
  aboutHeadline: string;
  aboutBody: string;
  demoNoticeText: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  whyChooseItems: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
  }>;
}

export interface DemoReview {
  id: string;
  authorName: string;
  location: string;
  rating: number;
  comment: string;
  categoryBought: string;
  isDemo: boolean;
}

export interface GoogleMapsPhotoItem {
  uri: string;
  widthPx?: number;
  heightPx?: number;
  googleMapsURI?: string;
  authorAttributions: Array<{
    displayName?: string;
    uri?: string;
    photoURI?: string;
  }>;
}

export interface GoogleMapsReviewItem {
  authorName: string;
  authorUri?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: string;
}

export interface GoogleMapsPlaceData {
  placeId?: string;
  displayName?: string;
  formattedAddress?: string;
  location?: { lat: number; lng: number };
  rating?: number;
  userRatingCount?: number;
  weekdayDescriptions?: string[];
  nationalPhoneNumber?: string;
  googleMapsURI?: string;
  photos: GoogleMapsPhotoItem[];
  reviews: GoogleMapsReviewItem[];
  status: 'idle' | 'loading' | 'loaded' | 'not-found' | 'error';
  errorMessage?: string;
}

export type LanguageCode = 'en' | 'te';
