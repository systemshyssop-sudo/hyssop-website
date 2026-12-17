"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import ContactSection from "@/components/ContactSection";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import ContactRequestForm from "@/components/ContactRequestForm";
import { ListingCard, LocationTile } from "@/components/PropertyCards";
import { listings, regions } from "@/app/properties/listings";

/* =========================================================
   HOMEPAGE
   Order: hero → stats strip → featured projects → locations →
   our difference + video → diaspora → Hyssop Foundation (CSR) →
   client stories (videos / Google
   reviews) → awards → contact.
   Project data comes from app/properties/listings.ts, so prices
   here always match /properties.
========================================================== */

const WHATSAPP = "254758555000";
/* Nakuru projects (Elementaita, Tumaini, NCC, Bahati) use the Nakuru office. */
const NAKURU_WHATSAPP = "254758707050";

type SlideLinkData = { label: string; href: string; external?: boolean };

type HeroSlide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  /* Last word(s) of the title shown in green. */
  accent?: string;
  line: string;
  primary: SlideLinkData;
  secondary: SlideLinkData;
};

type ApproachItem = {
  title: string;
  description: string;
};

type TestimonialItem = {
  type: "video" | "image";
  src: string;
  title: string;
  poster?: string;
};

type Award = {
  image: string;
  title: string;
  subtitle: string;
};

const approach: ApproachItem[] = [
  {
    title: "Trust",
    description: "Clear prices, no hidden costs, and straight answers.",
  },
  {
    title: "Flexible payments",
    description: "Deposits from KSh 90,000, with time to clear the balance.",
  },
  {
    title: "Growth",
    description: "Land near highways, towns and new infrastructure.",
  },
  {
    title: "Ownership",
    description: "We handle the paperwork until the title deed is yours.",
  },
];

const testimonials: TestimonialItem[] = [
  {
    type: "video",
    src: "/hyssop/testimonials/1.mp4",
    title: "Client testimonial 1",
  },
  {
    type: "video",
    src: "/hyssop/testimonials/2.mp4",
    poster: "/hyssop/testimonials/poster2.PNG",
    title: "Client testimonial 2",
  },
  {
    type: "video",
    src: "/hyssop/testimonials/3.mp4",
    poster: "/hyssop/testimonials/poster3.png",
    title: "Client testimonial 3",
  },
  {
    type: "video",
    src: "/hyssop/testimonials/4.mp4",
    poster: "/hyssop/testimonials/poster4.PNG",
    title: "Client testimonial 4",
  },
  {
    type: "video",
    src: "/hyssop/testimonials/5.mp4",
    poster: "/hyssop/testimonials/poster5.png",
    title: "Client testimonial 5",
  },
  {
    type: "video",
    src: "/hyssop/testimonials/6.mp4",
    title: "Client testimonial 6",
  },
  {
    type: "video",
    src: "/hyssop/testimonials/7.mp4",
    poster: "/hyssop/testimonials/poster7.PNG",
    title: "Client testimonial 7",
  },
  {
    type: "image",
    src: "/hyssop/testimonials/1.jpg",
    title: "Client ownership moment",
  },
  {
    type: "image",
    src: "/hyssop/testimonials/4.jpg",
    title: "Client title deed moment",
  },
];

const awards: Award[] = [
  {
    image: "/hyssop/awards/1.jpg",
    title: "Top 10 Dependable Real Estate CEO in Kenya",
    subtitle: "Dependable Brands Africa • 2025",
  },
  {
    image: "/hyssop/awards/2.png",
    title: "Best Land-Selling Company, 2nd Runners Up",
    subtitle: "Nation Property Awards • 2025",
  },
  {
    image: "/hyssop/awards/3.png",
    title: "Most Trusted & Reliable Company",
    subtitle: "RESA Awards • 2024",
  },
];

