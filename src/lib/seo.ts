import type { Metadata } from 'next';

export const SITE_URL = 'https://sephus.tech';
export const SITE_NAME = 'Josephus Kim Sarsonas';
export const DEFAULT_TITLE = `${SITE_NAME} | Full-Stack Software Engineer in Cebu`;
export const DEFAULT_DESCRIPTION =
  'Josephus Kim Sarsonas is a full-stack software engineer in Cebu, building client systems with Next.js, Laravel, WordPress, TypeScript and PostgreSQL—from requirements to launch and support.';

type SocialImage = { url: string; alt: string; width?: number; height?: number };

const socialImage: SocialImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — Full-Stack Software Engineer in Cebu`,
};

export function createPageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: SocialImage;
}): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;
  const ogImage = image ?? socialImage;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_PH',
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
