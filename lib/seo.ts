import type { Metadata } from 'next';

export const SITE_URL = 'https://nextcannaconnect.com';
export const SITE_NAME = 'NextCanna Connect';

const SHARED_KEYWORDS = [
  'cannabis B2B marketplace',
  'cannabis suppliers',
  'cannabis wholesale',
  'dispensary directory',
  'cannabis operators',
  'licensed cannabis businesses',
  'cannabis vendor directory',
  'cannabis cultivation',
  'cannabis compliance',
  'cannabis technology',
];

type Params = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: 'website' | 'profile' | 'article';
  ogImageUrl?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  /** Article Open Graph fields — only emitted when ogType is 'article'. */
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
    authors?: string[];
  };
};

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogType,
  ogImageUrl,
  ogImageAlt,
  noindex,
  article,
}: Params): Metadata {
  const url = SITE_URL + (path === '/' ? '' : path);
  const genericOg = `${SITE_URL}/opengraph-image.png`;
  // Resolve absolute URL for external (next/image) usage and for OG tags.
  const resolvedImage =
    !ogImageUrl
      ? genericOg
      : /^https?:\/\//i.test(ogImageUrl)
        ? ogImageUrl
        : SITE_URL + (ogImageUrl.startsWith('/') ? ogImageUrl : `/${ogImageUrl}`);
  const imageAlt = ogImageAlt || 'NextCanna Connect — Where cannabis operators connect';
  const kw = keywords ?? SHARED_KEYWORDS;
  const type = (ogType as 'website' | 'profile' | 'article' | undefined) ?? 'website';
  const openGraph: Metadata['openGraph'] = {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: 'en_US',
    type,
    images: [
      {
        url: resolvedImage,
        width: 1200,
        height: 630,
        alt: imageAlt,
      },
    ],
  };
  if (type === 'article' && article) {
    (openGraph as { publishedTime?: string }).publishedTime = article.publishedTime;
    (openGraph as { modifiedTime?: string }).modifiedTime = article.modifiedTime ?? article.publishedTime;
    (openGraph as { section?: string }).section = article.section;
    (openGraph as { tags?: string[] }).tags = article.tags;
    (openGraph as { authors?: string[] }).authors = article.authors ?? [SITE_NAME];
  }
  return {
    title,
    description,
    keywords: kw,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        } as unknown as string,
      ],
    },
  };
}
