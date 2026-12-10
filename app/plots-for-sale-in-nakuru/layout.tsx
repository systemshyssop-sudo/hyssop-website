import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Plots in Ngata Nakuru | NCC 50x100 Ft KES 2M" },
  description:
    "50x100 plots at Ngata Commercial Centre, Nakuru, near the CBD and the Nakuru–Eldoret Highway. Ready title deeds, water, electricity. KES 2M, KES 500K deposit.",
  alternates: {
    canonical: "https://hyssopproperties.com/plots-for-sale-in-nakuru/",
  },
  openGraph: {
    title: "Plots in Ngata Nakuru | NCC 50x100 Ft KES 2M",
    description:
      "50x100 plots at Ngata Commercial Centre, Nakuru, near the CBD and the Nakuru–Eldoret Highway. Ready title deeds, water, electricity. KES 2M, KES 500K deposit.",
    url: "https://hyssopproperties.com/plots-for-sale-in-nakuru/",
    siteName: "Hyssop Properties",
    images: [{ url: "https://hyssopproperties.com/hyssop/ncc/1.png" }],
    locale: "en_KE",
    type: "website",
  },
};

export default function NccLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
