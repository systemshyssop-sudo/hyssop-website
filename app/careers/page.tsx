import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Mail,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/navbar";
import ContactRequestForm from "@/components/ContactRequestForm";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatbotWidget from "@/components/ChatbotWidget";

/* =========================================================
   CAREERS
   Hero (image-first on mobile) → culture → open positions
   (Digital Marketing Strategist first, then Relationship
   Manager) → how to apply → shared contact block.
   Roles live in the `jobs` array: edit dates or add a role
   there and the hero summary updates with it.
========================================================== */

const siteUrl = "https://hyssopproperties.com";
const title = "Careers at Hyssop Properties | Jobs in Real Estate, Nairobi";
const description =
  "Join Hyssop Properties in Nairobi. Open roles: Digital Marketing Strategist (closes 31 December 2026) and Relationship Manager (rolling applications).";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/careers/` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/careers/`,
    siteName: "Hyssop Properties",
    images: [{ url: `${siteUrl}/hyssop/team.png` }],
    locale: "en_KE",
    type: "website",
  },
};

const HR_EMAIL = "hr@hyssop.co.ke";

type Job = {
  id: string;
  title: string;
  category: string;
  location: string;
  /* ISO date for schema; leave out for rolling roles. */
  closesOn?: string;
  closesLabel: string;
  lead: string;
  intro: string;
  responsibilities?: string[];
  qualifications: string[];
  closingLine: string;
};

const jobs: Job[] = [
  {
    id: "digital-marketing-strategist",
    title: "Digital Marketing Strategist",
    category: "Marketing",
    location: "Nairobi",
    closesOn: "2026-12-31",
    closesLabel: "Closes 31 December 2026",
    lead: "Are you a creative, data-driven marketer with a passion for generating leads and driving business growth?",
    intro:
      "Hyssop Properties Ltd seeks an experienced Digital Marketing Strategist to drive brand visibility, generate quality leads, and support business growth.",
    qualifications: [
      "Bachelor’s degree in Marketing, Communications, Business, or a related field.",
      "At least 2 years’ experience in digital marketing.",
      "Proficient in Google Ads, Meta Ads, SEO, website management, and social media marketing.",
      "Familiar with Google Analytics, CRM systems, AI marketing tools, and marketing automation.",
      "Strong analytical, communication, and project management skills.",
      "Real estate marketing experience is an added advantage.",
    ],
    closingLine:
      "If you’re innovative, results-driven, and passionate about digital marketing, we’d love to hear from you.",
  },
  {
    id: "relationship-manager",
    title: "Relationship Manager",
    category: "Sales",
    location: "Nairobi",
    closesLabel: "Open until filled · Rolling applications",
    lead: "Ambitious, customer-focused and driven by results?",
    intro:
      "Hyssop Properties Ltd is seeking ambitious, customer-focused Relationship Managers to join our growing sales team.",
    responsibilities: [
      "Generate and convert qualified leads into sales.",
      "Build and maintain strong customer relationships.",
      "Conduct property presentations and site visits.",
      "Guide clients through the sales process from enquiry to completion.",
      "Achieve monthly sales targets while delivering exceptional customer service.",
    ],
    qualifications: [
      "Diploma or Bachelor’s degree in Business, Marketing, Sales, or a related field.",
      "Minimum of 2 years’ experience in sales, customer relationship management, or business development.",
      "Excellent communication, negotiation, and interpersonal skills.",
      "Self-driven, target-oriented, and customer-focused.",
      "Experience in real estate or property sales is an added advantage.",
    ],
    closingLine:
      "If you’re passionate about sales, relationship building, and delivering results, we’d love to hear from you.",
  },
];

const values = [
  {
    title: "Growth",
    text: "Room to learn, take on more and build a career, not just a job.",
  },
  {
    title: "Ownership",
    text: "Clear goals and the trust to own your work from start to finish.",
  },
  {
    title: "Performance",
    text: "Ambition is rewarded. Results and client experience come first.",
  },
];

const steps = [
  { title: "Email your CV and cover letter", text: HR_EMAIL },
  { title: "Use the role as the subject", text: "e.g. “Relationship Manager Application”" },
  { title: "Hear back from HR", text: "Only shortlisted candidates will be contacted." },
];

const mailto = (job: Job) =>
  `mailto:${HR_EMAIL}?subject=${encodeURIComponent(`${job.title} Application`)}`;

