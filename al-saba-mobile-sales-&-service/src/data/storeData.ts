export const STORE_INFO = {
  name: 'AL-SABA MOBILE SALES & SERVICE',
  shortName: 'AL-SABA MOBILE',
  locationShort: 'Beside Jamia Masjid Main Gate, Wadi (Jn.)',
  address: 'Beside Jamia Masjid Main Gate, Wadi (Jn.), Karnataka 585225',
  timings: '9:00 AM – 9:00 PM (Open All 7 Days)',
  primaryPhoneRaw: '916362268789',
  primaryPhoneDisplay: '+91 63622 68789',
  primaryPhoneShort: '6362268789',
  secondaryPhoneRaw: '919611130766',
  secondaryPhoneDisplay: '+91 96111 30766',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=AL-SABA+MOBILE+SALES+%26+SERVICE+Jamia+Masjid+Wadi+Karnataka',
  developerCredit: 'Website Designed & Developed by Waseem Patel',
  developerPhoneDisplay: '+91 6363603900',
  developerWhatsAppUrl:
    'https://wa.me/916363603900?text=Hi%20Waseem%2C%20I%20saw%20the%20AL-SABA%20Mobile%20website%20and%20want%20a%20website%20for%20my%20business.',
} as const;

export function getWhatsAppUrl(message: string): string {
  return (
    'https://wa.me/' +
    STORE_INFO.primaryPhoneRaw +
    '?text=' +
    encodeURIComponent(message)
  );
}

export type ServiceCategory =
  | 'All'
  | 'Display & Repair'
  | '2nd-Hand Mobiles'
  | 'Covers & Accessories'
  | 'Remotes & Recharge';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  description: string;
  highlights: string[];
  keywords: string[];
  iconName:
    | 'smartphone'
    | 'wrench'
    | 'repeat'
    | 'headphones'
    | 'tv'
    | 'zap';
  enquiryPreset: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Display & Repair',
  '2nd-Hand Mobiles',
  'Covers & Accessories',
  'Remotes & Recharge',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'display-replacement',
    index: '01',
    title: 'Display Replacement',
    category: 'Display & Repair',
    description:
      'Original & high-grade combo screen replacements for cracked or dead displays across all smartphone models.',
    highlights: ['Original & Diamond Quality', 'Same-Day Fitting', 'Touch & Brightness Tested'],
    keywords: ['display', 'screen', 'combo', 'glass', 'cracked', 'broken', 'lcd', 'amoled', 'touch'],
    iconName: 'smartphone',
    enquiryPreset: 'Display Replacement',
  },
  {
    id: 'hardware-battery-repair',
    index: '02',
    title: 'Hardware & Battery Repair',
    category: 'Display & Repair',
    description:
      'Fast battery changes, charging port fixes, speaker/mic repair, and water-damage recovery.',
    highlights: ['Original-Grade Batteries', 'Charging IC & Jack Fix', 'Water Damage Service'],
    keywords: ['battery', 'hardware', 'charging', 'port', 'speaker', 'mic', 'water', 'motherboard', 'repair'],
    iconName: 'wrench',
    enquiryPreset: 'Battery & Repair',
  },
  {
    id: 'second-hand-mobiles',
    index: '03',
    title: 'Buy & Sell 2nd-Hand Mobiles',
    category: '2nd-Hand Mobiles',
    description:
      'Verified pre-owned smartphones at best market prices, plus instant cash or exchange for your old phone.',
    highlights: ['Multi-Point Quality Check', 'Instant Exchange Value', 'Best Local Pricing'],
    keywords: ['second hand', '2nd hand', 'used', 'pre-owned', 'buy', 'sell', 'exchange', 'old phone', 'iphone'],
    iconName: 'repeat',
    enquiryPreset: 'Buy 2nd-Hand Phone',
  },
  {
    id: 'mobile-accessories',
    index: '04',
    title: 'All Types of Mobile Accessories',
    category: 'Covers & Accessories',
    description:
      'Stylish back covers, tempered glass, fast chargers, data cables, earphones, and neckbands for every mobile model.',
    highlights: ['All-Model Back Covers', '11D & Matte Tempered Glass', 'Fast Chargers & Neckbands'],
    keywords: ['cover', 'case', 'tempered', 'glass', 'charger', 'cable', 'earphone', 'neckband', 'accessories', 'powerbank'],
    iconName: 'headphones',
    enquiryPreset: 'Back Cover & Accessories',
  },
  {
    id: 'all-remotes',
    index: '05',
    title: 'All Types of Remotes',
    category: 'Remotes & Recharge',
    description:
      'Original & compatible remotes for Smart TVs, Set-Top Boxes, ACs, and home appliances.',
    highlights: ['Smart & LED TV Remotes', 'Tata Play / Airtel / Dish DTH', 'Split & Window AC Remotes'],
    keywords: ['remote', 'tv', 'smart tv', 'set-top', 'dth', 'ac', 'appliance', 'control'],
    iconName: 'tv',
    enquiryPreset: 'Remote',
  },
  {
    id: 'all-recharges',
    index: '06',
    title: 'All Types of Recharge',
    category: 'Remotes & Recharge',
    description:
      'Instant prepaid mobile, DTH, and data pack recharges for all operators.',
    highlights: ['Jio, Airtel, Vi & BSNL', 'All DTH Connections', 'Instant Confirmation'],
    keywords: ['recharge', 'prepaid', 'dth', 'data', 'pack', 'jio', 'airtel', 'vi', 'bsnl', 'sim'],
    iconName: 'zap',
    enquiryPreset: 'Back Cover & Accessories',
  },
];

