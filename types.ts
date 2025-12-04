
export enum Page {
  HOME = 'HOME',
  ABOUT_US = 'ABOUT_US',
  ALL_SERVICES = 'ALL_SERVICES',
  PRIVACY_POLICY = 'PRIVACY_POLICY',
  WASHING_MACHINES = 'WASHING_MACHINES',
  REFRIGERATORS = 'REFRIGERATORS',
  DEEP_FREEZERS = 'DEEP_FREEZERS',
  AIR_CONDITIONERS = 'AIR_CONDITIONERS',
  STOVES = 'STOVES',
  DISHWASHERS = 'DISHWASHERS',
  HEATERS = 'HEATERS',
  MICROWAVES = 'MICROWAVES',
  SCREENS = 'SCREENS',
  DRYERS = 'DRYERS',
  CONTACT = 'CONTACT',
  // New Brand Pages
  BRAND_TOSHIBA = 'BRAND_TOSHIBA',
  BRAND_KIRIAZI = 'BRAND_KIRIAZI',
  ALL_BRANDS = 'ALL_BRANDS',
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  commonFaults: string[];
  icon: string;
  page: Page;
  image: string;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  page: Page;
  color: string;
}

export interface BrandPageContent {
  title: string;
  description: string;
  heroImage: string;
  aboutText: string;
  devices: string[];
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface InboxMessage {
  id: string;
  subject: string;
  body: string;
  date: string;
  isRead: boolean;
  sender: string;
}

export interface MaintenanceRequest {
  id: string;
  customerName: string;
  device: string;
  issue: string;
  date: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  address: string;
  phone: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: 'user' | 'admin';
}