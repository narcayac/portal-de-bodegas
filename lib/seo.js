import { SITE } from "./data";

/**
 * Build a complete metadata object for a page: canonical, Open Graph and
 * Twitter card. Next.js only auto-injects app/opengraph-image.jsx for its own
 * route segment ("/"), not for child routes — every other page needs the
 * image set explicitly, so we reuse the same root image here as a shared
 * fallback until per-section images exist.
 */
export function pageMeta({ title, description, path, noindex = false, titleAbsolute = false }) {
  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE.name,
      locale: "es_CL",
      title,
      description,
      images: [{ url: `${SITE.url}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE.url}/opengraph-image`],
    },
  };
}
