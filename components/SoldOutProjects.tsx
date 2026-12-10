"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* =========================================================
   SOLD-OUT PROJECTS
   One source of truth for every sold-out card on the site.
   Sold-out projects have ONE home: /properties#sold-out.
   County pages only link there; /past-projects redirects there. Prices from the
   2026 Website Update Brief. Leave lastPrice empty when the
   brief does not give one, so the card never shows a guess.
========================================================== */

export type County = "nakuru" | "kitengela" | "kiambu";

export type SoldOutProject = {
  title: string;
  image: string;
  county: County;
  location: string;
  size?: string;
  sizeLabel?: string;
  lastPrice?: string;
  waitlistLabel?: string;
  details?: string;
  alternative?: string;
};

export const countyInfo: Record<County, { name: string; href: string }> = {
  nakuru: { name: "Nakuru", href: "/plots-for-sale-in-nakuru-county" },
  kitengela: { name: "Kitengela", href: "/plots-for-sale-in-kitengela-county" },
  kiambu: { name: "Kiambu", href: "/properties" },
};

export const soldOutProjects: SoldOutProject[] = [
  {
    title: "Ebenezer Gardens",
    image: "/hyssop/project/sold-out/ebenezer.png",
    county: "nakuru",
    location: "Off Nakuru–Eldoret Highway, Nakuru",
    size: "50 x 100",
    lastPrice: "KSh 779,000",
    details:
      "4 minutes off the Nakuru–Eldoret Highway and 20 minutes from Nakuru CBD, 150 m from Shalom Centre, opposite Simba Cement and Lecturer Residences.",
    alternative:
      "Still looking in Nakuru? Bahati Greens is KSh 449,000 and Tumaini Estate is KSh 1,200,000.",
  },
  {
    title: "Amani Estate",
    image: "/hyssop/sold/amani.png",
    county: "nakuru",
    location: "Nakuru",
  },
  {
    title: "Lanet Oasis Phase 2",
    image: "/hyssop/sold/lanet.png",
    county: "nakuru",
    location: "Lanet, Nakuru",
  },
  {
    title: "Fahari Gardens",
    image: "/hyssop/project/sold-out/fahari.jpeg",
    county: "kitengela",
    location: "Kisaju, Kitengela",
    size: "50 x 100",
    lastPrice: "KSh 899,000",
    details:
      "Between Kitengela and Isinya on the Nairobi–Namanga corridor, near East Africa University and the Islamic University of Kenya.",
    alternative:
      "Still looking in Kitengela? Lush 4 is KSh 899,000 with a KSh 200,000 deposit.",
  },
  {
    title: "Greenzone Apartments",
    image: "/hyssop/sold/greenzone.png",
    county: "kiambu",
    location: "Thindigua Estate, Kiambu Road",
    size: "Luxury apartments",
    sizeLabel: "Type",
    details:
      "Luxury apartments along Kiambu Road in Thindigua Estate, Kiambu. Every unit has been sold.",
    alternative:
      "Want to own near Nairobi? Kitengela Lush 4 is KSh 899,000 with a KSh 200,000 deposit.",
    waitlistLabel: "Ask about our next apartment project",
  },
];

const WHATSAPP = "254707666000";

function waitlistLink(title: string) {
  const text = `Hello Hyssop Properties, ${title} is sold out. Please add me to the waitlist and let me know about similar projects.`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

/* =========================================================
   GRID
   mode="scroll": card CTA smooth-scrolls to #projects on the
   same page (use on a county page).
   mode="link": card CTA opens the county page at #projects
   (use on /past-projects).
   onSeeOthers: optional. When given, the card CTA calls it
   instead (the /properties page uses it to filter its grid
   by county, then scroll to it).
========================================================== */

export function SoldOutGrid({
  projects,
  mode,
  onSeeOthers,
}: {
  projects: SoldOutProject[];
  mode: "scroll" | "link";
  onSeeOthers?: (county: County) => void;
}) {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  const columns =
    projects.length === 1
      ? "max-w-md"
      : projects.length === 2
        ? "max-w-4xl md:grid-cols-2"
        : "max-w-6xl md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`mx-auto grid items-start gap-6 ${columns}`}>
      {projects.map((project) => (
        <SoldOutCard
          key={project.title}
          project={project}
          mode={mode}
          onSeeOthers={onSeeOthers}
          open={openTitle === project.title}
          onToggle={() =>
            setOpenTitle((current) =>
              current === project.title ? null : project.title
            )
          }
        />
      ))}
    </div>
  );
}

