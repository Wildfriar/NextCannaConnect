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
    'Expert analysis, regulatory updates, and strategic intelligence for the professional cannabis industry.',
  path: '/blog',
});

export default function BlogPage() {
  const featured = ARTICLES.find((a) => a.featured)!;
  const rest = ARTICLES.filter((a) => !a.featured);

  return (
    <div className="page wide">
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
