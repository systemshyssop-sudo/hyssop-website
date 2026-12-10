/* =========================================================
   AVAILABLE PROJECTS — data for the /properties hub.
   Prices from the 2026 Website Update Brief (Elementaita per
   the confirmed override). Edit here; the page, filters,
   location counts and structured data all read this list.
========================================================== */

export type Region = "nakuru" | "kitengela" | "konza" | "malindi";

export type Listing = {
  title: string;
  location: string;
  region: Region;
  image: string;
  badge: string;
  blurb: string;
  size: string;
  price: string;
  priceValue: number;
  deposit: string;
  link: string;
  featured?: boolean;
  /* Used by the featured card only. */
  highlight?: string;
  balanceTerm?: string;
};

export const listings: Listing[] = [
  {
    title: "Elementaita Estate",
    location: "Kikopey, Lake Elementaita",
    region: "nakuru",
    image: "/hyssop/project/elementaita/hero.jpeg",
    badge: "Featured",
    blurb:
      "Plots touching Lake Elementaita near the Sleeping Warrior, 2 minutes from the Nairobi–Nakuru highway. Balance within 1 year.",
    size: "50 x 100",
    price: "KSh 1,500,000",
    priceValue: 1500000,
    deposit: "KSh 300,000",
    link: "/properties/plots-for-sale-in-elementaita-nakuru",
    featured: true,
    highlight: "Touching the lake",
    balanceTerm: "Up to 1 year",
  },
  {
    title: "Tumaini Estate",
    location: "Nakuru–Njoro corridor, Nakuru",
    region: "nakuru",
    image: "/hyssop/gallery-1.png",
    badge: "Ready Title Deeds",
    blurb:
      "A gated estate with water and electricity, graded internal roads and houses already going up. Balance within 3 months.",
    size: "50 x 100",
    price: "KSh 1,200,000",
    priceValue: 1200000,
    deposit: "KSh 500,000",
    link: "/properties/plots-for-sale-in-tumaini-nakuru",
  },
  {
    title: "NCC (Ngata Commercial Centre)",
    location: "Ngata, Nakuru",
    region: "nakuru",
    image: "/hyssop/ncc/3.png",
    badge: "Commercial + Residential",
    blurb:
      "Commercial and residential land at the gateway to Nakuru, near the Nakuru–Eldoret Highway. Balance within 3 months.",
    size: "50 x 100",
    price: "KSh 2,000,000",
    priceValue: 2000000,
    deposit: "KSh 500,000",
    link: "/plots-for-sale-in-nakuru",
  },
  {
    title: "Bahati Greens",
    location: "Bahati, Nakuru",
    region: "nakuru",
    image: "/hyssop/bahatika.png",
    badge: "Lifestyle + Agribusiness",
    blurb:
      "About 3 km past Bahati Police Station, among corn and wheat fields. Balance within 6 months, free daily site visits.",
    size: "50 x 100",
    price: "KSh 449,000",
    priceValue: 449000,
    deposit: "KSh 150,000",
    link: "/properties/plots-for-sale-in-bahati-nakuru",
  },
  {
    title: "Kitengela Lush 4",
    location: "Kitengela, Kajiado",
    region: "kitengela",
    image: "/hyssop/project/kitengela/kitengela-hero.png",
    badge: "Freehold Near Nairobi",
    blurb:
      "Freehold plots 10 minutes from Kitengela Town, next to Tangaza University. Balance within 3 months.",
    size: "50 x 100",
    price: "KSh 899,000",
    priceValue: 899000,
    deposit: "KSh 200,000",
    link: "/properties/plots-for-sale-in-kitengela",
  },
  {
    title: "Konza Ridge",
    location: "Opposite Konza Technopolis, Machakos",
    region: "konza",
    image: "/hyssop/konza1.png",
    badge: "Growth Corridor",
    blurb:
      "Directly opposite Konza Technopolis, 2.5 km off the Mombasa–Nairobi Highway. Balance within 6 months.",
    size: "50 x 100",
    price: "KSh 499,000",
    priceValue: 499000,
    deposit: "KSh 150,000",
    link: "/properties/plots-for-sale-in-machakos",
  },
  {
    title: "Hyssop Acres Phase Two",
    location: "Salagate Bypass, Malindi",
    region: "malindi",
    image: "/hyssop/project/malindi-2/1.jpeg",
    badge: "Lowest Deposit",
    blurb:
      "Quarter-acre plots near Malindi Airport and the beach. Balance within 3 months, free site visits every Friday.",
    size: "1/4 Acre",
    price: "KSh 299,000",
    priceValue: 299000,
    deposit: "KSh 90,000",
    link: "/properties/plots-for-sale-in-malindi-phase-2",
  },
  {
    title: "Hyssop Acres Phase One",
    location: "Salagate Bypass, Malindi",
    region: "malindi",
    image: "/hyssop/location.jpg",
    badge: "Full Acre",
    blurb:
      "A full acre 400 m from tarmac, with ready title deeds and electricity on site. Balance within 3 months.",
    size: "1 Acre",
    price: "KSh 400,000",
    priceValue: 400000,
    deposit: "KSh 100,000",
    link: "/properties/plots-for-sale-in-malindi",
  },
];

/* Location tiles. href = a real page when one exists (good for
   SEO and for people who want the full county story); Malindi
   has no county page yet, so its tile filters the grid instead. */
export const regions: {
  key: Region;
  name: string;
  image: string;
  href?: string;
}[] = [
  {
    key: "nakuru",
    name: "Nakuru",
    image: "/hyssop/nakuru-hero.jpg",
    href: "/plots-for-sale-in-nakuru-county",
  },
  {
    key: "kitengela",
    name: "Kitengela",
    image: "/hyssop/project/kitengela/kitengela-hero.png",
    href: "/plots-for-sale-in-kitengela-county",
  },
  {
    key: "konza",
    name: "Konza",
    image: "/hyssop/konza1.png",
    href: "/properties/plots-for-sale-in-machakos",
  },
  {
    key: "malindi",
    name: "Malindi",
    image: "/hyssop/project/malindi-2/1.jpeg",
  },
];
