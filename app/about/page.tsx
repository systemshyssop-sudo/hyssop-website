import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaAward,
  FaBullseye,
  FaEye,
  FaFileSignature,
  FaFutbol,
  FaGift,
  FaGlobe,
  FaHandHoldingHeart,
  FaHouseChimney,
  FaLocationDot,
  FaMapLocationDot,
  FaQuoteLeft,
  FaBookOpen,
  FaChildren,
} from "react-icons/fa6";
import Navbar from "@/components/navbar";
import ContactRequestForm from "@/components/ContactRequestForm";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatbotWidget from "@/components/ChatbotWidget";
import CountUp from "./CountUp";

/* =========================================================
   /about — "About Us", one page, no tabs.
   Order: hero → stats → who we are → CEO → mission & vision →
   why Hyssop (linked) → title deeds → foundation → contact.
   Old links (?tab=about, ?tab=team) load this same page;
   ?tab=careers is redirected to /careers in next.config.ts.
   Server component: real numbers and copy are in the HTML.
   Facts come from the 2026 Website Update Brief.
========================================================== */

const siteUrl = "https://hyssopproperties.com";
const title = "About Us | Award-Winning Land Company in Kenya | Hyssop Properties";
const description =
  "Hyssop Properties helps Kenyans at home and abroad own land with confidence: 18+ projects, 9,600+ title deeds issued, 8,600+ clients and 9 industry awards.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/about/` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/about/`,
    siteName: "Hyssop Properties",
    images: [{ url: `${siteUrl}/hyssop/team.png` }],
    locale: "en_KE",
    type: "website",
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${siteUrl}/about/`,
  name: "About Hyssop Properties",
  mainEntity: {
    "@type": "RealEstateAgent",
    name: "Hyssop Properties",
    url: siteUrl,
    telephone: "+254707666000",
    areaServed: "Kenya",
    founder: {
      "@type": "Person",
      name: "Naftaly Mwangi",
      jobTitle: "Founder & Chief Executive Officer",
    },
  },
};

const WHATSAPP = "254707666000";

const stats = [
  { value: 18, suffix: "+", label: "Projects" },
  { value: 9600, suffix: "+", label: "Titles issued" },
  { value: 8600, suffix: "+", label: "Satisfied clients" },
  { value: 9, suffix: "", label: "Awards" },
];

const locations = [
  { label: "Nakuru", href: "/plots-for-sale-in-nakuru-county" },
  { label: "Kitengela", href: "/plots-for-sale-in-kitengela-county" },
  { label: "Konza", href: "/properties/plots-for-sale-in-machakos" },
  { label: "Malindi", href: "/properties?location=malindi#projects" },
];

type Highlight = {
  icon: IconType;
  index: string;
  title: string;
  text: string;
  cta: string;
  href: string;
};

const highlights: Highlight[] = [
  {
    icon: FaAward,
    index: "01",
    title: "Award-winning real estate expertise in Kenya",
    text: "9 industry awards, including Top 10 Dependable Real Estate CEO in Kenya.",
    cta: "See our awards",
    href: "/awards",
  },
  {
    icon: FaGlobe,
    index: "02",
    title: "Trusted by local and diaspora land buyers",
    text: "Clients across Kenya and abroad, with title deeds handed over as far as London.",
    cta: "Buying from abroad",
    href: "/diaspora",
  },
  {
    icon: FaFileSignature,
    index: "03",
    title: "Ready title deeds and guided ownership support",
    text: "9,600+ titles issued. Hear it from the clients who now hold theirs.",
    cta: "Read client stories",
    href: "/testimonials",
  },
  {
    icon: FaMapLocationDot,
    index: "04",
    title: "Verified land projects in high-growth locations",
    text: "Nakuru, Kitengela, Konza and Malindi, near highways, towns and new infrastructure.",
    cta: "View properties",
    href: "/properties",
  },
];

const titlePhotos = [
  { src: "/hyssop/testimonials/1.png", caption: "Title deed handover" },
  { src: "/hyssop/testimonials/2.png", caption: "Ownership, made official" },
  { src: "/hyssop/testimonials/3.png", caption: "Another family, another title" },
];

const titleProof = [
  { figure: "9,600+", text: "title deeds issued to date" },
  { figure: "315", text: "titles issued at one event in Sobea, Nakuru (March 2024)" },
  { figure: "On the spot", text: "titles handed over to diaspora clients in London" },
];

type Initiative = {
  icon: IconType;
  title: string;
  meta: string;
  text: string;
};

/* From Part 2 of the 2026 brief. Donation numbers are left out
   until the brief's "confirm before publishing" items are cleared. */
const initiatives: Initiative[] = [
  {
    icon: FaChildren,
    title: "Emmanuel Children's Home",
    meta: "Ngata, Nakuru · July 2026",
    text: "Flour, diapers, food and essentials for children aged 5 to 18, with worship and cake.",
  },
  {
    icon: FaGift,
    title: "Christmas giving",
    meta: "Nakuru",
    text: "Christmas packages, mattresses and warm meals for a children's home and the community.",
  },
  {
    icon: FaBookOpen,
    title: "Back 2 School",
    meta: "Hyssop10 Initiative · next edition 2 Jan 2027",
    text: "Books, stationery and a learning workshop, with backpacks, pens and books for students next.",
  },
  {
    icon: FaHouseChimney,
    title: "Heha Na Title",
    meta: "With the NAFMWANGI Foundation",
    text: "A quarter-acre plot in Malindi, a house design, funding support and a title for Heha Movers.",
  },
  {
    icon: FaFutbol,
    title: "Dimba Na Hyssop",
    meta: "Dog Section Ground, Nakuru · July 2026",
    text: "A community football tournament for 8 local teams.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Navbar />
      <Hero />
      <StatsStrip />
      <WhoWeAre />
      <Leadership />
      <MissionVision />
      <WhyHyssop />
      <TitleDeeds />
      <Foundation />
      <ContactRequestForm />
      <div id="contact">
        <ContactSection />
      </div>
      <FloatingWhatsApp />
      <ChatbotWidget />
    </main>
  );
}

/* Small green eyebrow used above every section heading. */
function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
        light ? "text-[#8cc63f]" : "text-[#4a8c2f]"
      }`}
    >
      <span className="h-px w-8 bg-current" aria-hidden />
      {children}
    </p>
  );
}

