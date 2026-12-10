import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Quarter Acre Plots in Malindi | KES 299,000" },
  description:
    "1/4-acre plots on Salagate Bypass, Malindi with ready title deeds and electricity. KES 299,000, KES 90K deposit. Free site visits every Friday.",
  alternates: {
    canonical: "https://hyssopproperties.com/properties/plots-for-sale-in-malindi-phase-2/",
  },
  openGraph: {
    title: "Quarter Acre Plots in Malindi | KES 299,000",
    description:
      "1/4-acre plots on Salagate Bypass, Malindi with ready title deeds and electricity. KES 299,000, KES 90K deposit. Free site visits every Friday.",
    url: "https://hyssopproperties.com/properties/plots-for-sale-in-malindi-phase-2/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/project/malindi-2/malindi-hero.jpg" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function MalindiPhaseTwoLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
