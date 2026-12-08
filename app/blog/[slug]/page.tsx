import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import NewsletterForm from '@/components/NewsletterForm';
import LogoMark from '@/components/LogoMark';
import { ARTICLES } from '@/lib/data';
import articleBodies from '@/lib/articles.json';
import { buildMetadata } from '@/lib/seo';

type Params = Promise<{ slug: string }>;
type Item = { tag: string; text: string };

const BODIES = articleBodies as Record<string, Item[]>;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return buildMetadata({
    title: 'Insights | NextCanna Connect',
    description: 'Cannabis industry insights from NextCanna Connect.',
    path: `/blog/${slug}`,
  });
  return buildMetadata({
    title: `${a.title} | NextCanna Connect`,
    description: a.excerpt,
    path: `/blog/${slug}`,
  });
}

export default async function BlogArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  const rawItems: Item[] = BODIES[slug] ?? [];

  // Drop the duplicated <h1>, byline <p> we render ourselves in the hero.
  const items = rawItems.filter((it, i) => {
    if (i === 0 && it.tag === 'h1') return false;
    if (it.tag === 'p' && /^\w{3} \d{1,2}, \d{4} ·/.test(it.text)) return false;
    return true;
  });

  const related = ARTICLES.filter((a) => a.slug !== slug && a.category === article.category).slice(0, 3);
  const relatedFill =
    related.length < 3 ? ARTICLES.filter((a) => a.slug !== slug && !related.includes(a)).slice(0, 3 - related.length) : [];
  const relatedAll = [...related, ...relatedFill];

  // Normalize article.date (e.g. "Jun 24, 2026") to ISO-8601 for the JSON-LD.
  function toIsoDate(d: string): string {
    const t = Date.parse(d);
    return Number.isNaN(t) ? d : new Date(t).toISOString().slice(0, 10);
  }
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: toIsoDate(article.date),
    author: { '@type': 'Organization', name: 'NextCanna Connect' },
    publisher: {
      '@type': 'Organization',
      name: 'NextCanna Connect',
      logo: { '@type': 'ImageObject', url: 'https://nextcannaconnect.com/icon-512.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://nextcannaconnect.com/blog/${slug}` },
  };

  // Build blocks: collapse consecutive <li> into a <ul>
  const blocks: React.ReactNode[] = [];
  let listBuf: Item[] = [];
  const flush = (k: number) => {
    if (listBuf.length) {
      blocks.push(
        <ul key={`ul-${k}`}>
          {listBuf.map((it, i) => (
            <li key={i}>{it.text}</li>
          ))}
        </ul>,
      );
      listBuf = [];
    }
  };
  items.forEach((it, i) => {
    if (it.tag === 'li') {
      listBuf.push(it);
      return;
    }
    flush(i);
    const Tag = it.tag as React.ElementType;
    blocks.push(<Tag key={i}>{it.text}</Tag>);
  });
  flush(items.length);

  return (
    <div className="page article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <p className="kick">
        <Link href="/blog" style={{ color: 'var(--teal)' }}>Insights</Link> / {article.category}
      </p>
      <h1>{article.title}</h1>
      <div className="article-byline">
        <LogoMark size={40} />
        <div>
          <b style={{ color: 'var(--ink)' }}>NextCanna Connect</b>
          <br />
          <span style={{ color: 'var(--gray-7)', fontSize: 14 }}>
            {article.date} · {article.readMin} min read
          </span>
        </div>
      </div>

      {article.image && (
        <div className="article-hero">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 980px) 100vw, 1000px"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}

      <div className="article-body">
        {blocks.map((b, i) => (
          <Fragment key={i}>{b}</Fragment>
        ))}
      </div>

      <div className="article-share">
        <Link href="/blog" className="btn-ot">← Back to insights</Link>
        <Link href="/signup" className="btn-tl">List your business</Link>
      </div>

      {relatedAll.length > 0 && (
        <section style={{ margin: '48px 0 0' }}>
          <h2 style={{ fontFamily: 'var(--sora)', fontWeight: 400, fontSize: 28, margin: '0 0 20px' }}>
            Related reading
          </h2>
          <div className="articles">
            {relatedAll.map((a) => (
              <Link href={`/blog/${a.slug}`} key={a.slug} className="article" style={{ textDecoration: 'none' }}>
                <div className="pic">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <span className="time">{a.readMin} min read</span>
                </div>
                <div className="bd">
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section id="newsletter" className="news-band" style={{ marginTop: 32 }}>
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