/* =========================================================
   HERO
   Mobile: image first (about 42% of the screen), navy text
   panel below with a small premium H1.
   Desktop: full-width image with the text over it.
========================================================== */

function Hero() {
  const image = (position: string) => (
    <Image
      src="/hyssop/team.png"
      alt="The Hyssop Properties team"
      fill
      priority
      quality={90}
      sizes="100vw"
      className={`object-cover ${position}`}
    />
  );

  return (
    <section className="relative bg-[#0b1f52] text-white">
      {/* MOBILE */}
      <div className="lg:hidden">
        <div className="relative h-[42svh] max-h-[360px] min-h-[250px] w-full overflow-hidden bg-[#e9edf3]">
          {image("object-[center_30%]")}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f52]/60 via-transparent to-transparent" />
        </div>

        <div className="px-6 pb-7 pt-6">
          <h1 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
            About Us · Hyssop Properties
          </h1>
          <p className="mt-3 text-[27px] font-semibold leading-[1.15] tracking-[-0.01em]">
            A culture of <span className="text-[#8cc63f]">trust</span>, built over a decade.
          </p>
          <p className="mt-2 text-sm leading-6 text-white/75">
            Helping Kenyans at home and abroad own land, from first inquiry to title deed.
          </p>
          <Link
            href="/properties"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52]"
          >
            View properties
          </Link>
        </div>
      </div>

      {/* DESKTOP */}
      <div
        className="relative hidden w-full overflow-hidden lg:block"
        style={{ height: "58vh", minHeight: "440px" }}
      >
        {image("object-[center_30%]")}

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

        <p className="absolute left-6 top-6 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0b1f52] shadow-sm">
          About Us
        </p>

        <div className="absolute inset-x-0 bottom-12">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                About Us · Hyssop Properties
              </p>
              <p
                className="mt-3 text-5xl font-black leading-tight lg:text-[3.2rem]"
                style={{ textShadow: "0 4px 24px rgba(0,0,0,0.75)" }}
              >
                A culture of <span className="text-[#8cc63f]">trust</span>,
                <br />
                built over a decade.
              </p>
              <p
                className="mt-4 max-w-xl text-base leading-8 text-white/85"
                style={{ textShadow: "0 3px 18px rgba(0,0,0,0.65)" }}
              >
                Helping Kenyans at home and abroad own land, from first inquiry to title deed.
              </p>
              <div className="mt-7 flex items-center gap-3">
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-8 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:scale-[1.03]"
                >
                  View properties
                </Link>
                <a
                  href="#leadership"
                  className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52]"
                >
                  Meet our CEO
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   STATS – identical to the homepage strip
========================================================== */

