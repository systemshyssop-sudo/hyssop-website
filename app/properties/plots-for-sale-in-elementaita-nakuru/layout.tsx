import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Land for Sale near Lake Elementaita | Elementaita Estate KES 1.5M" },
  description:
    "50x100 plots at Kikopey touching Lake Elementaita, near the Sleeping Warrior. KES 1.5M, KES 300K deposit, balance in 1 year. Call +254 707 666 000.",
  alternates: {
    canonical: "https://hyssopproperties.com/properties/plots-for-sale-in-elementaita-nakuru/",
  },
  openGraph: {
    title: "Land for Sale near Lake Elementaita | Elementaita Estate KES 1.5M",
    description:
      "50x100 plots at Kikopey touching Lake Elementaita, near the Sleeping Warrior. KES 1.5M, KES 300K deposit, balance in 1 year. Call +254 707 666 000.",
    url: "https://hyssopproperties.com/properties/plots-for-sale-in-elementaita-nakuru/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/project/elementaita/hero.jpeg" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function ElementaitaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
