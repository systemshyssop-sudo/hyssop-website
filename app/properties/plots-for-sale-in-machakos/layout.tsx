import type { Metadata } from "next";
import type { ReactNode } from "react";

/* Konza Ridge – SEO from the 2026 Website Update Brief.
   The URL stays /properties/plots-for-sale-in-machakos so existing
   links and rankings are kept; /properties/konza redirects here. */

const url = "https://hyssopproperties.com/properties/plots-for-sale-in-machakos/";
const title = "Plots Opposite Konza Technopolis | KES 499,000";
const description =
  "50x100 plots 2.5km off Mombasa Road, opposite Konza Technopolis. Ready title deeds, KES 150K deposit, balance in 6 months.";
const image = "https://hyssopproperties.com/hyssop/project/konza/konza-hero.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Hyssop Properties",
    images: [{ url: image }],
    locale: "en_KE",
    type: "website",
  },
};

const listingJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Konza Ridge – 50x100 plots opposite Konza Technopolis",
  description,
  url,
  image,
  datePosted: "2026-11-25",
  offers: {
    "@type": "Offer",
    price: 499000,
    priceCurrency: "KES",
    availability: "https://schema.org/InStock",
    url,
    seller: {
      "@type": "Organization",
      name: "Hyssop Properties",
      telephone: "+254707666000",
    },
  },
  about: {
    "@type": "Place",
    name: "Konza Ridge",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Konza",
      addressRegion: "Machakos County",
      addressCountry: "KE",
    },
  },
};

export default function KonzaLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingJsonLd) }}
      />
      {children}
    </>
  );
}
