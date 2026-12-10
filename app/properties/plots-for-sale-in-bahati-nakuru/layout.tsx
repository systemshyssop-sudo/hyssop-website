import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Plots for Sale in Bahati Nakuru | KES 449,000" },
  description:
    "50x100 plots in Bahati, 20-25 minutes from Nakuru CBD. Ready title deeds, productive soil. KES 150K deposit, 6 months. Free daily site visits.",
  alternates: {
    canonical: "https://hyssopproperties.com/properties/plots-for-sale-in-bahati-nakuru/",
  },
  openGraph: {
    title: "Plots for Sale in Bahati Nakuru | KES 449,000",
    description:
      "50x100 plots in Bahati, 20-25 minutes from Nakuru CBD. Ready title deeds, productive soil. KES 150K deposit, 6 months. Free daily site visits.",
    url: "https://hyssopproperties.com/properties/plots-for-sale-in-bahati-nakuru/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/project/bahati/bahati-hero.png" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function BahatiLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
