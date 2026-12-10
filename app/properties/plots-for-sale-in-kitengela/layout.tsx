import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Plots for Sale in Kitengela | Lush 4 Freehold KES 899K" },
  description:
    "50x100 freehold plots 10 minutes from Kitengela Town, next to Tangaza University. Water, electricity, paved road nearby. KES 200K deposit.",
  alternates: {
    canonical: "https://hyssopproperties.com/properties/plots-for-sale-in-kitengela/",
  },
  openGraph: {
    title: "Plots for Sale in Kitengela | Lush 4 Freehold KES 899K",
    description:
      "50x100 freehold plots 10 minutes from Kitengela Town, next to Tangaza University. Water, electricity, paved road nearby. KES 200K deposit.",
    url: "https://hyssopproperties.com/properties/plots-for-sale-in-kitengela/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/project/kitengela/kitengela-hero.png" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function KitengelaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
