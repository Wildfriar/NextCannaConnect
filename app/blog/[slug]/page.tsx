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

function toIsoDate(d: string): string {
  const t = Date.parse(d);
  return Number.isNaN(t) ? d : new Date(t).toISOString().slice(0, 10);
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
    description: a.metaDescription ?? a.excerpt,
    path: `/blog/${slug}`,
    keywords: a.keywords,
    ogType: 'article',
    ogImageUrl: a.image,
    ogImageAlt: a.title,
    article: {
      publishedTime: toIsoDate(a.date) + 'T13:00:00Z',
      modifiedTime: toIsoDate(a.date) + 'T13:00:00Z',
      section: a.category,
      tags: a.keywords,
      authors: ['NextCanna Connect'],
    },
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

  // Prefer explicit related list; fall back to same-category, then random fill.
  const explicitRelated = (article.related ?? [])
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => !!a && a.slug !== slug);
  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== slug && a.category === article.category && !explicitRelated.find((r) => r.slug === a.slug),
  );
  const relatedAll = [...explicitRelated, ...sameCategory].slice(0, 3);

  const publishedIso = toIsoDate(article.date);
  const absImage = /^https?:\/\//i.test(article.image)
    ? article.image
    : `https://nextcannaconnect.com${article.image.startsWith('/') ? '' : '/'}${article.image}`;
  // Approximate word count from body items (helps Google rank long-form content).
  const wordCount = items
    .filter((it) => it.tag === 'p' || it.tag === 'li' || it.tag === 'blockquote')
    .reduce((n, it) => n + it.text.split(/\s+/).filter(Boolean).length, 0);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription ?? article.excerpt,
    image: [absImage],
    datePublished: publishedIso,
    dateModified: publishedIso,
    articleSection: article.category,
    keywords: (article.keywords ?? []).join(', '),
    wordCount,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    author: {
      '@type': 'Organization',
      name: 'NextCanna Connect',
      url: 'https://nextcannaconnect.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'NextCanna Connect',
      logo: { '@type': 'ImageObject', url: 'https://nextcannaconnect.com/icon-512.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://nextcannaconnect.com/blog/${slug}` },
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nextcannaconnect.com' },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://nextcannaconnect.com/blog' },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://nextcannaconnect.com/blog/${slug}` },
    ],
  };

  // Extract H2 section titles for an inline table of contents (richer on-page SEO).
  const toc = items
    .filter((it) => it.tag === 'h2')
    .map((it) => ({ text: it.text, id: it.text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }));

  // Build the body with heading ids wired for the TOC links.
  const bodyNodes: React.ReactNode[] = [];
  let listBuf2: Item[] = [];
  const flush2 = (k: number) => {
    if (listBuf2.length) {
      bodyNodes.push(
        <ul key={`ul2-${k}`}>
          {listBuf2.map((it, i) => (
            <li key={i}>{it.text}</li>
          ))}
        </ul>,
      );
      listBuf2 = [];
    }
  };
  items.forEach((it, i) => {
    if (it.tag === 'li') {
      listBuf2.push(it);
      return;
    }
    flush2(i);
    const Tag = it.tag as React.ElementType;
    if (it.tag === 'h2') {
      const id = it.text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      bodyNodes.push(
        <Tag key={i} id={id}>
          {it.text}
        </Tag>,
      );
    } else {
      bodyNodes.push(<Tag key={i}>{it.text}</Tag>);
    }
  });
  flush2(items.length);

  return (
    <div className="page article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <nav aria-label="Breadcrumb" className="kick">
        <Link href="/" style={{ color: 'var(--teal)' }}>Home</Link>
        {' / '}
        <Link href="/blog" style={{ color: 'var(--teal)' }}>Insights</Link>
        {' / '}
        <span>{article.category}</span>
      </nav>
      <h1>{article.title}</h1>
      <div className="article-byline">
        <LogoMark size={40} />
        <div>
          <b style={{ color: 'var(--ink)' }}>NextCanna Connect</b>
          <br />
          <span style={{ color: 'var(--gray-7)', fontSize: 14 }}>
            <time dateTime={publishedIso}>{article.date}</time> · {article.readMin} min read · {article.category}
          </span>
        </div>
      </div>

      {article.image && (
        <div className="article-hero">
          <Image
            src={article.image}
            alt={`${article.title} — ${article.category} — NextCanna Connect`}
            fill
            priority
            sizes="(max-width: 980px) 100vw, 1000px"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}

      {toc.length >= 3 && (
        <aside className="article-toc" aria-label="In this article">
          <p className="toc-head">In this article</p>
          <ol>
            {toc.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`}>{h.text}</a>
              </li>
            ))}
          </ol>
        </aside>
      )}

      <div className="article-body">
        {bodyNodes.map((b, i) => (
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
