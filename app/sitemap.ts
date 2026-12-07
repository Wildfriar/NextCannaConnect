import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { ARTICLE_BODIES, CATEGORIES, FEATURED_LISTINGS, RFPS } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/categories`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/rfp-board`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${SITE_URL}/list-your-business`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];
  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${SITE_URL}/categories#${c.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.8,
  }));
  const listingEntries: MetadataRoute.Sitemap = FEATURED_LISTINGS.map((l) => ({
    url: `${SITE_URL}/directory/${l.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));
  const articleEntries: MetadataRoute.Sitemap = Object.keys(ARTICLE_BODIES).map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));
  const rfpEntries: MetadataRoute.Sitemap = RFPS.map((r) => ({
    url: `${SITE_URL}/rfp-board#${r.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.5,
  }));
  return [...base, ...categoryEntries, ...listingEntries, ...articleEntries, ...rfpEntries];
}
