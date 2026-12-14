import { CategoryName, IllustrationVariant, RoomName } from '../types/furniture';

export interface CategoryMeta {
  name: CategoryName;
  tagline: string;
  imageUrl?: string;
  illustrationVariant: IllustrationVariant;
}

export interface RoomMeta {
  name: RoomName;
  subtitle: string;
  description: string;
  imageUrl: string;
  featuredCategories: CategoryName[];
}

export const CATEGORIES_META: CategoryMeta[] = [
  {
    name: 'Sofa Sets',
    tagline: 'L-shaped, carved wood & family seating',
    imageUrl: '/src/assets/images/product_wooden_sofa_1797255282586.jpg',
    illustrationVariant: 'carved-sofa',
  },
  {
    name: 'Beds & Mattresses',
    tagline: 'King & queen storage beds, orthopedic sleep',
    imageUrl: '/src/assets/images/hero_bedroom_suite_1797255284398.jpg',
    illustrationVariant: 'king-storage-bed',
  },
  {
    name: 'Dining Tables',
    tagline: '4 & 6-seater teak and travertine dining sets',
    imageUrl: '/src/assets/images/hero_dining_room_1797255284196.jpg',
    illustrationVariant: 'dining-6-marble',
  },
  {
    name: 'Wardrobes',
    tagline: 'Sliding glass, mirrored & 3-door almirahs',
    imageUrl: '/src/assets/images/product_sliding_wardrobe_1797255284071.jpg',
    illustrationVariant: 'sliding-wardrobe',
  },
  {
    name: 'Office Furniture',
    tagline: 'Executive desks & ergonomic task seating',
    imageUrl: '/src/assets/images/product_office_recliner_1797255284743.jpg',
    illustrationVariant: 'executive-desk',
  },
  {
    name: 'Chairs & Recliners',
    tagline: 'Plush recliners, cane & accent armchairs',
    illustrationVariant: 'recliner',
  },
  {
    name: 'TV Units',
    tagline: 'Fluted media consoles & full-wall units',
    illustrationVariant: 'tv-unit-fluted',
  },
  {
    name: 'Dressing Tables',
    tagline: 'Arch mirrors, vanity drawers & stools',
    illustrationVariant: 'dressing-arch',
  },
  {
    name: 'Coffee Tables',
    tagline: 'Stone, glass & nesting center tables',
    illustrationVariant: 'coffee-round',
  },
  {
    name: 'Storage Furniture',
    tagline: 'Sideboards, shoe cabinets & bookshelves',
    illustrationVariant: 'sideboard',
  },
];

export const ROOMS_META: RoomMeta[] = [
  {
    name: 'Living Room',
    subtitle: 'Gathering & Lounge',
    description: 'Centerpiece sofa sets, designer coffee tables, TV consoles, and welcoming entryway storage.',
    imageUrl: '/src/assets/images/hero_living_room_1797255284199.jpg',
    featuredCategories: ['Sofa Sets', 'Coffee Tables', 'TV Units', 'Chairs & Recliners'],
  },
  {
    name: 'Bedroom',
    subtitle: 'Rest & Sanctuary',
    description: 'Hydraulic storage beds, tailored wardrobes, orthopedic mattresses, and dressing vanities.',
    imageUrl: '/src/assets/images/hero_bedroom_suite_1797255284398.jpg',
    featuredCategories: ['Beds & Mattresses', 'Wardrobes', 'Dressing Tables'],
  },
  {
    name: 'Dining Room',
    subtitle: 'Shared Meals',
    description: 'Solid wood and travertine dining tables paired with crockery sideboards for family meals.',
    imageUrl: '/src/assets/images/hero_dining_room_1797255284196.jpg',
    featuredCategories: ['Dining Tables', 'Storage Furniture'],
  },
  {
    name: 'Home Office',
    subtitle: 'Focus & Study',
    description: 'Executive walnut desks, supportive ergonomic chairs, and vertical bookshelves.',
    imageUrl: '/src/assets/images/product_office_recliner_1797255284743.jpg',
    featuredCategories: ['Office Furniture', 'Storage Furniture'],
  },
];

export const HERO_SLIDES = [
  {
    id: 'living',
    room: 'Living Room' as RoomName,
    caption: 'Handcrafted Living Room Suites',
    imageUrl: '/src/assets/images/hero_living_room_1797255284199.jpg',
  },
  {
    id: 'bedroom',
    room: 'Bedroom' as RoomName,
    caption: 'Serene Master Bedroom Collections',
    imageUrl: '/src/assets/images/hero_bedroom_suite_1797255284398.jpg',
  },
  {
    id: 'dining',
    room: 'Dining Room' as RoomName,
    caption: 'Solid Wood & Stone Dining Rooms',
    imageUrl: '/src/assets/images/hero_dining_room_1797255284196.jpg',
  },
];
