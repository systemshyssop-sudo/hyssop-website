import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "1 Acre Land for Sale in Malindi | KES 400,000" },
  description:
    "1-acre plots on Salagate Bypass, Malindi, 400m from tarmac. Ready title deeds, electricity on site. KES 100K deposit, balance in 3 months.",
  alternates: {
    canonical: "https://hyssopproperties.com/properties/plots-for-sale-in-malindi/",
  },
  openGraph: {
    title: "1 Acre Land for Sale in Malindi | KES 400,000",
    description:
      "1-acre plots on Salagate Bypass, Malindi, 400m from tarmac. Ready title deeds, electricity on site. KES 100K deposit, balance in 3 months.",
    url: "https://hyssopproperties.com/properties/plots-for-sale-in-malindi/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/project/malindi/malindi-hero.jpg" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function MalindiLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