function StatsStrip() {
  return (
    <section
      aria-label="Hyssop in numbers"
      className="border-b border-[#e7edf4] bg-white px-4 py-6 lg:px-16 lg:py-8"
    >
      <dl className="mx-auto grid max-w-5xl grid-cols-4 divide-x divide-[#e7edf4]">
        {stats.map((stat) => (
          <div key={stat.label} className="px-1 text-center sm:px-4">
            <dd className="text-xl font-semibold tracking-tight text-[#0b1f52] sm:text-3xl">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </dd>
            <dt className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6c7b94] sm:text-xs sm:tracking-[0.15em]">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* =========================================================
   WHO WE ARE – statement left, detail right (stacks on mobile)
   Absorbs "10+ years" and "end-to-end support".
========================================================== */

function WhoWeAre() {
  const proof = [
    { value: "10+", label: "Years" },
    { value: "2 → 36", label: "Team" },
    { value: "1", label: "Dedicated partner per buyer" },
  ];

  return (
    <section className="bg-[#f6f8fb] px-6 py-14 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-5 font-serif text-[26px] leading-[1.2] tracking-[-0.01em] text-[#0b1f52] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            An award-winning land company helping Kenyans at home and abroad{" "}
            <span className="italic text-[#4a8c2f]">own land with confidence.</span>
          </h2>

          {/* Proof points: not repeats of the stats strip above. */}
          <dl className="mt-8 grid grid-cols-3 divide-x divide-[#dfe6ef] border-y border-[#dfe6ef] py-5 lg:mt-10">
            {proof.map((item) => (
              <div key={item.label} className="px-3 first:pl-0 sm:px-5">
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-serif text-2xl leading-none text-[#0b1f52] sm:text-3xl">
                  {item.value}
                </dd>
                <dd className="mt-2 text-[10px] font-semibold uppercase leading-4 tracking-[0.16em] text-[#6c7b94] sm:text-[11px]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-[#e3e9f1] bg-white p-6 shadow-[0_24px_48px_-28px_rgba(11,31,82,0.28)] sm:p-8 lg:p-10">
          <div className="space-y-4">
            <p className="text-base leading-7 text-[#0b1f52] lg:text-lg lg:leading-8">
              For <strong className="font-semibold">over 10 years</strong>, Hyssop
              Properties has guided buyers through{" "}
              <strong className="font-semibold">every step from inquiry to ownership</strong>
              : site visits, documentation, flexible payment plans, title deed processing
              and support after the sale. Every buyer has a dedicated Client Success
              Partner along the way.
            </p>
            <p className="text-[15px] leading-7 text-[#41506b] lg:text-base lg:leading-8">
              We choose land for real growth, close to highways, towns and new
              infrastructure. What began with 2 employees is now a team of 36, built on
              clear prices, verified ownership and straight answers.
            </p>
          </div>

          <div className="mt-7 border-t border-[#e3e9f1] pt-6">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6c7b94]">
              <FaLocationDot className="h-3 w-3 text-[#4a8c2f]" aria-hidden />
              Where we sell
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {locations.map((place) => {
                const className =
                  "inline-flex items-center rounded-full border border-[#d5deea] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#0b1f52] transition hover:border-[#8cc63f] hover:bg-[#f4f9ee] hover:text-[#4a8c2f]";
                return place.href.includes("?") ? (
                  /* Plain <a> so /properties re-reads its filter. */
                  <a key={place.label} href={place.href} className={className}>
                    {place.label}
                  </a>
                ) : (
                  <Link key={place.label} href={place.href} className={className}>
                    {place.label}
                  </Link>
                );
              })}
              <Link
                href="/properties"
                className="inline-flex items-center gap-1.5 px-1 py-1.5 text-[13px] font-semibold text-[#4a8c2f] transition hover:text-[#0b1f52]"
              >
                and many other parts of Kenya
                <FaArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   LEADERSHIP – CEO, third section after hero/stats/intro
========================================================== */

function Leadership() {
  return (
    <section
      id="leadership"
      className="scroll-mt-24 bg-white px-6 py-14 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Leadership</Eyebrow>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0b1f52] lg:text-4xl">
          Meet our Founder &amp; CEO
        </h2>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[320px_1fr] lg:gap-14">
          {/* Portrait */}
          <div className="mx-auto w-full max-w-[280px] lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#e9edf3] shadow-[0_24px_60px_-28px_rgba(11,31,82,0.45)]">
              <Image
                src="/hyssop/leadership/11.png"
                alt="Naftaly Mwangi, Founder and CEO of Hyssop Properties"
                fill
                sizes="(max-width: 1024px) 280px, 320px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1f52]/90 via-[#0b1f52]/40 to-transparent p-5 pt-16 text-white">
                <p className="text-xl font-bold leading-tight">Naftaly Mwangi</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#8cc63f]">
                  Founder &amp; CEO
                </p>
              </div>
            </div>

            <Link
              href="/awards"
              className="mt-4 flex items-center gap-3 rounded-2xl border border-[#e7edf4] bg-[#f6f8fb] px-4 py-3 text-sm transition hover:border-[#8cc63f]"
            >
              <FaAward className="shrink-0 text-lg text-[#4a8c2f]" aria-hidden />
              <span className="font-semibold leading-snug text-[#0b1f52]">
                Top 10 Dependable Real Estate CEO in Kenya
                <span className="block text-xs font-medium text-[#6c7b94]">
                  Dependable Brands Africa · 2025
                </span>
              </span>
            </Link>
          </div>

          {/* Story */}
          <div>
            <div className="space-y-5 text-[15px] leading-7 text-[#41506b] lg:text-base lg:leading-8">
              <p>
                Naftaly is a respected thought leader and business trainer, known in the
                real estate market across Kenya, Africa and beyond. With nearly two
                decades of hands-on experience, he has become a trusted voice on land
                ownership, investment and long-term wealth creation.
              </p>
              <p>
                He has trained and inspired many people in marketing, investment and land
                ownership, helping individuals and families make informed decisions and
                build a more secure financial future.
              </p>
              <p>
                Through visionary leadership, strong market insight and a deep commitment
                to integrity, he continues to shape Hyssop into a brand that stands for
                trust, progress and real value for every client.
              </p>
            </div>

            <figure className="relative mt-8 overflow-hidden rounded-3xl bg-[#0b1f52] p-7 text-white lg:mt-10 lg:p-10">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-[#8cc63f]" aria-hidden />
              <FaQuoteLeft className="text-2xl text-[#8cc63f]" aria-hidden />
              <blockquote className="mt-4 font-serif text-xl leading-relaxed lg:text-[1.75rem] lg:leading-[1.45]">
                I believe in land investment as a long-term asset, and I&apos;m building
                a way for you to own it.
              </blockquote>
              <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Naftaly Mwangi · Founder &amp; CEO
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MISSION & VISION – navy, two glass cards
========================================================== */

function MissionVision() {
  const items = [
    {
      icon: FaBullseye,
      index: "01",
      label: "Our Mission",
      text: "To deliver transparent real estate solutions that help individuals, families and investors own land with confidence, build long-term value and create lasting financial security.",
    },
    {
      icon: FaEye,
      index: "02",
      label: "Our Vision",
      text: "To become Africa's most trusted real estate brand by consistently offering verified land opportunities, clear documentation and high-quality property investments.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0b1f52] px-6 py-14 text-white lg:px-16 lg:py-24">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#8cc63f]/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl">
        <Eyebrow light>What drives us</Eyebrow>
        <h2 className="mt-4 text-2xl font-bold tracking-tight lg:text-4xl">
          Mission &amp; Vision
        </h2>

        <div className="mt-8 grid gap-5 lg:mt-12 lg:grid-cols-2 lg:gap-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm lg:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8cc63f] text-[#0b1f52]">
                  <item.icon aria-hidden />
                </span>
                <span className="font-serif text-4xl text-white/15 lg:text-5xl">
                  {item.index}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold lg:text-2xl">{item.label}</h3>
              <p className="mt-3 text-[15px] leading-7 text-white/75 lg:text-base lg:leading-8">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   WHY HYSSOP – four premium linked cards
   Mobile: 2 per row, compact. Desktop: 4 across.
========================================================== */

function WhyHyssop() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="px-2 sm:px-0">
          <Eyebrow>Why Hyssop</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-2xl font-bold tracking-tight text-[#0b1f52] lg:text-4xl">
            Four reasons buyers choose us
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {highlights.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#e7edf4] bg-gradient-to-b from-white to-[#f6f8fb] p-4 shadow-[0_18px_40px_-30px_rgba(11,31,82,0.5)] transition duration-300 hover:-translate-y-1 hover:border-[#8cc63f]/60 hover:shadow-[0_28px_60px_-30px_rgba(11,31,82,0.55)] sm:p-6 lg:p-7"
            >
              {/* Green line that grows on hover */}
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#8cc63f] transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden
              />

              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0b1f52] text-[#8cc63f] transition group-hover:bg-[#8cc63f] group-hover:text-[#0b1f52] lg:h-12 lg:w-12">
                  <item.icon className="text-base lg:text-lg" aria-hidden />
                </span>
                <span className="font-serif text-2xl text-[#0b1f52]/10 lg:text-4xl">
                  {item.index}
                </span>
              </div>

              <h3 className="mt-4 text-[13px] font-bold leading-snug text-[#0b1f52] sm:text-base lg:mt-6 lg:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 hidden text-sm leading-6 text-[#5b6a84] sm:block">
                {item.text}
              </p>

              <span className="mt-auto flex items-center gap-2 pt-4 text-[12px] font-bold text-[#4a8c2f] sm:text-sm lg:pt-6">
                {item.cta}
                <FaArrowRight
                  className="text-[10px] transition-transform group-hover:translate-x-1 sm:text-xs"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   REAL CLIENTS. REAL TITLE DEEDS.
   Mobile: swipeable photo row. Desktop: 3-up grid.
========================================================== */

function TitleDeeds() {
  return (
    <section className="bg-[#f6f8fb] py-14 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-16 xl:px-0">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>Proof of delivery</Eyebrow>
            <h2 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-[#0b1f52] lg:text-[2.75rem]">
              Real Clients. <span className="text-[#4a8c2f]">Real Title Deeds.</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#5b6a84] lg:text-base">
              Thousands of clients in Kenya and the diaspora have bought verified land
              through Hyssop and now hold their title deeds.
            </p>
          </div>
          <Link
            href="/testimonials"
            className="hidden items-center gap-2 rounded-full bg-[#0b1f52] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#8cc63f] hover:text-[#0b1f52] lg:inline-flex"
          >
            View more success stories <FaArrowRight className="text-xs" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Photos */}
      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:mx-auto lg:mt-12 lg:grid lg:max-w-6xl lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-16 xl:px-0 [&::-webkit-scrollbar]:hidden">
        {titlePhotos.map((photo) => (
          <figure
            key={photo.src}
            className="group relative h-[300px] w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-[#e9edf3] sm:w-[46%] lg:h-[340px] lg:w-auto"
          >
            <Image
              src={photo.src}
              alt="Hyssop Properties client receiving a title deed"
              fill
              sizes="(max-width: 1024px) 78vw, 33vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f52]/85 via-[#0b1f52]/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8cc63f] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0b1f52]">
                <FaFileSignature aria-hidden /> Title issued
              </span>
              <p className="mt-2 text-lg font-semibold">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Proof line */}
      <div className="mx-auto mt-8 max-w-6xl px-6 lg:mt-12 lg:px-16 xl:px-0">
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-[#e7edf4] bg-[#e7edf4] sm:grid-cols-3">
          {titleProof.map((item) => (
            <div key={item.text} className="bg-white px-6 py-5">
              <dt className="sr-only">{item.text}</dt>
              <dd>
                <span className="block text-2xl font-bold tracking-tight text-[#0b1f52]">
                  {item.figure}
                </span>
                <span className="mt-1 block text-sm leading-6 text-[#5b6a84]">
                  {item.text}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href="/testimonials"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0b1f52] px-7 py-3.5 text-sm font-bold text-white lg:hidden"
        >
          View more success stories <FaArrowRight className="text-xs" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/* =========================================================
   HYSSOP FOUNDATION – community first
========================================================== */

function Foundation() {
  return (
    <section className="relative overflow-hidden bg-[#0b1f52] px-6 py-14 text-white lg:px-16 lg:py-24">
      <div
        className="pointer-events-none absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#8cc63f]/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow light>Hyssop Foundation</Eyebrow>
          <h2 className="mt-4 font-serif text-[28px] leading-[1.2] lg:text-[2.75rem] lg:leading-[1.15]">
            Community <span className="italic text-[#8cc63f]">first.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-white/75 lg:text-base lg:leading-8">
            The Hyssop Foundation is the charitable arm of Hyssop Properties. We give
            back where we work, with children&apos;s homes, students, families and local
            sport in Nakuru and beyond.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/foundation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8cc63f] px-7 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:scale-[1.03]"
            >
              <FaHandHoldingHeart aria-hidden /> Visit the Foundation
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                "Hello Hyssop Properties, I would like to support or partner with the Hyssop Foundation."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52]"
            >
              Partner with us
            </a>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
          {initiatives.map((item, index) => (
            <li
              key={item.title}
              className={`rounded-3xl border border-white/10 bg-white/[0.06] p-5 lg:p-6 ${
                index === initiatives.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8cc63f]/15 text-[#8cc63f]">
                  <item.icon aria-hidden />
                </span>
                <div>
                  <h3 className="font-bold leading-tight">{item.title}</h3>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                    {item.meta}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/75">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
