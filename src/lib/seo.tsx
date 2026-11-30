import type { Metadata } from "next";
import type { PageData } from "./pages";

export function pageMetadata(page: PageData): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.canonical },
    openGraph: {
      type: "website",
      siteName: "digiimglobal",
      locale: "en_IN",
      title: page.ogTitle,
      description: page.ogDescription,
      url: page.canonical,
      images: [
        {
          url: "https://digiimglobal.com/img/og-image.png",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.ogTitle,
      description: page.ogDescription,
      images: ["https://digiimglobal.com/img/og-image.png"],
    },
    robots: { index: true, follow: true },
    other: {
      "geo.region": "IN-MH",
      "geo.placename": "Mumbai",
    },
  };
}

export function JsonLd({ json }: { json: string | null }) {
  if (!json) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
