import type { Metadata } from "next";
import Image from "next/image";
import ContactRequestForm from "@/components/ContactRequestForm";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatbotWidget from "@/components/ChatbotWidget";
import Navbar from "@/components/navbar";

/* =========================================================
   AWARDS – per Part 3 of the 2026 Website Update Brief.
   • Awards shown by year only, newest first.
   • Every award states its exact placement where one exists.
   • 9 documented awards. Partnerships, sponsorships and the
     Nakuru Entrepreneur Awards speaking slot are listed
     separately and are never called awards.
   • Award schema (schema.org "award") for search engines and
     AI assistants.
========================================================== */

const siteUrl = "https://hyssopproperties.com";
const title = "Hyssop Properties Awards | Trusted Land Company in Kenya";
const description =
  "Hyssop Properties awards from Nation Property Awards, RESA, Dependable Brands Africa, Pacesetters and NaBLA. 9,600+ titles issued, 8,600+ clients.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/awards/` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/awards/`,
    siteName: "Hyssop Properties",
    images: [{ url: `${siteUrl}/hyssop/awards/hero1.png` }],
    locale: "en_KE",
    type: "website",
  },
};

const COMPANY = "Hyssop Properties Ltd";
const CEO = "Naftali (Naff) Mwangi, CEO";

type Award = {
  year: number;
  name: string;
  placement?: string;
  recipient: typeof COMPANY | typeof CEO;
  awardedBy: string;
  img?: string;
  desc: string;
};

const awards: Award[] = [
  {
    year: 2025,
    name: "Top 10 Dependable Real Estate CEO in Kenya",
    placement: "Named in the Top 10",
    recipient: CEO,
    awardedBy: "Dependable Brands Africa",
    img: "1.jpg",
    desc: "A certificate of excellence presented on stage, recognising the CEO's leadership in building a land company grounded in trust, transparency and consistent delivery.",
  },
  {
    year: 2025,
    name: "Best Land-Selling Company",
    placement: "2nd runners up",
    recipient: COMPANY,
    awardedBy: "Top Properties Awards / Nation Property Awards, Nation Media Group",
    img: "2.png",
    desc: "A trophy and certificate received on stage, with an acceptance speech on a culture of trust, transparency, ethical conduct and client-first service.",
  },
  {
    year: 2024,
    name: "Most Trusted & Reliable Company",
    recipient: COMPANY,
    awardedBy: "Real Estate Staging Awards (RESA)",
    img: "3.png",
    desc: "Recognition for secure transactions, clear processes and dependable outcomes for clients buying land in Kenya.",
  },
  {
    year: 2024,
    name: "Most Credible Land-Selling Company of the Year",
    recipient: COMPANY,
    awardedBy: "Dependable Brands Africa",
    img: "4.jpg",
    desc: "Recognition for transparency, verified ownership and land that clients can buy with confidence.",
  },
  {
    year: 2024,
    name: "Top 5 Most Dependable Real Estate CEOs in Kenya",
    placement: "Named in the Top 5",
    recipient: CEO,
    awardedBy: "Dependable Brands Africa",
    img: "5.jpg",
    desc: "Recognition for leadership that drives growth while keeping a strong commitment to ethics and client satisfaction.",
  },
  {
    year: 2024,
    name: "Top 30 Real Estate CEOs in Kenya",
    placement: "Listed No. 14",
    recipient: CEO,
    awardedBy: "Valuable Brands Kenya",
    desc: "The CEO was listed at number 14 among the top 30 real estate CEOs in Kenya.",
  },
  {
    year: 2023,
    name: "Affordable Homes & Land Investments",
    placement: "Winner",
    recipient: COMPANY,
    awardedBy: "Pacesetters Awards Eastern Africa, Jubilant Stewards of Africa (JSA)",
    img: "6.png",
    desc: "Judged on economic and social impact through a public vote and a panel of judges, for making land ownership more accessible.",
  },
  {
    year: 2022,
    name: "Company of the Year, Beyond Real Estate Performance",
    placement: "Winner",
    recipient: COMPANY,
    awardedBy: "National Business Leadership Awards (NaBLA)",
    img: "07.png",
    desc: "The Standard reports that Hyssop and its CEO won both the company and CEO titles at the 2022 National Business Leadership Awards.",
  },
  {
    year: 2022,
    name: "CEO of the Year",
    placement: "Winner",
    recipient: CEO,
    awardedBy: "National Business Leadership Awards (NaBLA)",
    desc: "Awarded to Naftali (Naff) Mwangi at the 2022 National Business Leadership Awards, alongside the Company of the Year title.",
  },
];