/* One set of slides for mobile AND desktop. */
const heroSlides: HeroSlide[] = [
  {
    image: "/hyssop/hero/03.jpg",
    alt: "Hyssop Properties clients receiving their title deeds",
    eyebrow: "Proof of delivery",
    title: "A Culture of Trust",
    accent: "Trust",
    line: "Prime land for sale in Kenya, with flexible payment plans and ready title deeds.",
    primary: { label: "View properties", href: "/properties" },
    secondary: {
      label: "Explore Nakuru plots",
      href: "/plots-for-sale-in-nakuru-county",
    },
  },
  {
    image: "/hyssop/project/elementaita/hero.jpeg",
    alt: "Elementaita Estate plots touching Lake Elementaita, Nakuru",
    eyebrow: "New · Lake Elementaita",
    title: "Lakeside plots at Elementaita",
    line: "From KSh 1.5M · KSh 300K deposit, balance within 1 year.",
    primary: {
      label: "Book a site visit",
      href: `https://wa.me/${NAKURU_WHATSAPP}?text=${encodeURIComponent(
        "Hello Hyssop Properties, I would like to book a site visit to Elementaita Estate."
      )}`,
      external: true,
    },
    secondary: {
      label: "View the estate",
      href: "/properties/plots-for-sale-in-elementaita-nakuru",
    },
  },
  {
    image: "/hyssop/project/malindi-2/1.jpeg",
    alt: "Hyssop Acres Phase Two quarter-acre plots, Salagate Bypass, Malindi",
    eyebrow: "Malindi · Phase Two",
    title: "Coastal plots in Malindi",
    line: "Quarter-acre plots for KSh 299,000 · KSh 90K deposit, our lowest.",
    primary: {
      label: "View Phase Two",
      href: "/properties/plots-for-sale-in-malindi-phase-2",
    },
    secondary: {
      label: "Book a site visit",
      href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
        "Hello Hyssop Properties, I would like to book a site visit to Hyssop Acres Phase Two, Malindi."
      )}`,
      external: true,
    },
  },
];

/* Figures from the 2026 Website Update Brief (Part 3). */
const stats = [
  { value: 18, suffix: "+", label: "Projects" },
  { value: 9600, suffix: "+", label: "Titles issued" },
  { value: 8600, suffix: "+", label: "Satisfied clients" },
  { value: 9, suffix: "", label: "Awards" },
];

const featuredLinks = [
  "/properties/plots-for-sale-in-elementaita-nakuru",
  "/properties/plots-for-sale-in-tumaini-nakuru",
  "/properties/plots-for-sale-in-malindi-phase-2",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <Navbar />
      <Hero />
      <StatsStrip />
      <FeaturedProperties />
      <Locations />
      <OurApproach />
      <DiasporaStrip />
      <FoundationStrip />
      <Testimonials />
      <GoogleReviewsSection />
      <Awards />
      <ContactRequestForm />
      <ContactSection />
    </main>
  );
}

/* =========================================================
   HERO
========================================================== */

function useAutoplay(length: number, delay = 8000) {
  const [current, setCurrent] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % length);
    }, delay);
  };

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, delay]);

  const goTo = (index: number) => {
    setCurrent(index);
    start();
  };

  return { current, goTo };
}

function SlideLink({
  link,
  className,
}: {
  link: SlideLinkData;
  className: string;
}) {
  return link.external ? (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

function SlideTitle({ slide }: { slide: HeroSlide }) {
  if (!slide.accent || !slide.title.endsWith(slide.accent)) {
    return <>{slide.title}</>;
  }
  return (
    <>
      {slide.title.slice(0, -slide.accent.length)}
      <span className="text-[#8cc63f]">{slide.accent}</span>
    </>
  );
}

/* Mobile and desktop share the slides and the timer.
   Mobile: image first (about 42% of the screen), text below,
   so the headline and button are visible on load.
   Desktop: full-width image, text bottom-left with
   text-shadow only (no overlay, panel or blur). */
const SHADOW_LARGE =
  "0 2px 4px rgba(0,0,0,0.55), 0 4px 22px rgba(0,0,0,0.55)";
const SHADOW_SMALL =
  "0 1px 3px rgba(0,0,0,0.7), 0 2px 12px rgba(0,0,0,0.5)";

function Hero() {
  const { current, goTo } = useAutoplay(heroSlides.length);
  const slide = heroSlides[current];

  const images = (sizesClass: string) =>
    heroSlides.map((item, index) => (
      <div
        key={item.image}
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{ opacity: current === index ? 1 : 0 }}
        aria-hidden={current !== index}
      >
        <Image
          src={item.image}
          alt={item.alt}
          fill
          priority={index === 0}
          quality={90}
          sizes="100vw"
          className={`object-cover ${sizesClass}`}
        />
      </div>
    ));

  const dots = (variant: "light" | "dark") => (
    <div className="flex items-center gap-2">
      {heroSlides.map((item, index) => (
        <button
          key={item.image}
          type="button"
          onClick={() => goTo(index)}
          aria-label={`Show slide ${index + 1}: ${item.title}`}
          className={`h-1.5 rounded-full transition-all lg:h-2 ${
            current === index
              ? "w-6 bg-[#8cc63f] lg:w-10"
              : variant === "light"
                ? "w-1.5 bg-white/70 lg:w-2"
                : "w-1.5 bg-[#0b1f52]/40 lg:w-2"
          }`}
        />
      ))}
    </div>
  );

  return (
    <section aria-roledescription="carousel" className="relative bg-[#0b1f52] text-white">
      {/* MOBILE */}
      <div className="lg:hidden">
        <div className="relative h-[34svh] max-h-[300px] min-h-[220px] w-full overflow-hidden bg-[#e9edf3]">
          {images("object-center")}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {dots("light")}
          </div>
        </div>

        <div className="px-6 pb-6 pt-5">
          <h1 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
            Land for sale in Kenya
          </h1>

          <div aria-live="polite">
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8cc63f]">
              {slide.eyebrow}
            </p>
            <p className="mt-2 line-clamp-2 text-[27px] font-semibold leading-[1.15] tracking-[-0.01em]">
              <SlideTitle slide={slide} />
            </p>
            <p className="mt-2 text-sm leading-6 text-white/75">{slide.line}</p>
          </div>

          <SlideLink
            link={slide.primary}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52]"
          />
        </div>
      </div>

      {/* DESKTOP */}
      <div
        className="relative hidden w-full overflow-hidden lg:block"
        /* Screen height minus navbar (80px) and stats strip (~100px),
           so the stats are always visible on first load. */
        style={{ height: "calc(100svh - 180px)", minHeight: "360px", maxHeight: "600px" }}
      >
        {images("object-center lg:object-[center_45%]")}

        {/* No overlay, panel or blur: text sits directly on the
            photo, bottom-left, readable through text-shadow only. */}
        <p className="absolute left-6 top-6 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0b1f52] shadow-sm">
          {slide.eyebrow}
        </p>

        <div className="absolute inset-x-0 bottom-10">
          <div className="mx-auto max-w-7xl px-10 xl:px-16">
            <div className="max-w-[560px]" aria-live="polite">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/90"
                style={{ textShadow: SHADOW_SMALL }}
              >
                Land for sale in Kenya
              </p>

              <p
                className="mt-3 text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-white"
                style={{ textShadow: SHADOW_LARGE }}
              >
                <SlideTitle slide={slide} />
              </p>

              <p
                className="mt-3 text-[15px] font-medium leading-7 text-white"
                style={{ textShadow: SHADOW_SMALL }}
              >
                {slide.line}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <SlideLink
                  link={slide.primary}
                  className="inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f]"
                />
                <SlideLink
                  link={slide.secondary}
                  className="inline-flex items-center justify-center rounded-full border border-white/80 px-6 py-3 text-sm font-bold text-white shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition hover:bg-white hover:text-[#0b1f52]"
                />
              </div>
            </div>

            <div className="mt-5 pl-1">{dots("light")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   STATS STRIP
   The real numbers are in the server HTML (crawlers and AI
   read 18+, 9,600+, 8,600+, 9). The count-up only runs in the
   browser, once the strip scrolls into view.
========================================================== */

function StatsStrip() {
  return (
    <section
      aria-label="Hyssop in numbers"
      className="border-b border-[#e7edf4] bg-white px-4 py-4 lg:px-16 lg:py-5"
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

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  // Starts at the real number, so server-rendered HTML is correct.
  const [value, setValue] = useState(end);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const from = Math.round(end * 0.6);
        const duration = 1200;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(from + (end - from) * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setValue(end);
    };
  }, [end]);

  return (
    <span ref={ref}>
      {new Intl.NumberFormat("en-US").format(value)}
      {suffix}
    </span>
  );
}

/* =========================================================
   FEATURED PROPERTIES – same card as /properties
========================================================== */

function FeaturedProperties() {
  const featured = featuredLinks
    .map((link) => listings.find((listing) => listing.link === link))
    .filter((listing) => listing !== undefined);

  return (
    <section className="bg-[#f7f9fc] px-6 py-14 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8cc63f]">
              Featured Properties
            </span>

            <h2 className="text-2xl font-semibold tracking-tight text-[#0b1f52] sm:text-4xl">
              Land you can see, priced clearly.
            </h2>
          </div>

          <Link
            href="/properties"
            className="text-sm font-bold text-[#0b1f52] underline underline-offset-4 hover:text-[#7ab62f]"
          >
            View all {listings.length} properties →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing) => (
            <ListingCard key={listing.link} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   LOCATIONS – same tiles as /properties
========================================================== */

function Locations() {
  return (
    <section className="bg-white px-6 py-14 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8cc63f]">
            Browse by location
          </span>

          <h2 className="text-2xl font-semibold tracking-tight text-[#0b1f52] sm:text-4xl">
            Where we sell
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {regions.map((region) => {
            const count = listings.filter(
              (listing) => listing.region === region.key
            ).length;

            return (
              <Link
                key={region.key}
                href={region.href ?? `/properties?location=${region.key}#projects`}
                className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ab62f]"
              >
                <LocationTile
                  name={region.name}
                  image={region.image}
                  count={count}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OurApproach() {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) {
      return;
    }

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoOpen(false);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [videoOpen]);

  return (
    <section className="bg-white px-6 py-14 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div>
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8cc63f]">
            Our Difference
          </span>

          <h2 className="text-2xl font-semibold tracking-tight text-[#0b1f52] sm:text-[2rem] sm:leading-tight">
            Ownership you can see, not just promises.
          </h2>

          <p className="mt-3 text-[15px] leading-7 text-[#61708a]">
            From your first site visit to the day you collect your title deed,
            we keep every step clear and on paper.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {approach.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#e7edf4] bg-[#fbfcfe] px-4 py-3.5"
              >
                <h3 className="text-sm font-semibold text-[#0b1f52]">
                  {item.title}
                </h3>

                <p className="mt-1 text-[13px] leading-5 text-[#61708a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          className="group relative h-[240px] w-full overflow-hidden rounded-[26px] bg-[#eef3f8] text-left shadow-[0_22px_60px_rgba(11,31,82,0.14)] ring-1 ring-black/5 sm:h-[320px] lg:h-[360px]"
          aria-label="Play the title deed issuance event video"
        >
          <Image
            src="/hyssop/thumbnail.jpg"
            alt="Hyssop Properties title deed issuance event"
            fill
            quality={90}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition duration-700 group-hover:scale-[1.04]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061531]/80 via-[#061531]/15 to-transparent" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-xl font-bold text-[#0b1f52] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition duration-300 group-hover:scale-110">
              ▶
            </div>
          </div>

          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8cc63f]">
              Watch the event
            </p>

            <p className="mt-1.5 text-lg font-semibold leading-snug text-white sm:text-xl">
              Our latest title deed issuance, with the clients who own the land.
            </p>
          </div>
        </button>
      </div>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-6"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="absolute -top-10 right-0 text-2xl text-white/70 hover:text-white"
            >
              Close ×
            </button>

            <div className="overflow-hidden rounded-xl bg-black shadow-2xl">
              <video
                controls
                autoPlay
                playsInline
                className="max-h-[70vh] w-full object-contain"
              >
                <source src="/hyssop/Recap.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* =========================================================
   DIASPORA
========================================================== */

function DiasporaStrip() {
  return (
    <section className="px-6 py-6 lg:px-16 lg:py-10">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[26px] bg-[#0b1f52] text-white md:grid-cols-[1.1fr_1fr]">
        <div className="relative h-[220px] md:order-2 md:h-auto md:min-h-[320px]">
          <Image
            src="/hyssop/diaspora/2.jpg"
            alt="Kenyans abroad meeting Hyssop Properties to invest in land at home"
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f52]/50 to-transparent md:bg-gradient-to-r md:from-[#0b1f52] md:via-[#0b1f52]/10 md:to-transparent" />
        </div>

        <div className="flex flex-col justify-center px-6 py-7 sm:px-10 sm:py-10 md:order-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8cc63f]">
            Diaspora
          </p>

          <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            Own land at home while you live abroad.
          </h2>

          <p className="mt-3 max-w-md text-[15px] leading-7 text-white/75">
            We guide you through the plot, the payments and the paperwork from
            wherever you are. We have met clients in London and Dubai, and
            handed over title deeds on the spot.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/diaspora"
              className="inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd14f]"
            >
              Invest from abroad
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                "Hello Hyssop Properties, I live abroad and would like to invest in land in Kenya."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline"
            >
              Talk to us on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   HYSSOP FOUNDATION (CSR)
   Phones: label + heading, then the photo (whole, uncropped),
   then text, highlights and button. Desktop: photo left.
========================================================== */

const foundationHighlights = [
  {
    title: "Community outreach",
    text: "Hot meals and donated clothes for families in need.",
  },
  {
    title: "Heha Na Title",
    text: "A Kangundo Road plot, a house design, funding support and a title deed for the Heha Movers.",
  },
  {
    title: "Dimba Na Hyssop",
    text: "Football that brings the community together.",
  },
  {
    title: "Partnerships",
    text: "Njoro Country Club's 125th anniversary golf day, and Diaspora Engagement Kigali with Promitto and AKR.",
  },
];

function FoundationPhoto({ className }: { className: string }) {
  return (
    <div className={`overflow-hidden rounded-[20px] bg-[#e9edf3] ${className}`}>
      <Image
        src="/hyssop/foundation/charity-heha-na-title-02.webp"
        alt="Hyssop Properties handing over a title deed to the Heha Movers"
        width={1200}
        height={1600}
        sizes="(max-width: 768px) 100vw, 360px"
        className="h-auto w-full"
      />
    </div>
  );
}

function FoundationStrip() {
  return (
    <section className="px-6 py-6 lg:px-16 lg:py-10">
      <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-[26px] border border-[#e6ebf2] bg-white p-6 shadow-[0_16px_40px_rgba(11,31,82,0.05)] sm:p-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-12">
        <FoundationPhoto className="hidden md:block" />

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#4a8c2f]">
            Hyssop Foundation · CSR
          </p>

          <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-[#0b1f52] sm:text-3xl">
            Giving back to the communities we build in.
          </h2>

          {/* Phones: photo straight after the heading */}
          <FoundationPhoto className="mx-auto mt-5 max-w-sm md:hidden" />

          <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#61708a] md:mt-3">
            Through the Hyssop Foundation, our CSR goes beyond land: meals and clothes
            for families, a home of their own for young creators, football for the
            community, and partnerships that bring people together at home and abroad.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {foundationHighlights.map((item) => (
              <li key={item.title} className="border-l-2 border-[#8cc63f] pl-3">
                <p className="text-sm font-bold text-[#0b1f52]">{item.title}</p>
                <p className="mt-0.5 text-[13px] leading-5 text-[#61708a]">{item.text}</p>
              </li>
            ))}
          </ul>

          <Link
            href="/foundation"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd14f]"
          >
            Visit the Hyssop Foundation
          </Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [selectedVideo, setSelectedVideo] =
    useState<TestimonialItem | null>(null);

  return (
    <section className="bg-[#f7f9fc] px-6 py-16 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8cc63f]">
            Success stories
          </span>

          <h2 className="mt-3 text-3xl font-semibold text-[#0b1f52] sm:text-4xl">
            Real clients. Real title deeds.
          </h2>

          <p className="mt-5 text-[#61708a]">
            Hear directly from Hyssop clients and see real ownership moments.
          </p>

        </div>

        <div
          className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={`${item.src}-${index}`}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-[180px] w-full bg-slate-200">
                {item.type === "video" ? (
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(item)}
                    className="relative block h-full w-full overflow-hidden"
                  >
                    {item.poster ? (
                      <Image
                        src={item.poster}
                        alt={item.title}
                        fill
                        className="object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <video
                        src={item.src}
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1f52] shadow-lg transition group-hover:scale-110">
                        ▶
                      </div>
                    </div>
                  </button>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-3 pt-8">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#8cc63f]">
                    {item.type === "video"
                      ? "Video Testimonial"
                      : "Ownership Moment"}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-6"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-10 right-0 text-2xl text-white/70 hover:text-white"
            >
              Close ×
            </button>

            <div className="overflow-hidden rounded-xl bg-black shadow-2xl">
              <video
                controls
                autoPlay
                playsInline
                className="max-h-[70vh] w-full object-contain"
              >
                <source
                  src={selectedVideo.src}
                  type="video/mp4"
                />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Awards() {
  return (
    <section className="bg-[#081942] px-6 py-14 text-white lg:px-16 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#a7d85f]">
              Recognition
            </span>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Awards &amp; recognition
            </h2>

            <p className="mt-2 text-sm text-white/65">
              9 awards from 2022 to 2025, earned through trust and consistency.
            </p>
          </div>

          <Link
            href="/awards"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#8cc63f] px-6 py-2.5 text-sm font-semibold text-[#0b1f52] transition hover:scale-[1.02]"
          >
            View all awards
          </Link>
        </div>

        {/* Phones: swipe sideways. Tablet and up: 3 columns. */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {awards.map((award) => (
            <div
              key={award.title}
              className="w-[78%] shrink-0 snap-start overflow-hidden rounded-[20px] sm:w-auto border border-white/10 bg-white/[0.06] transition hover:-translate-y-1 hover:border-[#8cc63f]/40"
            >
              <div className="relative h-[150px] w-full overflow-hidden sm:h-[160px]">
                <Image
                  src={award.image}
                  alt={award.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="px-5 pb-4 pt-3.5">
                <p className="text-[15px] font-semibold leading-snug text-white">
                  {award.title}
                </p>

                <p className="mt-1 text-xs text-white/60">{award.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
