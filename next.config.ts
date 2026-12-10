import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // About is one page now. Old ?tab=about / ?tab=team links just
        // load /about; the retired careers tab goes to /careers.
        source: "/about",
        has: [{ type: "query", key: "tab", value: "careers" }],
        destination: "/careers",
        permanent: true,
      },
      {
        // Sold-out projects now live in one place: the bottom of /properties.
        source: "/past-projects",
        destination: "/properties#sold-out",
        permanent: true,
      },
      {
        source: "/properties/lush4",
        destination: "/properties/plots-for-sale-in-kitengela",
        permanent: true,
      },
      {
        source: "/properties/konza",
        destination: "/properties/plots-for-sale-in-machakos",
        permanent: true,
      },
      {
        source: "/properties/tumaini",
        destination: "/properties/plots-for-sale-in-tumaini-nakuru",
        permanent: true,
      },
      {
        source: "/properties/bahati",
        destination: "/properties/plots-for-sale-in-bahati-nakuru",
        permanent: true,
      },
      {
        source: "/properties/kitengela",
        destination: "/properties/plots-for-sale-in-kitengela",
        permanent: true,
      },
      {
        source: "/properties/machakos",
        destination: "/properties/plots-for-sale-in-machakos",
        permanent: true,
      },
      {
        source: "/properties/malindi",
        destination: "/properties/plots-for-sale-in-malindi",
        permanent: true,
      },
      {
        source: "/properties/malindi-phase-2",
        destination: "/properties/plots-for-sale-in-malindi-phase-2",
        permanent: true,
      },
      {
        source: "/properties/elementaita",
        destination: "/properties/plots-for-sale-in-elementaita-nakuru",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