export interface SecondHandPhone {
  id: string;
  model: string;
  brand: string;
  storage: string;
  condition: string;
  specs: string[];
  deviceVariant: 'iphone13' | 'galaxya54' | 'nordce3' | 'vivov27pro';
  finishLabel: string;
}

export const SECOND_HAND_PHONES: SecondHandPhone[] = [
  {
    id: 'iphone-13',
    model: 'iPhone 13 • 128GB',
    brand: 'Apple',
    storage: '128GB Storage',
    condition: 'Superb Condition · Face ID OK',
    specs: ['6.1" Super Retina XDR', 'A15 Bionic Chip', 'Dual 12MP Camera', 'Verified Battery Health'],
    deviceVariant: 'iphone13',
    finishLabel: 'Midnight Black',
  },
  {
    id: 'samsung-a54',
    model: 'Samsung Galaxy A54 5G',
    brand: 'Samsung',
    storage: '8GB / 128GB',
    condition: 'Mint Condition · 5G Ready',
    specs: ['6.4" 120Hz Super AMOLED', '50MP OIS Triple Cam', '5000mAh Battery', 'IP67 Build'],
    deviceVariant: 'galaxya54',
    finishLabel: 'Awesome Graphite',
  },
  {
    id: 'oneplus-nord-ce3',
    model: 'OnePlus Nord CE 3',
    brand: 'OnePlus',
    storage: '8GB / 128GB',
    condition: 'Clean Body · Fast Charge OK',
    specs: ['6.7" 120Hz Fluid AMOLED', 'Snapdragon 782G 5G', '80W SuperVOOC Support', '50MP Sony IMX890'],
    deviceVariant: 'nordce3',
    finishLabel: 'Aqua Surge',
  },
  {
    id: 'vivo-v27-pro',
    model: 'Vivo V27 Pro',
    brand: 'Vivo',
    storage: '8GB / 256GB',
    condition: 'Curved Display · Spotless',
    specs: ['6.78" 3D Curved AMOLED', 'Dimensity 8200 5G', '50MP Aura Light OIS', '66W FlashCharge'],
    deviceVariant: 'vivov27pro',
    finishLabel: 'Noble Black',
  },
];

export interface BrandItem {
  name: string;
  shortMark: string;
  specialty: string;
}

export const SUPPORTED_BRANDS: BrandItem[] = [
  { name: 'Apple', shortMark: 'iPhone', specialty: 'Display, Battery & 2nd-Hand' },
  { name: 'Samsung', shortMark: 'Galaxy', specialty: 'AMOLED, S & A Series' },
  { name: 'Mi (Xiaomi)', shortMark: 'Redmi / Mi', specialty: 'Combo Screens & Charging' },
  { name: 'OnePlus', shortMark: '1+', specialty: 'Warp Charge & Fluid Display' },
  { name: 'Google Pixel', shortMark: 'Pixel', specialty: 'OLED Screens & Batteries' },
  { name: 'Oppo', shortMark: 'OPPO', specialty: 'Display, Covers & Audio' },
  { name: 'Huawei', shortMark: 'HUAWEI', specialty: 'Hardware & Spares' },
  { name: 'Vivo', shortMark: 'vivo', specialty: 'V & Y Series Specialist' },
  { name: 'Nokia', shortMark: 'NOKIA', specialty: 'Keypad & Android Repair' },
  { name: 'Asus', shortMark: 'ASUS', specialty: 'ROG & Zenfone Service' },
  { name: 'Sony', shortMark: 'SONY', specialty: 'Xperia Parts & Audio' },
  { name: 'Honor', shortMark: 'HONOR', specialty: 'Display & Battery Care' },
];

