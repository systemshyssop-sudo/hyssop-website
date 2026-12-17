import type { Metadata } from "next";
import type { ReactNode } from "react";

const siteUrl = "https://hyssopproperties.com";
const pageUrl = `${siteUrl}/diaspora/`;
const title = "Buy Land in Kenya from Abroad | Diaspora Investment | Hyssop Properties";
const description =
  "Kenyans abroad can own verified land at home. Meet Hyssop Properties on our diaspora tours in the UK and Rwanda, or WhatsApp or call +254 758 555 000.";
const heroImage = `${siteUrl}/hyssop/diaspora/diaspora-uk-03.webp`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "Hyssop Properties",
    images: [{ url: heroImage }],
    locale: "en_KE",
    type: "website",
  },
};

/* SEO schema: the page, Hyssop Properties serving Kenyans abroad,
   and breadcrumbs. Tours are not marked up as Events on purpose:
   the page shows no dates, and Event schema requires one. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Hyssop Properties for the Kenyan diaspora",
      description,
      primaryImageOfPage: heroImage,
      about: { "@id": `${siteUrl}/#organization` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${siteUrl}/#organization`,
      name: "Hyssop Properties",
      url: siteUrl,
      telephone: "+254758555000",
      areaServed: ["Kenya", "United Kingdom", "Rwanda"],
      knowsAbout: ["Land for sale in Kenya", "Diaspora land investment", "Title deeds"],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Diaspora", item: pageUrl },
      ],
    },
  ],
};

export default function DiasporaLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
