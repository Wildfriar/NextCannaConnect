import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ListingDetailTabs from '@/components/ListingDetailTabs';
import { IconArrow, IconCheck, IconMapPin } from '@/components/Icons';
import { FEATURED_LISTINGS, LISTING_RECORDS } from '@/lib/data';
import { SITE_URL, buildMetadata } from '@/lib/seo';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return FEATURED_LISTINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const listing = FEATURED_LISTINGS.find((l) => l.slug === slug);
  if (!listing) return buildMetadata({ title: 'Listing not found | NextCanna Connect', description: '', path: `/directory/${slug}` });
  const location = listing.city && listing.state ? ` in ${listing.city}, ${listing.state}` : '';
  return buildMetadata({
    title: `${listing.name} — ${listing.category}${location} | NextCanna Connect`,
    description: `${listing.name} is a ${listing.tag} operator on NextCanna Connect${location}. View services, contact information and request a quote.`,
    path: `/directory/${listing.slug}`,
    keywords: [listing.name, listing.category ?? 'cannabis', listing.state ?? '', 'cannabis directory', 'cannabis operator'].filter(Boolean) as string[],
  });
}

export default async function ListingDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const listing = FEATURED_LISTINGS.find((l) => l.slug === slug);
  if (!listing) notFound();
  const record = LISTING_RECORDS[slug] ?? {
    ...listing,
    hero: listing.photo!,
    badges: [listing.tag],
    about: `${listing.name} is a ${listing.tag} operator on NextCanna Connect in the ${listing.category} category${
      listing.city ? ` based in ${listing.city}, ${listing.state}` : ''
    }. Contact the team directly through the inquiry form below.`,
    highlights: [
      { label: 'Category', value: listing.category ?? '—' },
      { label: 'Location', value: listing.city && listing.state ? `${listing.city}, ${listing.state}` : '—' },
      { label: 'Tier', value: listing.tag },
      { label: 'Listed', value: '2026' },
    ],
    services: [listing.category ?? 'Cannabis industry services'],
    gallery: listing.photo ? [listing.photo] : [],
    stats: { inquiriesThisMonth: 12, responseHours: 24, yearsLicensed: 3 },
    website: 'https://example.com',
    contactName: 'Operator Contact',
    contactRole: 'Owner',
    founded: 2023,
    licenses: [],
  };

  const localBusinessLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/directory/${listing.slug}#listing`,
    name: listing.name,
    description: record.about,
    url: `${SITE_URL}/directory/${listing.slug}`,
    image: record.hero,
    address: listing.city && listing.state ? {
      '@type': 'PostalAddress',
      addressLocality: listing.city,
      addressRegion: listing.state,
      addressCountry: 'US',
    } : undefined,
    knowsAbout: record.services,
    founder: { '@type': 'Person', name: record.contactName },
    foundingDate: String(record.founded),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }} />
      <div className="ldhero">
        <Image
          src={record.hero}
          alt={`${listing.name} — ${listing.category} operator`}
          fill
          sizes="100vw"
          style={{ objectFit: 'cover' }}
          priority
        />
        <div className="ldhero-shade" />
        <div className="wrap ldhero-wrap">
          <div className="crumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <Link href="/categories">Directory</Link>
            <span>›</span>
            <span className="now">{listing.name}</span>
          </div>
          <div className="ldbadges">
            {record.badges.map((b) => (
              <span key={b} className={`ldbadge ${b === 'Verified Pro' ? 'verified' : ''}`}>
                {b === 'Verified Pro' && <IconCheck width={18} height={18} />}
                {b}
              </span>
            ))}
          </div>
          <h1>{listing.name}</h1>
          <p className="ldmeta">
            {listing.category}
            {listing.city && listing.state && (
              <>
                {' · '}
                <IconMapPin width={14} height={14} />
                {listing.city}, {listing.state}
              </>
            )}
          </p>
        </div>
      </div>

      <div className="wrap ldbody">
        <div className="ldmain">
          <ListingDetailTabs record={record} />
        </div>
        <aside className="ldside">
          <div className="sidecard">
            <h3>Request a Quote</h3>
            <p>Send this operator a direct inquiry — typical response in {record.stats.responseHours} hours.</p>
            <Link href="#contact" className="btn-tl block">Send Inquiry</Link>
            <a href={record.website} target="_blank" rel="noopener" className="btn-ot block">Visit Website</a>
          </div>
          <div className="sidecard">
            <h3>Verified Operator</h3>
            <ul className="verlist">
              <li><IconCheck width={16} height={16} /> License verified</li>
              <li><IconCheck width={16} height={16} /> Insurance confirmed</li>
              <li><IconCheck width={16} height={16} /> Identity confirmed</li>
            </ul>
            <p className="finep">Verification updated quarterly by the NextCanna Connect operations team.</p>
          </div>
          <div className="sidecard tier-upsell">
            <p className="kick">You&rsquo;re viewing a Verified Pro profile</p>
            <h4>See what you&rsquo;d get</h4>
            <p>Full profile, analytics dashboard, RFP Board access, and priority placement.</p>
            <Link href="/pricing" className="btn-ot block">Compare Plans <IconArrow width={14} height={14} /></Link>
          </div>
        </aside>
      </div>
    </>
  );
}
