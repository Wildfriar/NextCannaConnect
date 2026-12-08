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
  secondaryCategory?: string;
  location?: VendorLocation;
  shortDescription?: string;
  fullDescription?: string;
  serviceTags?: string[];
  serviceArea?: string;
  statesServed?: string[];
  foundedYear?: number | string;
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
  licenseNumber?: string;
  licenseType?: string;
  licenseStatus?: string;
  similarSlugs?: string[];
};

export const VENDORS: Vendor[] = vendorsData as Vendor[];

export function vendorBySlug(slug: string): Vendor | undefined {
  return VENDORS.find((v) => v.slug === slug);
}

const TIER_RANK: Record<string, number> = { elite: 0, select: 1, free: 2 };

export function vendorsByCategory(categorySlug: string): Vendor[] {
  return VENDORS.filter((v) => v.category === categorySlug).sort((a, b) => {
    const ta = TIER_RANK[a.tier] ?? 9;
    const tb = TIER_RANK[b.tier] ?? 9;
    if (ta !== tb) return ta - tb;
    return a.name.localeCompare(b.name);
  });
}

export function vendorByName(name: string): Vendor | undefined {
  return VENDORS.find((v) => v.name.toLowerCase() === name.toLowerCase());
}

// Every listing on the live site has its own page, regardless of tier.
export function hasProfilePage(_v: Vendor): boolean {
  return true;
}

export const PROFILEABLE_VENDORS: Vendor[] = VENDORS;
