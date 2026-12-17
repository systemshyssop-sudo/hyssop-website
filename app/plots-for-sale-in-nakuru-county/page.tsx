"use client";

import Image from "next/image";
import Navbar from "@/components/navbar";
import ContactSection from "@/components/ContactSection";
import FeaturedProject, {
  type FeaturedProjectData,
} from "@/components/FeaturedProject";
import { SoldOutNote } from "@/components/SoldOutProjects";

const nakuruProjects: FeaturedProjectData[] = [
  {
    title: "Elementaita Estate – Lake Elementaita",
    image: "/hyssop/project/elementaita/hero.jpeg",
    location: "Kikopey, Nakuru",
    size: "50 x 100",
    price: "KSh 1,500,000",
    priceLabel: "Per 50 x 100 plot",
    tag: "Lakeside Land",
    badge: "Touching Lake Elementaita",
    desc: "Lakeside land at Kikopey, after Gilgil and before Nakuru town, 2 minutes from the Nairobi–Nakuru highway. The plots touch Lake Elementaita, near the Sleeping Warrior.",
    note: "A 5-minute drive to Heaven's Gate (Prayer Mountain). KSh 300,000 deposit, balance within 1 year.",
    link: "/properties/plots-for-sale-in-elementaita-nakuru",
  },
  {
    title: "Tumaini Estate – Nakuru",
    image: "/hyssop/gallery-1.png",
    location: "Nakuru",
    size: "50 x 100",
    price: "KSh 1,200,000",
    priceLabel: "Per 50 x 100 plot",
    tag: "Premium Gated Investment",
    badge: "Ready Title Deeds",
    desc: "Tumaini Estate gives you a gated 50x100 plot in Nakuru with ready title deeds, water and electricity, graded internal roads and beaconed boundaries. Houses are already going up, so you buy into a neighbourhood that is being lived in.",
    note: "On the Nakuru–Njoro corridor, minutes from the CBD. KSh 500,000 deposit, KSh 700,000 balance within 3 months.",
    link: "/properties/plots-for-sale-in-tumaini-nakuru",
  },
  {
    title: "NCC (Ngata Commercial Centre)",
    image: "/hyssop/ncc/3.png",
    location: "Ngata, Nakuru",
    size: "50 x 100",
    price: "KSh 2,000,000",
    priceLabel: "Per 50 x 100 plot",
    tag: "Commercial + Residential",
    badge: "Ready Title Deeds",
    desc: "Commercial and residential land at Ngata, the gateway to Nakuru, near the CBD and the Nakuru–Eldoret Highway. Ready title deeds, with water and electricity available.",
    note: "Positioned for business growth and development. KSh 500,000 deposit, KSh 1,500,000 balance within 3 months.",
    link: "/plots-for-sale-in-nakuru",
  },
  {
    title: "Bahati Greens – Nakuru",
    image: "/hyssop/bahatika.png",
    location: "Bahati, Nakuru",
    size: "50 x 100",
    price: "KSh 449,000",
    priceLabel: "Per 50 x 100 plot",
    tag: "Lifestyle + Agribusiness",
    badge: "Affordable Land Investment",
    desc: "Affordable land in Nakuru for buyers looking for a practical entry into Nakuru property ownership. The project is ideal for land banking, future home plans, small-scale farming, or long-term investment.",
    note: "About 3 km past Bahati Police Station, 20 to 25 minutes from Nakuru CBD. KSh 150,000 deposit, KSh 299,000 balance within 6 months, with free daily site visits.",
    link: "/properties/plots-for-sale-in-bahati-nakuru",
  },
];

export default function PlotsForSaleInNakuruPage() {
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
          src="/hyssop/nakuru-hero.jpg"
          alt="Hyssop Properties land projects in Nakuru"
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
          Nakuru
        </h1>

        <p className="mx-auto max-w-2xl leading-7 text-gray-600">
          Nakuru continues to attract families, investors, and land buyers looking
          for space, accessibility, and long-term value. Explore Hyssop projects
          with clear pricing, guided ownership support, and a straightforward path
          from site visit to title deed.
        </p>
      </section>

      {/* NAKURU PROJECTS */}
      <section id="projects" className="scroll-mt-[100px] px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#7ab62f]">
              Featured Nakuru Projects
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Secure your place in Nakuru’s growth story
            </h2>
          </div>

          <div className="space-y-10">
            {nakuruProjects.map((project) => (
              <FeaturedProject key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* SOLD OUT: one line here; the cards live on /properties#sold-out */}
      <SoldOutNote county="nakuru" />

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <h2 className="mb-4 text-3xl font-bold">Ready to invest in Nakuru?</h2>

        <p className="mb-6 text-gray-600">
          Talk to our team, book a site visit, and get guidance on the right plot
          for your plans.
        </p>

        <a
          href="https://wa.me/254758707050"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="rounded-full bg-[#7ab62f] px-7 py-3 font-semibold text-[#0b1f52] transition hover:scale-105">
            Chat on WhatsApp
          </button>
        </a>
      </section>

      <ContactSection whatsappNumber="254758707050" phoneNumber="254758707050" />
    </main>
  );
}