export const ENQUIRY_SERVICE_OPTIONS = [
  'Display Replacement',
  'Battery & Repair',
  'Buy 2nd-Hand Phone',
  'Sell Old Phone',
  'Back Cover & Accessories',
  'Remote',
] as const;

export const HERO_SHOP_PHOTO = {
  src: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_2.48.32_PM_2bc66d51.jpeg',
  alt: 'Wide interior view of AL-SABA MOBILE SALES & SERVICE front counter and accessory walls in Wadi Junction',
  caption: 'AL-SABA MOBILE SALES & SERVICE · Wadi (Jn.)',
} as const;

export interface GalleryFrame {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: 'center-20' | 'top';
  featured?: boolean;
}

export const SHOP_GALLERY: GalleryFrame[] = [
  {
    id: 'repair-workbench',
    index: '01',
    title: 'Live Repair Workbench',
    subtitle: 'Hands-on display replacement & precision hardware repair',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_2.48.31_PM_cc2af05f.jpeg',
    imageAlt: 'Technician performing live mobile repair at the AL-SABA workbench',
    objectPosition: 'top',
  },
  {
    id: 'gadget-shelves',
    index: '02',
    title: 'Chargers & Gadget Shelves',
    subtitle: 'Fast adapters, original cables, earphones & keypad mobiles',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_2.48.32__b2effe6a.jpeg',
    imageAlt: 'Stocked glass shelves with fast chargers, cables, and mobile accessories',
    objectPosition: 'center-20',
  },
  {
    id: 'cover-wall',
    index: '03',
    title: 'All-Model Back Cover Wall',
    subtitle: 'Stylish silicone, protective & designer covers for every model',
    imageSrc: '/assets/aistudio/ok_a81922ad.jpeg',
    imageAlt: 'Full display wall of smartphone back covers and protective cases',
    objectPosition: 'center-20',
  },
];

export const REVIEW_SERVICE_OPTIONS = [
  'Display Replacement',
  'Hardware & Battery Repair',
  'Buy/Sell 2nd-Hand Mobile',
  'Back Covers & Accessories',
  'Remotes & Recharge',
  'General Visit',
] as const;

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  comment: string;
  dateLabel: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Mohammed Irfan',
    location: 'Station Area, Wadi (Jn.)',
    service: 'Fast Display Replacement',
    rating: 5,
    comment:
      'My Redmi Note 12 screen shattered in the morning and AL-SABA replaced the full display combo within two hours. Crisp brightness, smooth touch, and a very honest rate without needing to travel to Kalaburagi.',
    dateLabel: 'Verified Store Customer',
  },
  {
    id: 'rev-2',
    name: 'Farhan Shaikh',
    location: 'Jamia Masjid Road, Wadi (Jn.)',
    service: 'Genuine Mobile Accessories',
    rating: 5,
    comment:
      'Picked up a genuine fast charger, braided Type-C cable, matte back cover, and 11D tempered glass for my Vivo phone in one stop. Great stock of original accessories and polite counter service.',
    dateLabel: 'Verified Store Customer',
  },
  {
    id: 'rev-3',
    name: 'Santosh Kulkarni',
    location: 'ACC Colony, Wadi (Jn.)',
    service: 'Fair 2nd-Hand Phone Prices',
    rating: 5,
    comment:
      'Exchanged my old phone and bought a quality-tested Samsung Galaxy A54 5G here. They checked battery health, camera, and speaker right in front of me and offered a very fair price.',
    dateLabel: 'Verified Store Customer',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: '2nd-Hand Mobiles', href: '#second-hand' },
  { label: 'Brands', href: '#brands' },
  { label: 'Enquiry', href: '#enquiry' },
  { label: 'Location', href: '#location' },
] as const;
