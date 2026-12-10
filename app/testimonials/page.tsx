import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import ContactRequestForm from "@/components/ContactRequestForm";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatbotWidget from "@/components/ChatbotWidget";
import { ClientVideos, OwnershipGallery } from "./TestimonialsClient";

/* =========================================================
   TESTIMONIALS
   Hero (image-first on mobile) → proof strip → client video
   stories → title deed gallery with lightbox → Google reviews
   → CTA → shared contact block.
========================================================== */

const siteUrl = "https://hyssopproperties.com";
const title = "Client Testimonials & Title Deeds | Hyssop Properties";
const description =
  "Real Hyssop Properties clients receiving their title deeds. Video stories, title deed ceremonies and Google reviews from 8,600+ land buyers in Kenya and the diaspora.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/testimonials/` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/testimonials/`,
    siteName: "Hyssop Properties",
    images: [{ url: `${siteUrl}/hyssop/03.jpg` }],
    locale: "en_KE",
    type: "website",
  },
};

const HERO_IMAGE = "/hyssop/03.jpg";

const proof = [
  { value: "9,600+", label: "Title deeds issued" },
  { value: "8,600+", label: "Clients served" },
  { value: "18+", label: "Projects" },
  { value: "9", label: "Industry awards" },
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <Navbar />
      <Hero />
      <ProofStrip />

      {/* CLIENT VOICES */}
      <section className="bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Client voices"
            title="Hear it from the people who own the land."
            text="First-time buyers and diaspora clients on buying land with Hyssop, completing the paperwork and receiving their title deeds."
          />
          <ClientVideos />
        </div>
      </section>

      {/* OWNERSHIP MOMENTS */}
      <section
        id="title-deeds"
        className="scroll-mt-24 bg-[#f7f9fc] px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Ownership moments"
            title="Title deeds, handovers and completed journeys."
            text="Every photo is a client who trusted the process, completed a purchase and left with proof of ownership."
          />
          <OwnershipGallery />
        </div>
      </section>

      <GoogleReviewsSection />

      {/* CTA */}
      <section className="px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#0b1f52] px-7 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8cc63f]/15 blur-3xl"
          />
          <div className="relative max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8cc63f]">
              Your turn
            </p>
            <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.01em] lg:text-4xl">
              The next title deed handed over could be yours.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70 lg:text-base lg:leading-7">
              Value-added plots with water and electricity, flexible payment
              plans and support from first site visit to title deed.
            </p>
          </div>
          <div className="relative mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-7 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f]"
            >
              View properties
            </Link>
            <a
              href="https://wa.me/254707666000?text=Hello%20Hyssop%20Properties%2C%20I%20would%20like%20to%20book%20a%20site%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52]"
            >
              Book a site visit
            </a>
          </div>
        </div>
      </section>

      <ContactRequestForm />
      <ContactSection />
      <FloatingWhatsApp />
      <ChatbotWidget />
    </main>
  );
}

/* =========================================================
   HERO
   Mobile: image first (about 42% of the screen), navy panel
   below with a small premium H1.
   Desktop: full-width image with the text over it.
========================================================== */

function Hero() {
  const image = (sizes: string) => (
    <Image
      src={HERO_IMAGE}
      alt="Hyssop Properties title deed ceremony in Kenya"
      fill
      priority
      quality={90}
      sizes={sizes}
      className="object-cover object-[center_35%]"
    />
  );

  return (
    <section className="relative bg-[#0b1f52] text-white">
      {/* MOBILE */}
      <div className="lg:hidden">
        <div className="relative h-[42svh] max-h-[360px] min-h-[250px] w-full overflow-hidden bg-[#e9edf3]">
          {image("100vw")}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f52]/70 via-transparent to-transparent" />
        </div>

        <div className="px-6 pb-8 pt-6">
          <h1 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
            Client Testimonials · Hyssop Properties
          </h1>
          <p className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.015em]">
            Real clients.
            <span className="block">
              Real <span className="text-[#8cc63f]">ownership</span>.
            </span>
          </p>
          <p className="mt-3 text-sm leading-6 text-white/75">
            A record of promises kept: title deed ceremonies, handovers and the
            clients behind them.
          </p>
          <a
            href="#title-deeds"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52]"
          >
            See title deed moments
          </a>
        </div>
      </div>

      {/* DESKTOP */}
      <div
        className="relative hidden w-full overflow-hidden lg:block"
        style={{ height: "62vh", minHeight: "480px" }}
      >
        {image("100vw")}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061531]/85 via-[#061531]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061531]/70 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-14">
          <div className="mx-auto max-w-7xl px-12">
            <div className="max-w-2xl">
              <h1 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                <span className="h-px w-10 bg-[#8cc63f]" aria-hidden="true" />
                Client Testimonials · Hyssop Properties
              </h1>
              <p
                className="mt-5 text-[3.4rem] font-semibold leading-[1.04] tracking-[-0.03em]"
                style={{ textShadow: "0 4px 24px rgba(0,0,0,0.5)" }}
              >
                Real clients.
                <span className="block">
                  Real <span className="text-[#8cc63f]">ownership</span>.
                </span>
              </p>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/80">
                A record of promises kept: title deed ceremonies, handovers and
                the clients behind them.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <a
                  href="#title-deeds"
                  className="inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-7 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f]"
                >
                  See title deed moments
                </a>
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52]"
                >
                  View properties
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofStrip() {
  return (
    <section className="border-b border-[#e7edf4] bg-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 px-6 sm:px-8 lg:grid-cols-4 lg:px-12">
        {proof.map((item, i) => (
          <div
            key={item.label}
            className={`py-6 text-center lg:py-8 ${
              i % 2 === 1 ? "border-l border-[#e7edf4]" : ""
            } ${i >= 2 ? "border-t border-[#e7edf4] lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l" : ""
            }`}
          >
            <dd className="text-[26px] font-semibold tracking-tight text-[#0b1f52] lg:text-[32px]">
              {item.value}
            </dd>
            <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#65728a]">
              {item.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="mb-10 max-w-2xl lg:mb-12">
      <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6aa931]">
        <span className="h-px w-8 bg-[#8cc63f]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.015em] text-[#0b1f52] lg:text-[2.4rem]">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-7 text-[#5d6a84]">{text}</p>
    </div>
  );
}
