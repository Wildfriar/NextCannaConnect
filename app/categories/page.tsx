import type { Metadata } from 'next';
import Link from 'next/link';
import CategoryTile from '@/components/CategoryTile';
import { CATEGORIES } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Directory & Categories | NextCanna Connect',
  description:
    'Browse the full NextCanna Connect marketplace through our specialized product and operational classifications. Expertly curated for rapid sourcing.',
  path: '/categories',
});

export default function CategoriesPage() {
  return (
    <div className="page wide">
      <p className="kick">Our Marketplace</p>
      <h1>Directory & Categories</h1>
      <p className="lede">
        Browse the marketplace through our specialized product and operational classifications. Expertly curated for
        rapid sourcing.
      </p>

      <div className="cgrid" style={{ margin: '12px 0 40px' }}>
        {CATEGORIES.map((c) => (
          <div key={c.slug} id={c.slug}>
            <CategoryTile category={c} />
          </div>
        ))}
      </div>

      <div className="cta-band">
        <h2>Don't see your category?</h2>
        <p>
          We're always adding new verticals as the industry evolves. Tell us what you serve and we'll help you get
          listed under the right classification.
        </p>
        <div className="row-cta">
          <Link href="/list-your-business" className="btn-tl">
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