const jobsJsonLd = jobs.map((job) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: job.title,
  description: [job.intro, ...(job.responsibilities ?? []), ...job.qualifications].join(" "),
  datePosted: "2026-12-03",
  ...(job.closesOn ? { validThrough: `${job.closesOn}T23:59:59+03:00` } : {}),
  hiringOrganization: {
    "@type": "Organization",
    name: "Hyssop Properties",
    sameAs: siteUrl,
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
  },
  url: `${siteUrl}/careers/#${job.id}`,
}));

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#0b1f52]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobsJsonLd) }}
      />
      <Navbar />
      <Hero />
      <Culture />

      {/* OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-24 bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Current opportunities</Eyebrow>
              <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.015em] lg:text-[2.4rem]">
                Open positions
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-[#5d6a84]">
                Send your CV and cover letter directly to our HR team.
              </p>
            </div>

            {/* Role jump links */}
            <div className="flex flex-wrap gap-2">
              {jobs.map((job) => (
                <a
                  key={job.id}
                  href={`#${job.id}`}
                  className="rounded-full border border-[#e1e6ee] px-4 py-2 text-sm font-semibold transition hover:border-[#8cc63f] hover:bg-[#f1f8e8]"
                >
                  {job.title}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:space-y-10">
            {jobs.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO APPLY */}
      <section className="px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>How to apply</Eyebrow>
          <ol className="mt-6 grid gap-4 md:grid-cols-3 md:gap-6">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-[20px] border border-[#e2e8ef] bg-white p-6 shadow-[0_10px_30px_rgba(11,31,82,0.05)]"
              >
                <span className="text-sm font-semibold text-[#6aa931]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-base font-semibold">{step.title}</p>
                <p className="mt-1 break-words text-sm leading-6 text-[#65728a]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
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
   Mobile: team photo first (about 42% of the screen), navy
   panel below with a small premium H1.
   Desktop: navy split hero, framed team photo with the open
   roles card pinned to it.
========================================================== */

function Hero() {
  const photo = (sizes: string) => (
    <Image
      src="/hyssop/team.png"
      alt="The Hyssop Properties team"
      fill
      priority
      quality={90}
      sizes={sizes}
      className="object-cover object-[center_30%]"
    />
  );

  return (
    <section className="relative overflow-hidden bg-[#0b1f52] text-white">
      {/* MOBILE */}
      <div className="lg:hidden">
        <div className="relative h-[42svh] max-h-[360px] min-h-[250px] w-full overflow-hidden bg-[#e9edf3]">
          {photo("100vw")}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f52]/70 via-transparent to-transparent" />
        </div>

        <div className="px-6 pb-8 pt-6">
          <h1 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
            Careers · Hyssop Properties
          </h1>
          <p className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.015em]">
            We&apos;re hiring.
            <span className="block">
              Build your next <span className="text-[#8cc63f]">chapter</span>.
            </span>
          </p>
          <p className="mt-3 text-sm leading-6 text-white/75">
            Join a team shaped by trust, ambition and performance.
          </p>
          <RolesSummary />
          <a
            href="#open-positions"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#8cc63f] px-6 py-3 text-sm font-bold text-[#0b1f52]"
          >
            View open positions
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="relative hidden lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#8cc63f]/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_1.05fr] items-center gap-16 px-12 py-20">
          <div className="max-w-xl">
            <h1 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">
              <span className="h-px w-10 bg-[#8cc63f]" aria-hidden="true" />
              Careers · Hyssop Properties
            </h1>
            <p className="mt-6 text-[3.4rem] font-semibold leading-[1.04] tracking-[-0.03em]">
              We&apos;re hiring.
              <span className="block text-white/90">
                Build your next{" "}
                <span className="text-[#8cc63f]">chapter</span>.
              </span>
            </p>
            <p className="mt-6 max-w-md text-base leading-7 text-white/70">
              Join a team shaped by trust, ambition, performance, and a shared
              commitment to delivering exceptional experiences for our clients.
            </p>
            <a
              href="#open-positions"
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-[#8cc63f] px-7 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f]"
            >
              View open positions
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="relative pb-10">
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-[calc(100%-2.5rem)] w-full rounded-[28px] border border-[#8cc63f]/40"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#13295f] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              {photo("55vw")}
              <div className="absolute inset-0 bg-gradient-to-t from-[#061531]/45 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-2 left-8 w-[330px] rounded-2xl bg-white p-5 text-[#0b1f52] shadow-[0_18px_44px_rgba(6,21,49,0.3)]">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6aa931]">
                  Open positions
                </p>
                <p className="text-2xl font-semibold tracking-tight">
                  {String(jobs.length).padStart(2, "0")}
                </p>
              </div>
              <ul className="mt-3 divide-y divide-[#e4e9ef]">
                {jobs.map((job) => (
                  <li key={job.id}>
                    <a href={`#${job.id}`} className="group block py-2.5">
                      <p className="text-sm font-bold group-hover:text-[#6aa931]">
                        {job.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#65728a]">
                        {job.category} · {job.closesOn ? job.closesLabel : "Rolling applications"}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Mobile-only compact list of roles in the hero. */
function RolesSummary() {
  return (
    <ul className="mt-5 divide-y divide-white/10 border-y border-white/15">
      {jobs.map((job) => (
        <li key={job.id}>
          <a href={`#${job.id}`} className="flex items-center justify-between gap-3 py-3">
            <span className="text-sm font-semibold">{job.title}</span>
            <span className="shrink-0 text-[11px] text-white/60">
              {job.closesOn ? "Closes 31 Dec" : "Rolling"}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Culture() {
  return (
    <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Eyebrow>A culture of trust</Eyebrow>
          <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.015em] lg:text-[2.4rem]">
            A place for people
            <span className="block text-[#559727]">who want to grow.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-[#5d6a84]">
            At Hyssop Properties, we foster a supportive, performance-driven
            environment where ambition meets opportunity. We build people just
            as intentionally as we build investments, creating room for driven
            individuals to learn, contribute, perform and grow.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-[#e2e8ef] lg:border-y lg:border-[#e2e8ef]">
          {values.map((value, i) => (
            <div
              key={value.title}
              className="rounded-[18px] border border-[#e2e8ef] bg-white p-5 lg:flex lg:items-baseline lg:gap-8 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-6"
            >
              <span className="text-sm font-semibold text-[#6aa931] lg:w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="mt-2 text-lg font-semibold lg:mt-0">{value.title}</p>
                <p className="mt-1 text-sm leading-6 text-[#65728a]">{value.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const lists = [
    ...(job.responsibilities
      ? [{ heading: "Key responsibilities", items: job.responsibilities }]
      : []),
    { heading: "Qualifications", items: job.qualifications },
  ];

  return (
    <article
      id={job.id}
      className="scroll-mt-28 overflow-hidden rounded-[26px] border border-[#e2e8ef] bg-white shadow-[0_18px_50px_rgba(11,31,82,0.07)]"
    >
      <div className="grid lg:grid-cols-[1fr_340px]">
        {/* DETAILS */}
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#6aa931]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-6 bg-[#d8e0e9]" aria-hidden="true" />
            <span className="rounded-full bg-[#f1f8e8] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#559727]">
              {job.category}
            </span>
          </div>

          <h3 className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[2rem]">
            {job.title}
          </h3>

          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold text-[#66738a]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#6aa931]" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-[#6aa931]" />
              {job.closesLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BriefcaseBusiness className="h-3.5 w-3.5 text-[#6aa931]" />
              {job.category}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-[15px] font-semibold leading-7">{job.lead}</p>
          <p className="mt-1 max-w-2xl text-[15px] leading-7 text-[#5d6a84]">{job.intro}</p>

          <div className={`mt-8 grid gap-8 ${lists.length > 1 ? "md:grid-cols-2" : ""}`}>
            {lists.map((list) => (
              <div key={list.heading}>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0b1f52]">
                  {list.heading}
                </h4>
                <ul
                  className={`mt-4 grid gap-3 ${
                    lists.length === 1 ? "md:grid-cols-2 md:gap-x-8" : ""
                  }`}
                >
                  {list.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f1f8e8] text-[#559727]">
                        <Check className="h-3 w-3" strokeWidth={2.75} />
                      </span>
                      <span className="text-[15px] leading-6 text-[#53617a]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* APPLY PANEL */}
        <aside className="relative overflow-hidden bg-[#0b1f52] p-6 text-white sm:p-8 lg:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#8cc63f]/15 blur-3xl"
          />
          <div className="relative flex h-full flex-col">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8cc63f]">
              Apply for this role
            </p>
            <p className="mt-3 text-[15px] font-semibold leading-6">{job.closingLine}</p>

            <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-white/50">
                  Email CV &amp; cover letter
                </dt>
                <dd className="mt-1">
                  <a href={mailto(job)} className="font-bold hover:text-[#8cc63f]">
                    {HR_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-white/50">
                  Subject
                </dt>
                <dd className="mt-1 font-semibold">{job.title} Application</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-white/50">
                  {job.closesOn ? "Closing date" : "Deadline"}
                </dt>
                <dd className="mt-1 font-semibold">
                  {job.closesOn ? "31 December 2026" : "Open until filled"}
                </dd>
              </div>
            </dl>

            <a
              href={mailto(job)}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8cc63f] px-5 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f] lg:mt-auto"
            >
              <Mail className="h-4 w-4" />
              Email application
            </a>
            <p className="mt-3 text-center text-xs text-white/55">
              Only shortlisted candidates will be contacted.
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6aa931]">
      <span className="h-px w-8 bg-[#8cc63f]" aria-hidden="true" />
      {children}
    </p>
  );
}
