import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "Plots for Sale in Kitengela | Freehold 50x100 from KES 899K";
const description =
  "Freehold 50x100 plots for sale in Kitengela by Hyssop Properties. Lush 4 is KES 899,000 with a KES 200,000 deposit, 10 minutes from Kitengela Town.";
const url = "https://hyssopproperties.com/plots-for-sale-in-kitengela-county/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Hyssop Properties",
    images: [
      {
        url: "https://hyssopproperties.com/hyssop/project/kitengela/kitengela-hero.png",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
};

export default function KitengelaCountyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
