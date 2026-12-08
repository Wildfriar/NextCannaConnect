import Link from 'next/link';
import type { Metadata } from 'next';
import { IconCheck } from '@/components/Icons';
import { PLANS, FEATURE_MATRIX, PRICING_FAQS } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing | NextCanna Connect',
  description:
    'Choose the right plan for your cannabis business. Free listing, Select verification, or Verified Pro premium placement.',
  path: '/pricing',
});

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PRICING_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function PricingPage() {
  return (
    <div className="page wide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <p className="kick">Pricing</p>
      <h1>Grow Your Cannabis Business</h1>
      <p className="lede">Choose the plan that matches your goals. Upgrade anytime.</p>

      <div
        style={{
          background: 'var(--gold-soft)',
          border: '1px solid #f3d27a',
          borderRadius: 14,
          padding: '18px 22px',
          margin: '16px 0 32px',
          fontSize: 14,
          color: '#5b4a12',
        }}
      >
        <b style={{ display: 'block', marginBottom: 6, fontFamily: 'var(--sora)' }}>Launch Pricing</b>
        These introductory rates are available to new members during our launch period, and your monthly rate is locked
        for the first 12 months of your subscription. During launch, payment is arranged directly with our team — we'll
        contact you after you sign up. Online checkout is coming soon.
      </div>

      <div className="plans">
        {PLANS.map((p) => (
          <div key={p.slug} className={`plan${p.highlighted ? ' highlighted' : ''}`}>
            {p.badge && <div className="pbadge">{p.badge}</div>}
            <h3>
              {p.slug === 'select' && <IconCheck width={22} height={22} />}
              {p.displayName}
            </h3>
            <p className="pt2">{p.blurb}</p>
            <div className="pp">
              <b>{p.price}</b>
              <span>{p.priceSub}</span>
            </div>
            <div className="ps">{p.slug === 'free' ? 'No card needed' : 'Launch rate locked for 12 months'}</div>
            <Link
              href={`/signup?tier=${p.slug === 'verified-pro' ? 'elite' : p.slug}`}
              className={`btn-${p.slug === 'free' ? 'ot' : 'tl'} btn-plan`}
            >
              {p.cta}
            </Link>
            <ul>
              {p.features.map((f) => (
                <li key={f} className="feat">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>Full Feature Comparison</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="cmp">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Free</th>
              <th>Select</th>
              <th>Verified Pro</th>
            </tr>
          </thead>
          <tbody>
            {FEATURE_MATRIX.map((row) => (
              <tr key={row.label}>
                <td>{row.label}</td>
                <td className={row.free ? 'y' : 'n'}>
                  {row.free === true ? '✓' : row.free === false ? '—' : row.free}
                </td>
                <td className={row.select ? 'y' : 'n'}>
                  {row.select === true ? '✓' : row.select === false ? '—' : row.select}
                </td>
                <td className={row.pro ? 'y' : 'n'}>
                  {row.pro === true ? '✓' : row.pro === false ? '—' : row.pro}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>On the roadmap</h2>
      <p>
        Photo galleries (Select: up to 3 photos, Verified Pro: unlimited) and Google Reviews on your profile. These
        aren't part of the plans yet — we'll announce them when they ship.
      </p>

      <h2>Frequently Asked Questions</h2>
      <div className="faqs">
        {PRICING_FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>

      <div className="cta-band">
        <h2>Ready to Grow Your Cannabis Business?</h2>
        <p>Join hundreds of verified cannabis operators already on NextCanna Connect.</p>
        <div className="row-cta">
          <Link href="/signup?tier=free" className="btn-ot" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
            Get Listed Free
          </Link>
          <Link href="/signup?tier=elite" className="btn-tl">
            Get Verified Pro
          </Link>
        </div>
      </div>
    </div>
  );
}
