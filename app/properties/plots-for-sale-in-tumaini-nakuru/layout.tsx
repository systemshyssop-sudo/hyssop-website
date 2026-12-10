import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Gated Plots for Sale in Nakuru | Tumaini Estate KES 1.2M" },
  description:
    "50x100 gated plots in Nakuru with ready title deeds, water and electricity. KES 1.2M, KES 500K deposit, balance in 3 months. Book a site visit.",
  alternates: {
    canonical: "https://hyssopproperties.com/properties/plots-for-sale-in-tumaini-nakuru/",
  },
  openGraph: {
    title: "Gated Plots for Sale in Nakuru | Tumaini Estate KES 1.2M",
    description:
      "50x100 gated plots in Nakuru with ready title deeds, water and electricity. KES 1.2M, KES 500K deposit, balance in 3 months. Book a site visit.",
    url: "https://hyssopproperties.com/properties/plots-for-sale-in-tumaini-nakuru/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/project/tumaini/tumainihero.jpg" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function TumainiLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
