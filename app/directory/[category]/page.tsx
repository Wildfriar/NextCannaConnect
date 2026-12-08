import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ListingCard from '@/components/ListingCard';
import { CATEGORIES } from '@/lib/data';
import { vendorsByCategory } from '@/lib/vendors';
import { buildMetadata } from '@/lib/seo';

type Params = Promise<{ category: string }>;

const PAGE_SIZE = 240;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return buildMetadata({
    title: 'Directory | NextCanna Connect',
    description: 'Browse the NextCanna Connect B2B cannabis marketplace by category.',
    path: `/directory/${category}`,
  });
  return buildMetadata({
    title: `${cat.name} | NextCanna Connect`,
    description: cat.blurb,
    path: `/directory/${category}`,
  });
}

export default async function DirectoryCategoryPage({ params }: { params: Params }) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();
  const allVendors = vendorsByCategory(category);
  const vendors = allVendors.slice(0, PAGE_SIZE);
  const remaining = Math.max(0, allVendors.length - vendors.length);

  return (
    <div className="page wide">
      <p className="kick">
        <Link href="/directory" style={{ color: 'var(--teal)' }}>Directory</Link> / {cat.name}
      </p>
      <h1>{cat.name}</h1>
      <p className="lede">{cat.blurb}</p>
      <p className="meta" style={{ marginBottom: 20 }}>
        {allVendors.length} {allVendors.length === 1 ? 'listing' : 'listings'} in this category
      </p>

      {vendors.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--gray-7)' }}>
          <p>No listings in this category yet.</p>
          <Link href="/list-your-business" className="btn-tl" style={{ marginTop: 20 }}>
            List your business
          </Link>
        </div>
      ) : (
        <>
          <div className="cards-grid" style={{ margin: '12px 0 20px' }}>
            {vendors.map((v) => (
              <ListingCard key={v.slug} vendor={v} categoryName={cat.name} />
            ))}
          </div>
          {remaining > 0 && (
            <p style={{ textAlign: 'center', color: 'var(--gray-7)', margin: '0 0 32px' }}>
              Showing {vendors.length} of {allVendors.length}. More listings coming to this view soon —{' '}
              <Link href="/contact" style={{ color: 'var(--teal)', fontWeight: 600 }}>
                contact us
              </Link>{' '}
              to find a specific operator.
            </p>
          )}
        </>
      )}

      <div className="cta-band">
        <h2>Don&apos;t see your business here?</h2>
        <p>Claim or create a listing in minutes — the directory is updated continuously.</p>
        <div className="row-cta">
          <Link href="/list-your-business" className="btn-tl">List Your Business</Link>
          <Link href="/directory" className="btn-ot" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
            Back to directory
          </Link>
        </div>
      </div>
    </div>
  );
}
