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
}: Params): Metadata {
  const url = SITE_URL + (path === '/' ? '' : path);
  const genericOg = `${SITE_URL}/opengraph-image.png`;
  const image = ogImageUrl || genericOg;
  const imageAlt = ogImageAlt || 'NextCanna Connect — Where cannabis operators connect';
  const kw = keywords ?? SHARED_KEYWORDS;
  return {
    title,
    description,
    keywords: kw,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: (ogType as 'website' | 'profile' | 'article' | undefined) ?? 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        } as unknown as string,
      ],
    },
  };
}
