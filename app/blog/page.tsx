import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import NewsletterForm from '@/components/NewsletterForm';
import LogoMark from '@/components/LogoMark';
import { ARTICLES, BLOG_CATEGORIES } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Cannabis Industry Insights | NextCanna Connect',
  description:
    'Weekly cannabis B2B intelligence: licensing, cultivation, retail, banking, extraction, compliance. New guides every Monday from NextCanna Connect.',
  path: '/blog',
  keywords: [
    'cannabis industry insights', 'cannabis B2B blog', 'cannabis news 2026',
    'dispensary operations', 'cannabis compliance', 'cannabis cultivation',
    'cannabis banking', 'cannabis extraction', 'cannabis licensing',
    'cannabis supply chain',
  ],
});

function toIsoDate(d: string): string {
  const t = Date.parse(d);
  return Number.isNaN(t) ? d : new Date(t).toISOString().slice(0, 10);
}

export default function BlogPage() {
  const featured = ARTICLES.find((a) => a.featured)!;
  const rest = ARTICLES.filter((a) => !a.featured);

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Cannabis Industry Insights',
    description:
      'Weekly cannabis B2B intelligence from NextCanna Connect — licensing, cultivation, retail, banking, extraction, compliance.',
    url: 'https://nextcannaconnect.com/blog',
    inLanguage: 'en-US',
    isPartOf: { '@type': 'WebSite', name: 'NextCanna Connect', url: 'https://nextcannaconnect.com' },
    hasPart: ARTICLES.map((a) => ({
      '@type': 'Article',
      headline: a.title,
      url: `https://nextcannaconnect.com/blog/${a.slug}`,
      datePublished: toIsoDate(a.date),
      image: /^https?:\/\//i.test(a.image)
        ? a.image
        : `https://nextcannaconnect.com${a.image.startsWith('/') ? '' : '/'}${a.image}`,
      articleSection: a.category,
      author: { '@type': 'Organization', name: 'NextCanna Connect' },
    })),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nextcannaconnect.com' },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://nextcannaconnect.com/blog' },
    ],
  };

  return (
    <div className="page wide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <p className="kick">NextCanna Connect</p>
      <h1>Cannabis Industry Insights</h1>
      <p className="lede">
        Expert analysis, regulatory updates, and strategic intelligence designed for the professional cannabis
        ecosystem.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '-16px 0 20px' }}>
        <Link href="#newsletter" className="btn-tl">
          Subscribe Now
        </Link>
        <Link href="/directory" className="btn-ot">
          Explore Directory
        </Link>
      </div>

      <div className="chipbar">
        {BLOG_CATEGORIES.map((c, i) => (
          <span key={c} className={`chip${i === 0 ? ' on' : ''}`}>
            {c}
          </span>
        ))}
      </div>

      <Link href={`/blog/${featured.slug}`} className="blog-feature" style={{ textDecoration: 'none' }}>
        <div className="pic">
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            sizes="(max-width: 980px) 100vw, 60vw"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        <div className="bd">
          <p className="cat">{featured.category}</p>
          <h2>{featured.title}</h2>
          <p className="ex">{featured.excerpt}</p>
          <div className="by">
            <LogoMark size={36} />
            <span>
              <b style={{ color: 'var(--ink)' }}>NextCanna Connect</b>
              <br />
              {featured.date} · {featured.readMin} min read
            </span>
          </div>
        </div>
      </Link>

      <h2 style={{ margin: '12px 0 20px' }}>Latest Intelligence</h2>
      <div className="articles">
        {rest.map((a) => (
          <Link href={`/blog/${a.slug}`} className="article" key={a.slug} style={{ textDecoration: 'none' }}>
            <div className="pic">
              <Image
                src={a.image}
                alt={a.title}
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
              <span className="time">{a.readMin} min read</span>
            </div>
            <div className="bd">
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <div className="by">
                <LogoMark size={28} />
                <span>
                  <b style={{ color: 'var(--ink)' }}>NextCanna Connect</b>
                  <br />
                  {a.date}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div
        style={{
          background: '#fff',
          border: '1px solid var(--line)',
          borderRadius: 20,
          padding: '28px 32px',
          margin: '32px 0',
          textAlign: 'center',
        }}
      >
        <p className="kick" style={{ margin: 0 }}>
          Expert Contributions
        </p>
        <h3 style={{ margin: '8px 0 6px', fontFamily: 'var(--sora)', fontSize: 22, color: 'var(--ink)' }}>
          Are you an industry leader with insights to share?
        </h3>
        <p style={{ margin: '0 0 18px' }}>We welcome high-level analysis from verified professionals.</p>
        <Link href="/contact" className="btn-tl">
          Submit an Article
        </Link>
      </div>

      <section id="newsletter" className="news-band">
        <h2>Stay Connected</h2>
        <p>
          Join our growing community of industry professionals receiving our weekly briefing on essential cannabis
          business developments.
        </p>
        <NewsletterForm />
        <p className="fine">No spam. Only high-value intelligence. Unsubscribe at any time.</p>
      </section>
    </div>
  );
}