const notAwards = [
  {
    label: "Invited speaker",
    year: "2026",
    name: "Nakuru Entrepreneur Awards 2026",
    detail:
      "CEO Naftali Mwangi was an invited speaker on 27 November 2026 at the Rift Valley Sports Club, Nakuru. Theme: Business Leadership for Sustainable Development.",
  },
  {
    label: "Partnership",
    year: "2021",
    name: "Nation Golf Series",
    org: "Nation Media Group",
    img: "10.png",
    detail:
      "A partnership with the Nation Golf Series, bringing together professionals, investors and communities.",
  },
  {
    label: "Sponsorship",
    year: "2025",
    name: "Kamba Festival",
    img: "8.png",
    detail:
      "Sponsorship of the Kamba Festival, supporting culture, identity and the traditions that bring people together.",
  },
  {
    label: "Contribution",
    name: "Kiambu Golf Club Centenary",
    img: "9.png",
    detail:
      "A contribution to the Kiambu Golf Club Centenary celebrations, supporting community engagement and shared experiences.",
  },
];

const awardingBodies = [
  "Nation Media Group",
  "RESA",
  "Dependable Brands Africa",
  "Valuable Brands Kenya",
  "Pacesetters Awards",
  "NaBLA",
];

const years = Array.from(new Set(awards.map((a) => a.year))).sort(
  (a, b) => b - a
);

function awardText(a: Award) {
  return `${a.name}${a.placement ? ` (${a.placement})` : ""} – ${a.awardedBy}, ${a.year}`;
}

const awardsJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Hyssop Properties",
    legalName: COMPANY,
    url: siteUrl,
    award: awards.filter((a) => a.recipient === COMPANY).map(awardText),
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Naftali Mwangi",
    alternateName: "Naff Mwangi",
    jobTitle: "CEO",
    worksFor: { "@id": `${siteUrl}/#organization` },
    award: awards.filter((a) => a.recipient === CEO).map(awardText),
  },
];