function SoldOutCard({
  project,
  mode,
  onSeeOthers,
  open,
  onToggle,
}: {
  project: SoldOutProject;
  mode: "scroll" | "link";
  onSeeOthers?: (county: County) => void;
  open: boolean;
  onToggle: () => void;
}) {
  const county = countyInfo[project.county];
  const panelId = `sold-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  function scrollToProjects() {
    const target = document.getElementById("projects");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#projects");
  }

  const ctaClass =
    "inline-flex items-center justify-center rounded-full bg-[#7ab62f] px-6 py-3 text-sm font-semibold text-[#0b1f52] transition hover:scale-105";

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border bg-white transition-shadow ${
        open ? "shadow-lg" : "hover:shadow-md"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="block w-full cursor-pointer text-left"
      >
        {/* MOBILE: sold label before image */}
        <div className="px-4 pt-4 md:hidden">
          <span className="inline-flex rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
            SOLD OUT
          </span>
        </div>

        <div className="relative h-[220px]">
          <Image
            src={project.image}
            alt={`${project.title}, ${project.location}, sold out by Hyssop Properties`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={90}
            className={`object-cover transition duration-500 ${
              open ? "grayscale-0" : "grayscale group-hover:grayscale-0"
            }`}
          />

          {/* DESKTOP/TABLET: sold label on image */}
          <div className="absolute right-3 top-3 hidden rounded bg-red-500 px-2 py-1 text-xs text-white md:block">
            SOLD OUT
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-4">
          <div>
            <h3 className="text-sm font-semibold text-[#0b1f52]">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-gray-500">{project.location}</p>
          </div>

          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e8eef5] text-[#0b1f52] transition-transform duration-300 ${
              open ? "rotate-45 bg-[#0b1f52] text-white" : ""
            }`}
            aria-hidden="true"
          >
            +
          </span>
        </div>
      </button>

      {/* EXPANDING DETAILS */}
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#e8eef5] px-4 pb-5 pt-4">
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#e8eef5] bg-[#f8fafc] p-3">
                <p className="mb-1 text-xs text-gray-500">
                  {project.sizeLabel ?? "Plot Size"}
                </p>
                <p className="text-sm font-bold text-[#0b1f52]">
                  {project.size ?? "Fully sold"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#e8eef5] bg-[#f8fafc] p-3">
                <p className="mb-1 text-xs text-gray-500">Last Price</p>
                <p className="text-sm font-bold text-[#0b1f52]">
                  {project.lastPrice ?? "Sold out"}
                </p>
              </div>
            </div>

            {project.details && (
              <p className="mb-3 text-sm leading-6 text-gray-600">
                {project.details}
              </p>
            )}

            <p className="mb-5 text-sm leading-6 text-gray-500">
              {project.alternative ??
                `Every plot here has been taken up. See what is still available in ${county.name}.`}
            </p>

            <div className="flex flex-col items-stretch gap-3">
              {onSeeOthers ? (
                <button
                  type="button"
                  onClick={() => onSeeOthers(project.county)}
                  className={ctaClass}
                >
                  {project.county === "kiambu"
                    ? "See projects still available"
                    : `See other projects in ${county.name}`}
                </button>
              ) : mode === "scroll" ? (
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className={ctaClass}
                >
                  See other projects in {county.name}
                </button>
              ) : (
                <Link href={`${county.href}#projects`} className={ctaClass}>
                  See other projects in {county.name}
                </Link>
              )}

              <a
                href={waitlistLink(project.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm font-semibold text-[#0b1f52] underline underline-offset-4 hover:text-[#7ab62f]"
              >
                {project.waitlistLabel ?? "Join Phase 2 waitlist"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   NOTE (county pages)
   A single line that names the sold-out projects in this
   county and links to their one home on /properties.
========================================================== */

export function SoldOutNote({ county }: { county: County }) {
  const names = soldOutProjects
    .filter((p) => p.county === county)
    .map((p) => p.title);
  if (names.length === 0) return null;

  const list =
    names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

  return (
    <section className="px-6 pb-4 lg:px-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 rounded-2xl border border-[#e8eef5] bg-[#f8fafc] px-6 py-5 text-center sm:flex-row sm:text-left">
        <p className="text-sm leading-6 text-gray-600">
          <span className="font-semibold text-[#0b1f52]">{list}</span>{" "}
          {names.length === 1 ? "is" : "are"} sold out. The projects above are
          still available.
        </p>

        <Link
          href="/properties#sold-out"
          className="shrink-0 text-sm font-semibold text-[#0b1f52] underline underline-offset-4 hover:text-[#7ab62f]"
        >
          See sold-out projects
        </Link>
      </div>
    </section>
  );
}
