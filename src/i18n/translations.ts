import { LanguageCode } from '../types/furniture';

export interface Translations {
  nav: {
    home: string;
    collections: string;
    products: string;
    about: string;
    contact: string;
    visitShowroom: string;
    searchPlaceholder: string;
    wishlist: string;
    compare: string;
    admin: string;
  };
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    exploreCollections: string;
    enquireWhatsapp: string;
  };
  sections: {
    shopByCategory: string;
    shopByCategorySub: string;
    exploreCollection: string;
    featuredProducts: string;
    featuredProductsSub: string;
    viewAllProducts: string;
    shopByRoom: string;
    shopByRoomSub: string;
    whyChooseTitle: string;
    whyChooseSub: string;
    aboutTitle: string;
    visitOurShowroom: string;
    galleryTitle: string;
    gallerySub: string;
    reviewsTitle: string;
    reviewsSub: string;
    viewGoogleReviews: string;
    recentlyViewed: string;
    budgetFinder: string;
    budgetFinderSub: string;
    contactTitle: string;
    contactSub: string;
  };
  product: {
    quickView: string;
    enquireWhatsapp: string;
    callNow: string;
    addToWishlist: string;
    savedInWishlist: string;
    compare: string;
    comparing: string;
    shareWhatsapp: string;
    deliveryEnquiry: string;
    material: string;
    dimensions: string;
    seatingCapacity: string;
    availableColors: string;
    relatedProducts: string;
    demoPriceNotice: string;
    viewDetails: string;
  };
  filters: {
    searchProducts: string;
    allCategories: string;
    allMaterials: string;
    allColors: string;
    priceRange: string;
    sortBy: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    clearFilters: string;
    productsFound: string;
    noResultsTitle: string;
    noResultsBody: string;
  };
  contactForm: {
    fullName: string;
    mobileNumber: string;
    category: string;
    budget: string;
    message: string;
    previewEnquiry: string;
    confirmAndSend: string;
    getDirections: string;
    showroomHours: string;
    showroomAddress: string;
  };
  mobileBar: {
    home: string;
    products: string;
    call: string;
    whatsapp: string;
  };
  footer: {
    quickLinks: string;
    categories: string;
    showroomContact: string;
    rightsReserved: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: {
    nav: {
      home: 'Home',
      collections: 'Collections',
      products: 'Products',
      about: 'About Us',
      contact: 'Contact Us',
      visitShowroom: 'Visit Showroom',
      searchPlaceholder: 'Search sofas, beds, wardrobes...',
      wishlist: 'Wishlist',
      compare: 'Compare',
      admin: 'Demo Admin',
    },
    hero: {
      eyebrow: 'Anakapalle, Andhra Pradesh',
      headingLine1: 'Beautiful Furniture.',
      headingLine2: 'Beautiful Homes.',
      subtitle:
        'Discover furniture that brings comfort, elegance and personality to every corner of your home.',
      exploreCollections: 'Explore Collections',
      enquireWhatsapp: 'Enquire on WhatsApp',
    },
    sections: {
      shopByCategory: 'Shop by Category',
      shopByCategorySub: 'Explore handcrafted furniture collections across every living space.',
      exploreCollection: 'Explore Collection',
      featuredProducts: 'Featured Furniture',
      featuredProductsSub:
        'Sample showcase selection with indicative rupee pricing. Enquire on WhatsApp for showroom availability.',
      viewAllProducts: 'View All Products',
      shopByRoom: 'Shop by Room',
      shopByRoomSub: 'Curated room inspirations tailored for modern Indian homes.',
      whyChooseTitle: 'Why Choose Murali Furniture Mall',
      whyChooseSub: 'Thoughtful showroom service designed around personal guidance and convenience.',
      aboutTitle: 'About Murali Furniture Mall',
      visitOurShowroom: 'Visit Our Showroom',
      galleryTitle: 'Showroom Gallery',
      gallerySub: 'View showroom visuals and category highlights in full detail.',
      reviewsTitle: 'Customer Impressions',
      reviewsSub: 'Guest feedback and showroom reviews.',
      viewGoogleReviews: 'View Google Reviews',
      recentlyViewed: 'Recently Viewed Pieces',
      budgetFinder: 'Browse by Budget',
      budgetFinderSub: 'Select a budget range to discover matching showroom furniture.',
      contactTitle: 'Visit Our Showroom in Anakapalle',
      contactSub: 'Get directions, check showroom timings, or send a direct WhatsApp enquiry.',
    },
    product: {
      quickView: 'Quick View',
      enquireWhatsapp: 'Enquire on WhatsApp',
      callNow: 'Call Now',
      addToWishlist: 'Add to Wishlist',
      savedInWishlist: 'Saved in Wishlist',
      compare: 'Compare',
      comparing: 'Added to Compare',
      shareWhatsapp: 'Share on WhatsApp',
      deliveryEnquiry: 'Delivery Enquiry',
      material: 'Material',
      dimensions: 'Dimensions',
      seatingCapacity: 'Seating Capacity',
      availableColors: 'Available Finishes & Colors',
      relatedProducts: 'Related Showroom Pieces',
      demoPriceNotice: 'Sample Demo Price — Contact showroom for final quote & availability',
      viewDetails: 'View Details',
    },
    filters: {
      searchProducts: 'Search by product name or material...',
      allCategories: 'All Categories',
      allMaterials: 'All Materials',
      allColors: 'All Finishes',
      priceRange: 'Price Range',
      sortBy: 'Sort By',
      sortFeatured: 'Featured First',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      clearFilters: 'Clear Filters',
      productsFound: 'products shown',
      noResultsTitle: 'No matching furniture found',
      noResultsBody: 'Try adjusting your search keywords, category, or budget filter.',
    },
    contactForm: {
      fullName: 'Full Name',
      mobileNumber: 'Mobile Number',
      category: 'Interested Furniture Category',
      budget: 'Estimated Budget',
      message: 'Message / Room Details',
      previewEnquiry: 'Review Enquiry & Send on WhatsApp',
      confirmAndSend: 'Open WhatsApp with Enquiry',
      getDirections: 'Get Directions',
      showroomHours: 'Showroom Hours',
      showroomAddress: 'Showroom Address',
    },
    mobileBar: {
      home: 'Home',
      products: 'Products',
      call: 'Call',
      whatsapp: 'WhatsApp',
    },
    footer: {
      quickLinks: 'Quick Links',
      categories: 'Furniture Categories',
      showroomContact: 'Showroom Location',
      rightsReserved: 'All rights reserved.',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      collections: 'కలెక్షన్లు',
      products: 'ఉత్పత్తులు',
      about: 'మా గురించి',
      contact: 'సంప్రదించండి',
      visitShowroom: 'షోరూమ్ చూడండి',
      searchPlaceholder: 'సోఫాలు, బెడ్లు, వార్డ్‌రోబ్‌లు వెతకండి...',
      wishlist: 'విష్‌లిస్ట్',
      compare: 'పోల్చండి',
      admin: 'డెమో అడ్మిన్',
    },
    hero: {
      eyebrow: 'అనకాపల్లి, ఆంధ్రప్రదేశ్',
      headingLine1: 'అందమైన ఫర్నిచర్.',
      headingLine2: 'అందమైన గృహాలు.',
      subtitle:
        'మీ ఇంటి ప్రతి మూలకు సౌకర్యం, సొగసు మరియు ప్రత్యేకతను తీసుకువచ్చే ఫర్నిచర్‌ను కనుగొనండి.',
      exploreCollections: 'కలెక్షన్లు చూడండి',
      enquireWhatsapp: 'వాట్సాప్‌లో అడగండి',
    },
    sections: {
      shopByCategory: 'వర్గం వారీగా కొనండి',
      shopByCategorySub: 'మీ ఇంటి ప్రతి గదికి సరిపోయే ఫర్నిచర్ విభాగాలను పరిశీలించండి.',
      exploreCollection: 'కలెక్షన్ చూడండి',
      featuredProducts: 'ప్రత్యేక ఫర్నిచర్ ఎంపికలు',
      featuredProductsSub:
        'ఇవి నమూనా ధరలతో కూడిన డెమో ఉత్పత్తులు. అసలు ధర మరియు లభ్యత కోసం వాట్సాప్‌లో సంప్రదించండి.',
      viewAllProducts: 'అన్ని ఉత్పత్తులు చూడండి',
      shopByRoom: 'గది వారీగా ఎంచుకోండి',
      shopByRoomSub: 'ఆధునిక భారతీయ గృహాల కోసం రూపొందించిన గదుల ఎంపికలు.',
      whyChooseTitle: 'మురళి ఫర్నిచర్ మాల్ ప్రత్యేకత',
      whyChooseSub: 'వ్యక్తిగత సహాయం మరియు సౌకర్యవంతమైన షోరూమ్ అనుభవం.',
      aboutTitle: 'మురళి ఫర్నిచర్ మాల్ గురించి',
      visitOurShowroom: 'మా షోరూమ్‌ను సందర్శించండి',
      galleryTitle: 'షోరూమ్ గ్యాలరీ',
      gallerySub: 'షోరూమ్ చిత్రాలు మరియు ఫర్నిచర్ విభాగాలను చూడండి.',
      reviewsTitle: 'కస్టమర్ అభిప్రాయాలు',
      reviewsSub: 'సందర్శకుల స్పందనలు మరియు గూగుల్ రివ్యూలు.',
      viewGoogleReviews: 'గూగుల్ రివ్యూలు చూడండి',
      recentlyViewed: 'ఇటీవల చూసిన ఫర్నిచర్',
      budgetFinder: 'బడ్జెట్ ప్రకారం వెతకండి',
      budgetFinderSub: 'మీ బడ్జెట్‌కు తగిన ఫర్నిచర్‌ను సులభంగా కనుగొనండి.',
      contactTitle: 'అనకాపల్లిలోని మా షోరూమ్‌ను సందర్శించండి',
      contactSub: 'దిశలు పొందండి, సమయాలు చూడండి లేదా వాట్సాప్‌లో నేరుగా అడగండి.',
    },
    product: {
      quickView: 'త్వరిత వీక్షణ',
      enquireWhatsapp: 'వాట్సాప్‌లో అడగండి',
      callNow: 'ఇప్పుడు కాల్ చేయండి',
      addToWishlist: 'విష్‌లిస్ట్‌లో చేర్చండి',
      savedInWishlist: 'విష్‌లిస్ట్‌లో ఉంది',
      compare: 'పోల్చండి',
      comparing: 'పోలికలో చేర్చబడింది',
      shareWhatsapp: 'వాట్సాప్‌లో షేర్ చేయండి',
      deliveryEnquiry: 'డెలివరీ వివరాలు అడగండి',
      material: 'మెటీరియల్',
      dimensions: 'కొలతలు',
      seatingCapacity: 'సీటింగ్ సామర్థ్యం',
      availableColors: 'లభించే రంగులు & ఫినిష్',
      relatedProducts: 'సంబంధిత ఉత్పత్తులు',
      demoPriceNotice: 'నమూనా డెమో ధర — అసలు ధర కోసం షోరూమ్‌ను సంప్రదించండి',
      viewDetails: 'వివరాలు చూడండి',
    },
    filters: {
      searchProducts: 'ఉత్పత్తి పేరు లేదా మెటీరియల్‌తో వెతకండి...',
      allCategories: 'అన్ని వర్గాలు',
      allMaterials: 'అన్ని మెటీరియల్స్',
      allColors: 'అన్ని రంగులు',
      priceRange: 'ధర పరిధి',
      sortBy: 'క్రమపద్ధతి',
      sortFeatured: 'ప్రత్యేకమైనవి ముందుగా',
      sortPriceAsc: 'ధర: తక్కువ నుండి ఎక్కువ',
      sortPriceDesc: 'ధర: ఎక్కువ నుండి తక్కువ',
      clearFilters: 'ఫిల్టర్లు తొలగించండి',
      productsFound: 'ఉత్పత్తులు కనిపిస్తున్నాయి',
      noResultsTitle: 'సరిపోయే ఫర్నిచర్ కనుగొనబడలేదు',
      noResultsBody: 'దయచేసి మీ శోధన పదాలు లేదా ఫిల్టర్లను మార్చి చూడండి.',
    },
    contactForm: {
      fullName: 'పూర్తి పేరు',
      mobileNumber: 'మొబైల్ నంబర్',
      category: 'ఆసక్తి ఉన్న ఫర్నిచర్ వర్గం',
      budget: 'అంచనా బడ్జెట్',
      message: 'సందేశం / గది వివరాలు',
      previewEnquiry: 'వివరాలు సరిచూసి వాట్సాప్‌లో పంపండి',
      confirmAndSend: 'వాట్సాప్‌ను తెరవండి',
      getDirections: 'దిశలు పొందండి',
      showroomHours: 'షోరూమ్ సమయాలు',
      showroomAddress: 'షోరూమ్ చిరునామా',
    },
    mobileBar: {
      home: 'హోమ్',
      products: 'ఉత్పత్తులు',
      call: 'కాల్',
      whatsapp: 'వాట్సాప్',
    },
    footer: {
      quickLinks: 'ముఖ్య లింకులు',
      categories: 'ఫర్నిచర్ వర్గాలు',
      showroomContact: 'షోరూమ్ చిరునామా',
      rightsReserved: 'అన్ని హక్కులు ప్రత్యేకించబడినవి.',
    },
  },
};
