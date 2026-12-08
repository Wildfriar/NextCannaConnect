import type { Metadata } from 'next';
import Link from 'next/link';
import CategoryTile from '@/components/CategoryTile';
import { CATEGORIES } from '@/lib/data';
import { VENDORS, vendorsByCategory } from '@/lib/vendors';
import ListingCard from '@/components/ListingCard';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'B2B Marketplace Directory | NextCanna Connect',
  description:
    'Browse cannabis cultivators, extractors, logistics partners and service providers by category and state.',
  path: '/directory',
  keywords: [
    'cannabis marketplace',
    'cannabis directory',
    'cannabis manufacturers',
    'cannabis consultants',
    'cannabis suppliers',
  ],
});

export default function CategoriesPage() {
  const totalListings = VENDORS.length;
  // Featured strip: a handful of Verified Pro operators with a real logo/photo.
  const featured = VENDORS
    .filter((v) => v.tier === 'elite' && (v.logoUrl || v.bannerImageUrl))
    .slice(0, 6);
  return (
    <div className="page wide">
      <p className="kick">B2B Marketplace</p>
      <h1>Browse cannabis cultivators, extractors, logistics partners and service providers</h1>
      <p className="lede">
        {totalListings.toLocaleString()} licensed cannabis businesses across {CATEGORIES.length} industry categories.
        Browse by category and state, or jump straight to a vertical.
      </p>

      <h2 style={{ margin: '28px 0 10px' }}>Browse by category</h2>
      <div className="cgrid" style={{ margin: '12px 0 48px' }}>
        {CATEGORIES.map((c) => {
          const count = vendorsByCategory(c.slug).length;
          return (
            <div key={c.slug} id={c.slug}>
              <CategoryTile category={{ ...c, blurb: count > 0 ? `${count.toLocaleString()} listings — ${c.blurb}` : c.blurb }} />
            </div>
          );
        })}
      </div>

      {featured.length > 0 && (
        <>
          <h2 style={{ margin: '12px 0 10px' }}>Featured Verified Pro operators</h2>
          <p className="lede" style={{ marginBottom: 16 }}>
            Operators who have passed the full NextCanna Connect vetting process.
          </p>
          <div className="cards-grid" style={{ margin: '12px 0 40px' }}>
            {featured.map((v) => (
              <ListingCard key={v.slug} vendor={v} />
            ))}
          </div>
        </>
      )}

      <div className="cta-band">
        <h2>Don't see your category?</h2>
        <p>
          We're always adding new verticals as the industry evolves. Tell us what you serve and we'll help you get
          listed under the right classification.
        </p>
        <div className="row-cta">
          <Link href="/signup" className="btn-tl">
            List Your Business
          </Link>
          <Link href="/contact" className="btn-ot" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
