// Vendor profiles mirror the live production site's /directory and /vendor
// payloads at nextcannaconnect.com; the data is the operator's own content.
import vendorsData from './vendors.json';

export type VendorLocation = {
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
};

export type Vendor = {
  claimed?: boolean;
  id: string;
  slug: string;
  name: string;
  tier: 'free' | 'select' | 'elite';
  category: string;
  location?: VendorLocation;
  shortDescription?: string;
  fullDescription?: string;
  serviceTags?: string[];
  logoPlaceholder?: string;
  logoColor?: string;
  logoUrl?: string;
  bannerImageUrl?: string;
  website?: string;
  phone?: string;
  email?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  statesServed?: string[];
};

export const VENDORS: Vendor[] = vendorsData as Vendor[];

export function vendorBySlug(slug: string): Vendor | undefined {
  return VENDORS.find((v) => v.slug === slug);
}

export function vendorsByCategory(categorySlug: string): Vendor[] {
  return VENDORS.filter((v) => v.category === categorySlug);
}

export function vendorByName(name: string): Vendor | undefined {
  return VENDORS.find((v) => v.name.toLowerCase() === name.toLowerCase());
}
