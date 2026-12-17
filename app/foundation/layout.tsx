import type { Metadata } from "next";
import type { ReactNode } from "react";

const siteUrl = "https://hyssopproperties.com";
const pageUrl = `${siteUrl}/foundation/`;
const title = "Hyssop Foundation | Giving Back to the Community | Hyssop Properties";
const description =
  "The Hyssop Foundation is the charitable arm of Hyssop Properties: Heha Na Title, community outreach with hot meals and clothes, Dimba Na Hyssop football and more.";
const heroImage = `${siteUrl}/hyssop/foundation/charity-csr-hyssop-foundation-06.webp`;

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

/* SEO schema: the page, the Foundation as part of Hyssop
   Properties, and breadcrumbs. No event dates on purpose. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Hyssop Foundation",
      description,
      primaryImageOfPage: heroImage,
      about: { "@id": `${pageUrl}#foundation` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "Organization",
      "@id": `${pageUrl}#foundation`,
      name: "Hyssop Foundation",
      url: pageUrl,
      description:
        "The charitable arm of Hyssop Properties, giving back through community outreach, housing support and local sport in Kenya.",
      parentOrganization: {
        "@type": "RealEstateAgent",
        name: "Hyssop Properties",
        url: siteUrl,
        telephone: "+254758555000",
      },
      areaServed: "Kenya",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Hyssop Foundation", item: pageUrl },
      ],
    },
  ],
};

export default function FoundationLayout({ children }: { children: ReactNode }) {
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
