import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATEGORIES } from '@/lib/data';
import { VENDORS, vendorBySlug } from '@/lib/vendors';
import VendorInquiryForm from '@/components/VendorInquiryForm';
// Pre-render paid tiers at build; render + statically cache free listings
// on first request. Every slug in VENDORS has a page.
export const dynamicParams = true;
export const revalidate = 86400;
import { buildMetadata } from '@/lib/seo';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return VENDORS.filter((v) => v.tier === 'select' || v.tier === 'elite').map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const v = vendorBySlug(slug);
  if (!v) return buildMetadata({
    title: 'Vendor | NextCanna Connect',
    description: 'Vendor profile on the NextCanna Connect B2B cannabis marketplace.',
    path: `/vendor/${slug}`,
    noindex: true,
  });
  const cat = CATEGORIES.find((c) => c.slug === v.category);
  const locLabel = [v.location?.city, v.location?.state].filter(Boolean).join(', ') || v.location?.state;
  const base = v.shortDescription || `${v.name} — ${cat?.name ?? 'cannabis industry'} on NextCanna Connect.`;
  const description = locLabel ? `${base} Located in ${locLabel}.` : base;
  return buildMetadata({
    title: `${v.name} | NextCanna Connect`,
    description,
    path: `/vendor/${slug}`,
    keywords: [
      'cannabis marketplace',
      'cannabis directory',
      'cannabis manufacturers',
      'cannabis consultants',
      'cannabis suppliers',
    ],
    ogType: 'profile',
    ogImageUrl: v.bannerImageUrl || v.logoUrl,
    ogImageAlt: v.name,
    noindex: true,
  });
}

function formatUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default async function VendorPage({ params }: { params: Params }) {
  const { slug } = await params;
  const v = vendorBySlug(slug);
  if (!v) notFound();
  const cat = CATEGORIES.find((c) => c.slug === v.category);
  const tierLabel = v.tier === 'elite' ? 'Verified Pro' : v.tier === 'select' ? 'Select' : 'Free';
  const locationStr = [v.location?.city, v.location?.state].filter(Boolean).join(', ');

  const sameAs = [v.website, v.linkedinUrl, v.instagramUrl, v.youtubeUrl].filter(Boolean) as string[];
  const localBusinessLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `https://nextcannaconnect.com/vendor/${v.slug}`,
    name: v.name,
    url: `https://nextcannaconnect.com/vendor/${v.slug}`,
    description: v.shortDescription,
  };
  if (sameAs.length) localBusinessLd.sameAs = sameAs;
  if (v.logoUrl) localBusinessLd.logo = v.logoUrl;
  if (v.phone) localBusinessLd.telephone = v.phone;
  if (v.email) localBusinessLd.email = v.email;
  if (v.location?.state) {
    localBusinessLd.address = {
      '@type': 'PostalAddress',
      ...(v.location.address ? { streetAddress: v.location.address } : {}),
      ...(v.location.city ? { addressLocality: v.location.city } : {}),
      ...(v.location.state ? { addressRegion: v.location.state } : {}),
      ...(v.location.zip ? { postalCode: v.location.zip } : {}),
    };
  }
  if (v.statesServed && v.statesServed.length > 0) {
    localBusinessLd.areaServed = v.statesServed.map((s) => ({ '@type': 'AdministrativeArea', name: s }));
  }
  if (v.foundedYear) localBusinessLd.foundingDate = String(v.foundedYear);

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
      />
      <p className="kick">
        <Link href="/directory" style={{ color: 'var(--teal)' }}>Directory</Link>
        {cat && (
          <>
            {' / '}
            <Link href={`/directory/${cat.slug}`} style={{ color: 'var(--teal)' }}>{cat.name}</Link>
          </>
        )}
      </p>

      <div className="vendor-head">
        <div className="vendor-logo">
          {v.logoUrl ? (
            <Image
              src={v.logoUrl}
              alt={`${v.name} logo`}
              fill
              sizes="120px"
              style={{ objectFit: 'contain' }}
            />
          ) : (
            <div
              className="vendor-initials"
              style={{ background: v.logoColor || '#1A4A35' }}
              aria-hidden
            >
              {v.logoPlaceholder || v.name.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
        <div className="vendor-head-body">
          <h1 style={{ marginBottom: 8 }}>{v.name}</h1>
          <div className="vendor-meta">
            {cat && <span className="vendor-chip">{cat.name}</span>}
            <span className={`vendor-chip ${v.tier}`}>{tierLabel}</span>
            {locationStr && <span className="vendor-chip">{locationStr}</span>}
          </div>
          {v.shortDescription && <p className="lede" style={{ marginTop: 16 }}>{v.shortDescription}</p>}
          {(v.tier === 'select' || v.tier === 'elite') && (
            <div className="vendor-head-cta">
              <a href="#get-in-touch" className="btn-tl">Request Wholesale Info</a>
              <a href="#get-in-touch" className="btn-ot">Schedule Farm Visit</a>
            </div>
          )}
        </div>
      </div>

      {v.bannerImageUrl && (
        <div className="vendor-banner">
          <Image
            src={v.bannerImageUrl}
            alt={`${v.name} — ${cat?.name ?? ''}`}
            fill
            sizes="(max-width: 980px) 100vw, 1200px"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      )}

      {v.fullDescription && v.fullDescription.length > 20 && (
        <section className="vendor-section">
          <h2>About</h2>
          <p>{v.fullDescription}</p>
        </section>
      )}

      {(v.website || v.email || v.phone || v.statesServed?.length || v.serviceArea || v.foundedYear || v.secondaryCategory || v.licenseNumber) && (
        <section id="get-in-touch" className="vendor-section">
          <h2>Get in touch</h2>
          {(v.tier === 'select' || v.tier === 'elite') && (
            <VendorInquiryForm vendorName={v.name} vendorSlug={v.slug} serviceTags={v.serviceTags ?? []} />
          )}
          <dl className="vendor-dl">
            {v.website && (
              <>
                <dt>Website</dt>
                <dd>
                  <a href={v.website} target="_blank" rel="noopener noreferrer">{formatUrl(v.website)}</a>
                </dd>
              </>
            )}
            {v.email && (
              <>
                <dt>Email</dt>
                <dd><a href={`mailto:${v.email}`}>{v.email}</a></dd>
              </>
            )}
            {v.phone && (
              <>
                <dt>Phone</dt>
                <dd><a href={`tel:${v.phone.replace(/[^\d+]/g, '')}`}>{v.phone}</a></dd>
              </>
            )}
            {v.foundedYear && (
              <>
                <dt>Founded</dt>
                <dd>{v.foundedYear}</dd>
              </>
            )}
            {v.secondaryCategory && (
              <>
                <dt>Also in</dt>
                <dd>
                  {CATEGORIES.find((c) => c.slug === v.secondaryCategory)?.name ?? v.secondaryCategory}
                </dd>
              </>
            )}
            {v.serviceArea && (
              <>
                <dt>Service area</dt>
                <dd>{v.serviceArea}</dd>
              </>
            )}
            {v.statesServed && v.statesServed.length > 0 && (
              <>
                <dt>States served</dt>
                <dd>{v.statesServed.join(', ')}</dd>
              </>
            )}
            {v.serviceTags && v.serviceTags.length > 0 && (
              <>
                <dt>Services</dt>
                <dd>{v.serviceTags.join(', ')}</dd>
              </>
            )}
            {v.licenseNumber && (
              <>
                <dt>License</dt>
                <dd>
                  {v.licenseNumber}
                  {v.licenseType && ` · ${v.licenseType}`}
                  {v.licenseStatus && ` · ${v.licenseStatus}`}
                </dd>
              </>
            )}
          </dl>
          {(v.linkedinUrl || v.instagramUrl || v.youtubeUrl) && (
            <div className="vendor-social">
              {v.linkedinUrl && <a href={v.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
              {v.instagramUrl && <a href={v.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>}
              {v.youtubeUrl && <a href={v.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube</a>}
            </div>
          )}
        </section>
      )}

      {v.similarSlugs && v.similarSlugs.length > 0 && (() => {
        const similar = v.similarSlugs
          .map((s) => vendorBySlug(s))
          .filter((x): x is NonNullable<typeof x> => !!x)
          .slice(0, 4);
        if (similar.length === 0) return null;
        return (
          <section className="vendor-section">
            <h2>Similar vendors</h2>
            <div className="similar-grid">
              {similar.map((s) => {
                const sCat = CATEGORIES.find((c) => c.slug === s.category);
                return (
                  <Link key={s.slug} className="similar-card" href={`/vendor/${s.slug}`}>
                    <div className="similar-logo">
                      {s.logoUrl ? (
                        <Image src={s.logoUrl} alt={`${s.name} logo`} fill sizes="80px" style={{ objectFit: 'contain' }} />
                      ) : (
                        <div className="similar-initials" style={{ background: s.logoColor || '#1A4A35' }} aria-hidden>
                          {s.logoPlaceholder || s.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="similar-body">
                      <h3>{s.name}</h3>
                      {sCat && <span className="similar-meta">{sCat.name}</span>}
                      {s.shortDescription && <p>{s.shortDescription.slice(0, 160)}{s.shortDescription.length > 160 ? '…' : ''}</p>}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })()}

      <div className="cta-band">
        <h2>Looking for more operators like {v.name}?</h2>
        <p>Browse {cat?.name ?? 'the directory'} or send us a note about who you&apos;re trying to reach.</p>
        <div className="row-cta">
          {cat && (
            <Link href={`/directory/${cat.slug}`} className="btn-tl">
              Browse {cat.name}
            </Link>
          )}
          <Link href="/contact" className="btn-ot" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
            Contact NextCanna
          </Link>
        </div>
      </div>
    </div>
  );
}
