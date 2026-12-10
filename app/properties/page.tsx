import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatbotWidget from "@/components/ChatbotWidget";
import PropertiesExplorer from "./PropertiesExplorer";
import { listings } from "./listings";

/* =========================================================
   /properties — the hub for every Hyssop project.
   Server component so it can carry its own metadata and
   structured data. All interactive parts (featured card,
   location tiles, filters, grid, sold out) live in
   ./PropertiesExplorer.tsx. Project data is in ./listings.ts.
========================================================== */

const siteUrl = "https://hyssopproperties.com";
const title = "Land for Sale in Kenya | Plots from KSh 299K | Hyssop Properties";
const description =
  "Plots for sale in Nakuru, Kitengela, Konza and Malindi with clear pricing and deposit plans. Elementaita lakeside plots from KSh 1.5M, Malindi from KSh 299K.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/properties/` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/properties/`,
    siteName: "Hyssop Properties",
    images: [{ url: `${siteUrl}/hyssop/project/elementaita/hero.jpeg` }],
    locale: "en_KE",
    type: "website",
  },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Land for sale in Kenya by Hyssop Properties",
  itemListElement: listings.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: `${item.title}, ${item.location}`,
    url: `${siteUrl}${item.link}`,
  })),
};

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <Navbar />

      <PropertiesExplorer />

      <ContactSection />
      <FloatingWhatsApp />
      <ChatbotWidget />
    </main>
  );
}
