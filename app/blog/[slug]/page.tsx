import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IconArrow, IconClock } from '@/components/Icons';
import NewsletterForm from '@/components/NewsletterForm';
import { ARTICLES, ARTICLE_BODIES } from '@/lib/data';
import { SITE_URL, buildMetadata } from '@/lib/seo';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return Object.keys(ARTICLE_BODIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return buildMetadata({ title: 'Article not found | NextCanna Connect', description: '', path: `/blog/${slug}` });
  return buildMetadata({
    title: `${a.title} | NextCanna Connect`,
    description: a.excerpt,
    path: `/blog/${a.slug}`,
    keywords: ['cannabis industry', a.category.toLowerCase(), 'cannabis operators', 'cannabis business'],
  });
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  const body = ARTICLE_BODIES[slug];
  if (!article || !body) notFound();

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: '2026-06-24',
    dateModified: '2026-06-24',
    author: { '@type': 'Person', name: body.author.name, jobTitle: body.author.role },
    publisher: {
      '@type': 'Organization',
      name: 'NextCanna Connect',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
    articleSection: article.category,
  };

  const related = ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <article className="artpage">
        <div className="wrap artwrap">
          <p className="artkick">{article.category}</p>
          <h1>{article.title}</h1>
          <div className="artby">
            <Image
              src={body.author.photo}
              alt={body.author.name}
              width={44}
              height={44}
              className="ava"
              style={{ objectFit: 'cover' }}
            />
            <div>
              <div className="nm"><b>{body.author.name}</b> · <span className="ro">{body.author.role}</span></div>
              <div className="dt"><IconClock width={13} height={13} /> {article.date} · {article.readMin} min read</div>
            </div>
          </div>
        </div>
        <div className="arthero">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 980px) 100vw, 960px"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        <div className="wrap artbody">
          <p className="lede">{body.intro}</p>
          {body.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </section>
          ))}
          <div className="takeaway">
            <p className="kick">The takeaway</p>
            <p>{body.takeaway}</p>
          </div>

          <div className="artauthor">
            <Image src={body.author.photo} alt={body.author.name} width={64} height={64} className="ava" style={{ objectFit: 'cover' }} />
            <div>
              <p className="kick">About the author</p>
              <p><b>{body.author.name}</b> — {body.author.role}. Contributing editor at NextCanna Connect.</p>
            </div>
          </div>

          {related.length > 0 && (
            <section className="related">
              <h3>Related reading</h3>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/blog/${r.slug}`}>{r.title} <IconArrow width={12} height={12} /></Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="news-band" style={{ marginTop: 48 }}>
            <h2>Stay Connected</h2>
            <p>Join our weekly briefing on essential cannabis business developments.</p>
            <NewsletterForm />
            <p className="fine">No spam. Only high-value intelligence. Unsubscribe at any time.</p>
          </section>
        </div>
      </article>
    </>
  );
}
