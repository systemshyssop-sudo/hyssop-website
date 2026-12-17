"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { listings, regions, type Listing, type Region } from "./listings";
import { ListingCard, LocationTile } from "@/components/PropertyCards";
import {
  SoldOutGrid,
  soldOutProjects,
  type County,
} from "@/components/SoldOutProjects";

type Filter = "all" | Region | "under-500k";

const WHATSAPP = "254758555000";
/* Nakuru projects use the Nakuru office number. */
const NAKURU_WHATSAPP = "254758707050";

const filterLabels: Record<Filter, string> = {
  all: "All",
  nakuru: "Nakuru",
  kitengela: "Kitengela",
  konza: "Konza",
  malindi: "Malindi",
  "under-500k": "Under KSh 500K",
};

const filterOrder: Filter[] = [
  "all",
  "nakuru",
  "kitengela",
  "konza",
  "malindi",
  "under-500k",
];

function matches(listing: Listing, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "under-500k") return listing.priceValue < 500000;
  return listing.region === filter;
}

function isFilter(value: string | null): value is Filter {
  return value !== null && (filterOrder as string[]).includes(value);
}

function scrollToId(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function PropertiesExplorer() {
  const [filter, setFilter] = useState<Filter>("all");

  // Deep links: /properties?location=malindi opens the grid filtered.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("location");
    if (isFilter(param)) setFilter(param);
  }, []);

  const visible = useMemo(
    () => listings.filter((listing) => matches(listing, filter)),
    [filter]
  );

  const featured = listings.find((listing) => listing.featured) ?? listings[0];

  function applyFilter(next: Filter, scroll = false) {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("location");
    else url.searchParams.set("location", next);
    url.hash = scroll ? "projects" : url.hash;
    window.history.replaceState(null, "", url);
    if (scroll) scrollToId("projects");
  }

  function seeOthersFor(county: County) {
    applyFilter(county === "nakuru" || county === "kitengela" ? county : "all", true);
  }

  return (
    <>
      {/* =====================================================
          HEADER
      ====================================================== */}
      <section className="px-6 pb-10 pt-14 text-center lg:px-12 lg:pt-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#7ab62f]">
          Hyssop Properties
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Land for Sale in Kenya
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-gray-600">
          Plots in Nakuru, Kitengela, Konza and Malindi with clear prices and
          deposit plans you can see before you visit.
        </p>

        <ul className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#0b1f52]/80">
          <TrustItem>18+ projects</TrustItem>
          <TrustItem>9,600+ titles issued</TrustItem>
          <TrustItem>8,600+ satisfied clients</TrustItem>
        </ul>
      </section>

      {/* =====================================================
          FEATURED — compact, premium
      ====================================================== */}
      <section className="px-6 pb-16 lg:px-12" aria-label="Featured project">
        <FeaturedCard listing={featured} />
      </section>

      {/* =====================================================
          LOCATIONS
      ====================================================== */}
      <section className="px-6 pb-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Browse by location" title="Where we sell" />

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {regions.map((region) => {
              const count = listings.filter(
                (listing) => listing.region === region.key
              ).length;

              const inner = (
                <LocationTile
                  name={region.name}
                  image={region.image}
                  count={count}
                />
              );

              return region.href ? (
                <Link
                  key={region.key}
                  href={region.href}
                  className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ab62f]"
                >
                  {inner}
                </Link>
              ) : (
                <button
                  key={region.key}
                  type="button"
                  onClick={() => applyFilter(region.key, true)}
                  className="block w-full rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ab62f]"
                >
                  {inner}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          ALL PROPERTIES
      ====================================================== */}
      <section
        id="projects"
        className="scroll-mt-[100px] bg-[#f5f8fb] px-6 py-16 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Available now" title="All properties" />

          {/* FILTER CHIPS */}
          <div
            className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
            role="group"
            aria-label="Filter properties"
          >
            {filterOrder.map((key) => {
              const active = filter === key;
              const count = listings.filter((l) => matches(l, key)).length;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => applyFilter(key)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-[#0b1f52] bg-[#0b1f52] text-white"
                      : "border-[#d9e2ec] bg-white text-[#0b1f52] hover:border-[#0b1f52]"
                  }`}
                >
                  {filterLabels[key]}
                  <span
                    className={`ml-1.5 text-xs ${
                      active ? "text-white/60" : "text-[#0b1f52]/45"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* GRID */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((listing) => (
              <ListingCard key={listing.link} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          SOLD OUT — the one home for sold-out projects
      ====================================================== */}
      <section id="sold-out" className="scroll-mt-[100px] px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Track record"
            title="Sold out"
            sub="These projects are fully sold. Tap one to see where it was and what is still available nearby."
          />

          <SoldOutGrid
            projects={soldOutProjects}
            mode="scroll"
            onSeeOthers={seeOthersFor}
          />
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="px-6 pb-20 pt-4 text-center">
        <div className="mx-auto max-w-3xl rounded-[1.75rem] bg-[#0b1f52] px-6 py-12 text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Not sure which plot fits?
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/70">
            Tell us your budget and plans. We will suggest a project and book
            you a free site visit.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#7ab62f] px-7 py-3 text-sm font-semibold text-[#0b1f52] transition hover:bg-[#8cc63f]"
            >
              Chat on WhatsApp
            </a>

            <a
              href="tel:+254758555000"
              className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Call +254 758 555 000
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

/* =========================================================
   PIECES
========================================================== */

function TrustItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-1.5">
      <span className="text-[#7ab62f]" aria-hidden="true">
        ✓
      </span>
      {children}
    </li>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-8 text-center">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7ab62f]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      {sub && (
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-600">
          {sub}
        </p>
      )}
    </div>
  );
}

function FeaturedCard({ listing }: { listing: Listing }) {
  const visitText = `Hello Hyssop Properties, I would like to book a site visit to ${listing.title}.`;

  return (
    <article className="mx-auto grid max-w-5xl overflow-hidden rounded-[1.5rem] bg-[#0b1f52] text-white shadow-[0_18px_50px_-20px_rgba(11,31,82,0.55)] ring-1 ring-[#0b1f52] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Link
        href={listing.link}
        className="relative block h-40 sm:h-56 md:h-auto md:min-h-[240px]"
        aria-label={`View ${listing.title}`}
      >
        <Image
          src={listing.image}
          alt={`${listing.title}, ${listing.location}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 420px"
          quality={90}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0b1f52]/20" />
      </Link>

      <div className="flex flex-col justify-center gap-5 px-5 py-6 sm:px-8 lg:px-10">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8cc63f]">
            <span className="h-px w-6 bg-[#8cc63f]" aria-hidden="true" />
            Featured project
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-[28px]">
            {listing.title}
          </h2>

          <p className="mt-1 text-sm text-white/70">
            {listing.location}
            {listing.highlight ? ` · ${listing.highlight}` : ""}
          </p>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-3">
          <FeaturedStat label="Price" value={listing.price} />
          <FeaturedStat label="Deposit" value={listing.deposit} />
          <FeaturedStat label="Balance" value={listing.balanceTerm ?? "Flexible"} />
        </dl>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`https://wa.me/${listing.region === "nakuru" ? NAKURU_WHATSAPP : WHATSAPP}?text=${encodeURIComponent(visitText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#7ab62f] px-6 py-2.5 text-sm font-semibold text-[#0b1f52] transition hover:bg-[#8cc63f]"
          >
            Book a site visit
          </a>

          <Link
            href={listing.link}
            className="text-sm font-semibold text-white/85 underline-offset-4 transition hover:text-white hover:underline"
          >
            View estate →
          </Link>
        </div>
      </div>
    </article>
  );
}

function FeaturedStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-2 first:pl-0 last:pr-0 sm:px-3">
      <dt className="text-[10px] uppercase tracking-[0.16em] text-white/55">
        {label}
      </dt>
      <dd className="mt-1 whitespace-nowrap text-[13px] font-semibold sm:text-base">{value}</dd>
    </div>
  );
}
