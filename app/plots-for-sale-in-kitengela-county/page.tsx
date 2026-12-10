"use client";

import Image from "next/image";
import Navbar from "@/components/navbar";
import ContactSection from "@/components/ContactSection";
import FeaturedProject, {
  type FeaturedProjectData,
} from "@/components/FeaturedProject";
import { SoldOutNote } from "@/components/SoldOutProjects";

const kitengelaProjects: FeaturedProjectData[] = [
  {
    title: "Lush 4 – Kitengela",
    image: "/hyssop/project/kitengela/kitengela-hero.png",
    location: "Kitengela",
    size: "50 x 100",
    price: "KSh 899,000",
    priceLabel: "Per 50 x 100 plot",
    tag: "Freehold Near Nairobi",
    badge: "Ready Freehold Title Deeds",
    desc: "Lush 4 offers ready freehold title deeds on 50x100 plots 10 minutes from Kitengela Town, next to Tangaza University. Water and electricity are available on site, road access is in place and a paved road is nearby. Earlier phases are sold out and buyers are already living there.",
    note: "Within Nairobi's commuter belt via Namanga Road and Mombasa Road. KSh 200,000 deposit, KSh 699,000 balance within 3 months.",
    link: "/properties/plots-for-sale-in-kitengela",
  },
];

export default function PlotsForSaleInKitengelaPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <Navbar />

      {/* HERO IMAGE ONLY */}
      <section
        className="relative w-full overflow-hidden bg-[#f3f6f9]"
        style={{
          height: "46vh",
          minHeight: "360px",
        }}
      >
        <Image
          src="/hyssop/project/kitengela/kitengela-hero.png"
          alt="Hyssop Properties freehold plots in Kitengela"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center lg:object-[center_45%]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
      </section>

      {/* INTRO */}
      <section className="bg-gradient-to-b from-[#f8fbff] to-white px-6 pb-16 pt-20 text-center lg:px-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#7ab62f]">
          Affordable Land for Sale in
        </p>

        <h1 className="mb-5 text-4xl font-bold sm:text-5xl lg:text-6xl">
          Kitengela
        </h1>

        <p className="mx-auto max-w-2xl leading-7 text-gray-600">
          Kitengela sits on Nairobi's commuter belt along Namanga Road, close
          enough to the city for a daily commute with space to build a family
          home or rentals. Explore Hyssop projects with clear pricing, freehold
          title deeds and a straightforward path from site visit to ownership.
        </p>
      </section>

      {/* KITENGELA PROJECTS */}
      <section id="projects" className="scroll-mt-[100px] px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#7ab62f]">
              Featured Kitengela Projects
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Own freehold land in Kitengela
            </h2>
          </div>

          <div className="space-y-10">
            {kitengelaProjects.map((project) => (
              <FeaturedProject key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* SOLD OUT: one line here; the cards live on /properties#sold-out */}
      <SoldOutNote county="kitengela" />

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <h2 className="mb-4 text-3xl font-bold">Ready to invest in Kitengela?</h2>

        <p className="mb-6 text-gray-600">
          Talk to our team, book a site visit, and get guidance on the right plot
          for your plans.
        </p>

        <a
          href="https://wa.me/254707666000"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="rounded-full bg-[#7ab62f] px-7 py-3 font-semibold text-[#0b1f52] transition hover:scale-105">
            Chat on WhatsApp
          </button>
        </a>
      </section>

      <ContactSection />
    </main>
  );
}
