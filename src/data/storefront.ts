export type BrandFilter = 'all' | 'sweets' | 'hair' | 'flowers' | 'gloss';

export interface SocialLink {
  label: 'Instagram' | 'TikTok' | 'Snapchat' | 'Facebook';
  handle: string;
  href: string;
}

export interface CandyBase {
  id: string;
  label: string;
}

export interface SweetSize {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
}

export interface PlatterOption {
  id: string;
  name: string;
  price: number;
  desc: string;
  popular?: boolean;
}

export interface HairService {
  id: string;
  name: string;
  price: number;
  duration: string;
  note?: string;
}

export interface BouquetSize {
  id: string;
  label: string;
  price: number;
}

export interface BouquetAddon {
  id: string;
  label: string;
}

export interface GlossProduct {
  id: string;
  name: string;
  price: number;
  desc: string;
  shade: string;
}

export const IMAGES = {
  portrait: '/assets/aistudio/Nevaeh_d27b8382.webp',
  portraitWide: '/assets/aistudio/Nevaeh-portrait_fa911496.webp',
  storyPortrait: '/assets/aistudio/Nevaeh-portrait2.webp',
  sweets: '/src/assets/images/damgudsweets_chamoy_candy_1798145719732.webp',
  hair: '/src/assets/images/hair_silk_press_studio_1798145720423.webp',
  flowers: '/src/assets/images/sicilys_eternal_bouquet_1798145722550.webp',
  flowersDome: '/src/assets/images/eternal_rose_dome_box_1798145721482.webp',
  gloss: '/src/assets/images/luxury_lip_gloss_duo_1798145722916.webp',
} as const;

export const SOCIALS: SocialLink[] = [
  {
    label: 'Instagram',
    handle: '@nevaeharaujo',
    href: 'https://www.instagram.com/nevaeharaujo',
  },
  {
    label: 'TikTok',
    handle: '@damgudsweets',
    href: 'https://www.tiktok.com/@damgudsweets',
  },
  {
    label: 'Snapchat',
    handle: 'nevaeharaujo',
    href: 'https://www.snapchat.com/add/nevaeharaujo',
  },
  {
    label: 'Facebook',
    handle: 'Nevaeh Araujo',
    href: 'https://www.facebook.com/profile.php?id=100090174536306&mibextid=LQQJ4d',
  },
];

export const CANDY_BASES: CandyBase[] = [
  { id: 'gushers', label: 'Gushers' },
  { id: 'skittles', label: 'Skittles' },
  { id: 'peach-rings', label: 'Peach Rings' },
  { id: 'sour-patch', label: 'Sour Patch' },
  { id: 'watermelon', label: 'Watermelon' },
  { id: 'apple-rings', label: 'Apple Rings' },
];

export const RIMDIP_FLAVORS: string[] = [
  'Original',
  'Tamarindo',
  'Mango',
  'Strawberry',
  'Pineapple',
];

export const TEXTURES: string[] = ['Juicy', 'Dry', 'Extra Chamoy'];
export const TASTES: string[] = ['Sweet', 'Sour', 'Spicy'];

export const SWEET_SIZES: SweetSize[] = [
  { id: '8oz', label: '8oz Cup', shortLabel: '8oz Cup ($12)', price: 12 },
  { id: '16oz', label: '16oz Tub', shortLabel: '16oz Tub ($20)', price: 20 },
  { id: '32oz', label: '32oz Party Jar', shortLabel: '32oz Party Jar ($34)', price: 34 },
];

export const PLATTERS: PlatterOption[] = [
  {
    id: 'medium',
    name: 'Medium Candy Platter',
    price: 45,
    desc: 'Feeds 8 to 12 guests, 4 candy varieties + house chamoy',
  },
  {
    id: 'large',
    name: 'Large Candy Platter',
    price: 60,
    desc: 'Feeds 15 to 20 guests, 6 candy varieties + rimdip cups',
    popular: true,
  },
  {
    id: 'sample-pack',
    name: '24 Sample Party Pack',
    price: 80,
    desc: '24 individual tasting cups, ideal for events & parties',
  },
];

export const HAIR_SERVICES: HairService[] = [
  {
    id: 'silk-press',
    name: 'Silk Press & Hydration Treatment',
    price: 85,
    duration: '90 mins',
  },
  {
    id: 'dimensional-colour',
    name: 'Dimensional Colour & Gloss',
    price: 165,
    duration: '2.5 hrs',
  },
  {
    id: 'event-bridal',
    name: 'Event & Bridal Styling',
    price: 110,
    duration: '75 mins',
  },
  {
    id: 'consultation',
    name: 'Custom Consultation',
    price: 25,
    duration: '30 mins',
    note: 'Credited toward service',
  },
];

export const TIME_SLOTS: string[] = ['10:00 AM', '1:00 PM', '4:00 PM'];

export const BOUQUET_SIZES: BouquetSize[] = [
  { id: '12', label: '12 Roses', price: 55 },
  { id: '24', label: '24 Roses', price: 95 },
  { id: '50', label: '50 Luxe Dome', price: 175 },
];

export const BOUQUET_ADDONS: BouquetAddon[] = [
  { id: 'glitter', label: 'Glitter Finish' },
  { id: 'sash', label: 'Custom Name Sash' },
  { id: 'butterflies', label: 'Butterfly Accents' },
];

export const GLOSSES: GlossProduct[] = [
  {
    id: 'champagne-shimmer',
    name: 'Champagne Shimmer Gloss',
    price: 14,
    desc: 'High-shine translucent finish with warm champagne pearl',
    shade: '#E4CDBB',
  },
  {
    id: 'rose-nectar',
    name: 'Rose Nectar Peptide Gloss',
    price: 16,
    desc: 'Plumping peptide cushion with a soft blush rose tint',
    shade: '#D99B8C',
  },
];

export const COLLAB_TYPES: string[] = [
  'IG Reel Promo',
  'Event Appearance',
  'Bundle Partnership',
];

export const BUDGET_RANGES: string[] = [
  'Under $250',
  '$250 to $500',
  '$500 to $1,000',
  '$1,000+',
];