export default function AwardsPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] text-[#0b1f52]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(awardsJsonLd) }}
      />

      <Navbar />

      {/* HERO
          Mobile: image first (about 42% of the screen), navy panel
          below with a small premium H1, same as the homepage.
          Desktop: navy split hero, framed photo on the right. */}
      <section className="relative overflow-hidden bg-[#0b1f52] text-white">
        {/* MOBILE */}
        <div className="lg:hidden">
          <div className="relative h-[34svh] max-h-[300px] min-h-[220px] w-full overflow-hidden bg-[#e9edf3]">
            <Image
              src="/hyssop/awards/hero1.png"
              alt="Hyssop Properties receiving an award in Kenya"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="px-6 pb-6 pt-5">
            <h1 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
              Awards and Recognition · Hyssop Properties
            </h1>
            <p className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.015em]">
              Built on trust.
              <span className="block">
                Recognized for <span className="text-[#8cc63f]">excellence</span>.
              </span>
            </p>
            <p className="mt-3 text-sm leading-6 text-white/75">
              9 awards from 2022 to 2025, each listed with its year, placement
              and awarding body.
            </p>
            <HeroStats />
          </div>
        </div>

        {/* DESKTOP */}
        <div className="relative hidden lg:block">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#8cc63f]/10 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_1.05fr] items-center gap-14 px-12 py-9">
            <div className="max-w-xl">
              <h1 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">
                <span className="h-px w-10 bg-[#8cc63f]" aria-hidden="true" />
                Awards and Recognition · Hyssop Properties
              </h1>

              <p className="mt-4 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.03em]">
                Built on trust.
                <span className="block text-white/90">
                  Recognized for{" "}
                  <span className="text-[#8cc63f]">excellence</span>.
                </span>
              </p>

              <p className="mt-4 max-w-md text-[15px] leading-6 text-white/70">
                9 awards from 2022 to 2025, each listed below with its year,
                placement and awarding body.
              </p>

              <HeroStats />

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#awards-by-year"
                  className="inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-7 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f]"
                >
                  See every award
                </a>
                <a
                  href="/properties"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52]"
                >
                  View properties
                </a>
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-[28px] border border-[#8cc63f]/40"
              />
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[28px] bg-[#13295f] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                <Image
                  src="/hyssop/awards/hero1.png"
                  alt="Hyssop Properties receiving an award in Kenya"
                  fill
                  priority
                  quality={95}
                  sizes="55vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="absolute -bottom-6 left-8 max-w-[300px] rounded-2xl bg-white px-5 py-4 text-[#0b1f52] shadow-[0_18px_44px_rgba(6,21,49,0.3)]">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6aa931]">
                  Latest · 2025
                </p>
                <p className="mt-1 text-sm font-bold leading-snug">
                  Best Land-Selling Company, 2nd runners up
                </p>
                <p className="mt-0.5 text-xs text-[#65728a]">
                  Nation Property Awards, Nation Media Group
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RECOGNIZED BY */}
        <div className="border-t border-white/10 bg-[#081a45]">
          <div className="mx-auto max-w-7xl px-6 py-5 lg:px-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Recognized by
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-white/80">
              {awardingBodies.map((body) => (
                <li key={body}>
                  {body}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* YEAR JUMP LINKS */}
      <nav
        aria-label="Awards by year"
        className="sticky top-[80px] z-30 border-b border-[#e7edf4] bg-white/95 backdrop-blur lg:top-[80px]"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-6 py-3 sm:px-8 lg:px-12">
          <span className="mr-2 shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#65728a]">
            Jump to
          </span>
          {years.map((year) => (
            <a
              key={year}
              href={`#awards-${year}`}
              className="shrink-0 rounded-full border border-[#e1e6ee] px-4 py-1.5 text-sm font-semibold text-[#0b1f52] transition hover:border-[#8cc63f] hover:bg-[#f1f8e8]"
            >
              {year}
            </a>
          ))}
        </div>
      </nav>

      {/* AWARDS BY YEAR */}
      <section
        id="awards-by-year"
        className="scroll-mt-32 px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6aa931]">
              Awards by year
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0b1f52]">
              Every award, with its exact placement
            </h2>
          </div>

          <div className="space-y-14">
            {years.map((year) => {
              const yearAwards = awards.filter((a) => a.year === year);

              return (
                <div key={year} id={`awards-${year}`} className="scroll-mt-40">
                  <div className="mb-6 flex items-baseline gap-4 border-b border-[#e2e8ef] pb-3">
                    <h3 className="text-3xl font-bold tracking-tight">{year}</h3>
                    <p className="text-sm text-[#65728a]">
                      {yearAwards.length}{" "}
                      {yearAwards.length === 1 ? "award" : "awards"}
                    </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {yearAwards.map((award) => (
                      <AwardCard key={award.name} award={award} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOT AWARDS */}
      <section className="bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6aa931]">
              Beyond real estate
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0b1f52]">
              Partnerships, sponsorships and speaking
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-[#61708a]">
              These are community engagements, not awards, and they are not
              counted in the 9 awards above.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {notAwards.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-[22px] border border-[#e2e8ef] bg-[#fbfcfe] shadow-[0_12px_34px_rgba(11,31,82,0.06)]"
              >
                {item.img ? (
                  <div className="relative h-[170px] overflow-hidden bg-[#eef2f6]">
                    <Image
                      src={`/hyssop/awards/${item.img}`}
                      alt={`${item.name}, Hyssop Properties ${item.label.toLowerCase()}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-[170px] items-center justify-center bg-[#0b1f52] px-6 text-center text-sm font-semibold text-white/85">
                    {item.name}
                  </div>
                )}

                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#6aa931]">
                    {item.label}
                    {item.year ? ` · ${item.year}` : ""}
                  </p>

                  <h3 className="mt-2 text-base font-bold leading-snug">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-[13px] leading-6 text-[#65728a]">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SHARED CONTACT BLOCK (same as homepage) */}
      <ContactRequestForm />
      <ContactSection />
      <FloatingWhatsApp />
      <ChatbotWidget />
    </main>
  );
}

function HeroStats() {
  const stats = [
    { value: "9", label: "Awards" },
    { value: "9,600+", label: "Titles issued" },
    { value: "8,600+", label: "Clients" },
  ];

  return (
    <dl className="mt-5 grid max-w-md grid-cols-3 divide-x divide-white/15 border-y border-white/15 lg:mt-6">
      {stats.map((stat) => (
        <div key={stat.label} className="px-3 py-3 first:pl-0 lg:py-3">
          <dd className="text-2xl font-semibold tracking-tight text-white lg:text-[1.75rem]">
            {stat.value}
          </dd>
          <dt className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-white/55">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

function AwardCard({ award }: { award: Award }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-[#e2e8ef] bg-white shadow-[0_14px_40px_rgba(11,31,82,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(11,31,82,0.11)]">
      <div className="relative h-[210px] overflow-hidden bg-[#eef2f6]">
        {award.img ? (
          <Image
            src={`/hyssop/awards/${award.img}`}
            alt={`${award.name}, ${award.year}, ${award.awardedBy}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1f52] to-[#1a3578] px-6 text-center text-white">
            <span className="text-3xl" aria-hidden="true">
              🏆
            </span>
            <span className="mt-3 text-sm font-semibold text-white/85">
              {award.awardedBy}
            </span>
          </div>
        )}

        {award.placement && (
          <span className="absolute left-4 top-4 rounded-full bg-[#8cc63f] px-3 py-1 text-[11px] font-bold text-[#0b1f52] shadow-sm">
            {award.placement}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#6aa931]">
          {award.awardedBy}
        </p>

        <h4 className="mt-3 text-lg font-bold leading-snug text-[#0b1f52]">
          {award.name}
        </h4>

        <p className="mt-1 text-xs font-semibold text-[#0b1f52]/60">
          {award.recipient} · {award.year}
        </p>

        <p className="mt-3 text-[14px] leading-6 text-[#65728a]">
          {award.desc}
        </p>
      </div>
    </article>
  );
}
