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
};

export function buildMetadata({ title, description, path, keywords }: Params): Metadata {
  const url = SITE_URL + (path === '/' ? '' : path);
  const ogImage = `${SITE_URL}/opengraph-image.png`;
  const kw = keywords ?? SHARED_KEYWORDS;
  return {
    title,
    description,
    keywords: kw,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: 'NextCanna Connect — Where cannabis operators connect',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: 'NextCanna Connect — Where cannabis operators connect',
          type: 'image/png',
        } as unknown as string,
      ],
    },
  };
}
