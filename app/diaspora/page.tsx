import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import Navbar from "@/components/navbar";
import ContactRequestForm from "@/components/ContactRequestForm";
import ContactSection from "@/components/ContactSection";
import PhotoGallery, { MobileWrap, type GalleryPhoto } from "@/components/PhotoGallery";

/* =========================================================
   /diaspora — leads with care for Kenyans abroad and the
   opportunities we bring them (not "every year we tour").
   Order: hero → latest tours (UK, Rwanda) → trust cards →
   leadership → how we support you → co-operative → photo
   wall → final CTA → contact. Trust cards, steps, leadership,
   co-operative and final CTA keep the live page's copy.
   The WhatsApp button and chatbot come from app/layout.tsx. Same design on phones and desktop: phones get one
   column with swipe rows, desktop gets poster + photo grids.
   No dates anywhere. Metadata and schema are in layout.tsx.
========================================================== */

const WHATSAPP = "254758555000";
const PHONE = "254758555000";
const DIR = "/hyssop/diaspora";

const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

function photo(
  file: string,
  alt: string,
  width: number,
  height: number,
  poster = false
): GalleryPhoto {
  return { src: `${DIR}/${file}.webp`, alt, width, height, poster };
}

const heroPhoto = photo(
  "diaspora-uk-03",
  "The Hyssop Properties team with diaspora clients at the Hyssop stand in the UK",
  1600,
  778
);

type Tour = {
  id: string;
  country: string;
  title: string;
  subtitle: string;
  places: string;
  /* Phones show each paragraph beside a tall photo; desktop
     shows them as one paragraph. */
  story: string[];
  photos: GalleryPhoto[];
};

const tours: Tour[] = [
  {
    id: "uk",
    country: "United Kingdom",
    title: "Ngemi UK Homecoming Festival",
    subtitle: "Title Deed Issuance Meet & Greet",
    places: "Coventry and London",
    story: [
      "We joined the Ngemi UK Homecoming Festival with a title deed meet and greet for our diaspora clients and friends in the UK. Our team ran the Hyssop stand at the festival, met clients face to face and answered questions about owning land back home.",
    ],
    photos: [
      photo("diaspora-uk-poster-01", "Hyssop Properties at the Ngemi UK Homecoming Festival: Title Deed Issuance Meet and Greet poster", 990, 1400, true),
      photo("diaspora-uk-02", "A Hyssop team member with a guest at the UK meet and greet", 778, 1600),
      photo("diaspora-uk-01", "On stage at the Ngemi UK Homecoming Festival", 1600, 778),
    ],
  },
  {
    id: "rwanda",
    country: "Rwanda",
    title: "Diaspora Engagement Kigali",
    subtitle: "With Promitto and the Association of Kenyans Living in Rwanda (AKR)",
    places: "Kigali",
    story: [
      "Hyssop Properties and Promitto sponsored Diaspora Engagement Kigali, presented by the Association of Kenyans Living in Rwanda under the theme “Bridging Continents. Building Futures. Together.”",
      "The programme included a visit to the High Commission, a public lecture at MKU Rwanda, a dinner with Kenyan women in business and a Kenyan diaspora town hall, with special guest Hon. Huldah Momany Hiltsley, Minnesota State Representative.",
    ],
    photos: [
      photo("diaspora-rwanda-poster-01", "Diaspora Engagement Kigali poster, sponsored by Hyssop Properties", 1066, 1280, true),
      photo("diaspora-rwanda-poster-02", "Diaspora Engagement Rwanda poster: Bridging Continents. Building Futures. Together.", 1400, 1400, true),
      photo("diaspora-rwanda-03", "The delegation at the High Commission in Kigali", 1200, 1600),
      photo("diaspora-rwanda-01", "Hyssop Properties welcomed at the High Commission", 901, 1600),
    ],
  },
];

/* Photo wall: the existing diaspora photos already on the site
   (sizes unknown, shown as even tiles). Tour photos are not
   repeated here: they are already in the tour cards. */
const wallPhotos: GalleryPhoto[] = ["21", "22", "24", "2", "25", "26", "27", "28"].map(
  (name, index): GalleryPhoto => ({
    src: `${DIR}/${name}.jpg`,
    alt: `Hyssop Properties with Kenyans in the diaspora, photo ${index + 1}`,
  })
);

export default function DiasporaPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <Navbar />
      <Hero />
      <LatestTours />
      <TrustCards />
      <Leadership />
      <HowWeSupport />
      <CoOperative />
      <DiasporaWall />
      <FinalCta />
      <ContactRequestForm />
      <div id="contact">
        <ContactSection whatsappNumber={WHATSAPP} phoneNumber={PHONE} />
      </div>
    </main>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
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
   HERO — image first on phones (navy text panel below),
   navy split with a framed photo on desktop. No overlays,
   blur or gradients on the photo.
========================================================== */

/* Desktop hero copy (phones use the compact block in Hero). */
function HeroCopy({ desktop = false }: { desktop?: boolean }) {
  return (
    <>
      <h1
        className={`flex items-center gap-3 text-[11px] font-semibold uppercase text-white/60 ${
          desktop ? "tracking-[0.28em]" : "tracking-[0.22em]"
        }`}
      >
        {desktop && <span className="h-px w-10 bg-[#8cc63f]" aria-hidden />}
        Diaspora · Hyssop Properties
      </h1>
      <p
        className={
          desktop
            ? "mt-4 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.03em]"
            : "mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.015em]"
        }
      >
        We haven&apos;t forgotten <span className="text-[#8cc63f]">home.</span>
      </p>
      <p
        className={
          desktop
            ? "mt-4 max-w-md text-[15px] leading-6 text-white/70"
            : "mt-3 text-sm leading-6 text-white/75"
        }
      >
        Wherever you live, we bring verified land and investment opportunities in Kenya to
        you, and we come to meet you where you are.
      </p>
      <div className={`flex flex-wrap items-center gap-3 ${desktop ? "mt-6" : "mt-5"}`}>
        <a
          href="#tours"
          className={`inline-flex items-center justify-center rounded-full bg-[#8cc63f] text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f] ${
            desktop ? "px-7 py-3.5" : "px-6 py-3"
          }`}
        >
          See our latest tours
        </a>
        <Link
          href="/properties"
          className={`inline-flex items-center justify-center rounded-full border border-white/40 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52] ${
            desktop ? "px-7 py-3.5" : "px-6 py-3"
          }`}
        >
          View properties
        </Link>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b1f52] text-white">
      {/* MOBILE */}
      <div className="lg:hidden">
        {/* Photo at its own shape (1600x778) so nothing is cut off */}
        <div className="relative aspect-[1600/778] w-full overflow-hidden bg-[#e9edf3]">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-[center_30%]"
          />
        </div>
        {/* Compact so photo + heading fit the first screen */}
        <div className="px-5 pb-5 pt-4">
          <h1 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Diaspora · Hyssop Properties
          </h1>
          <p className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.015em]">
            We haven&apos;t forgotten <span className="text-[#8cc63f]">home.</span>
          </p>
          <p className="mt-1.5 text-[13px] leading-5 text-white/75">
            Verified land and investment opportunities in Kenya, brought to Kenyans abroad.
          </p>
          <div className="mt-3 flex gap-5 text-[13px] font-bold">
            <a href="#tours" className="text-[#8cc63f]">
              See our latest tours &darr;
            </a>
            <Link href="/properties" className="text-white/85">
              View properties &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="relative hidden lg:block">
        <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_1.05fr] items-center gap-14 px-12 py-10">
          <div className="max-w-xl">
            <HeroCopy desktop />
          </div>
          <div className="relative">
            <div
              aria-hidden
              className="absolute -right-4 -top-4 h-full w-full rounded-[28px] border border-[#8cc63f]/40"
            />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-[#e9edf3] shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fill
                priority
                quality={85}
                sizes="(max-width: 1280px) 50vw, 640px"
                className="object-cover object-[center_30%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   LATEST TOURS — one card per tour
========================================================== */

function LatestTours() {
  return (
    <section id="tours" className="scroll-mt-28 bg-[#f6f8fb] px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Where we&apos;ve met you</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          Bringing home to <span className="italic text-[#4a8c2f]">you.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#4b5872]">
          Our team travels to meet Kenyans abroad, hand over title deeds and talk through
          land and investment opportunities in person.
        </p>

        <div className="mt-10 space-y-8 lg:mt-12 lg:space-y-10">
          {tours.map((tour, tourIndex) => (
            <article
              key={tour.id}
              id={tour.id}
              className="grid scroll-mt-28 gap-6 rounded-[28px] border border-[#e2e8ef] bg-white p-5 shadow-[0_14px_40px_rgba(11,31,82,0.07)] sm:p-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:p-10"
            >
              <div className="min-w-0 lg:self-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#8cc63f] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b1f52]">
                    Latest tour
                  </span>
                  <span className="rounded-full bg-[#0b1f52]/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b1f52]/70">
                    {tour.country}
                  </span>
                </div>
                <h3 className="mt-4 text-[22px] font-bold leading-tight lg:text-[1.9rem]">
                  {tour.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#4a8c2f]">{tour.subtitle}</p>
                <p className="mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#65728a]">
                  <FaLocationDot className="text-[#8cc63f]" aria-hidden /> {tour.places}
                </p>
                {/* Phones: the main poster, large, straight after the heading */}
                <div className="mt-5 lg:hidden">
                  <PhotoGallery
                    photos={tour.photos.filter((p) => p.poster).slice(0, 1)}
                    layout="posters"
                    label={`${tour.title} posters`}
                  />
                </div>
                <p className="mt-4 hidden text-[15px] leading-7 text-[#4b5872] lg:block">
                  {tour.story.join(" ")}
                </p>
                {/* Phones: text wraps around tall photos, wide photos below */}
                <div className="mt-5 lg:hidden">
                  <MobileWrap
                    photos={tour.photos.filter((p) => !p.poster)}
                    paragraphs={tour.story}
                    side={tourIndex % 2 === 0 ? "left" : "right"}
                    label={`${tour.title} photos`}
                  />
                </div>
                {/* Phones: any further poster, large, after the photos */}
                {tour.photos.filter((p) => p.poster).length > 1 && (
                  <div className="mt-5 lg:hidden">
                    <PhotoGallery
                      photos={tour.photos.filter((p) => p.poster).slice(1)}
                      layout="posters"
                      label={`${tour.title} more posters`}
                    />
                  </div>
                )}
                <p className="mt-4 text-xs text-[#65728a]">Tap a poster or photo to enlarge it.</p>
              </div>

              <div className="hidden min-w-0 lg:block">
                <PhotoGallery photos={tour.photos} layout="tour" label={`${tour.title} photos`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   TRUST CARDS (copy from the live page)
========================================================== */

function TrustCards() {
  return (
    <section className="bg-white px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Built for confidence</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          A trusted partner for diaspora land <span className="italic text-[#4a8c2f]">buyers.</span>
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-6">
          <TrustCard
            title="Global Client Reach"
            text="We have served Kenyans across South Africa, other African countries, the Gulf, the United States, the United Kingdom, Europe, and Asia."
          />
          <TrustCard
            title="Structured Guidance"
            text="We support diaspora buyers from inquiry to ownership with clear communication, practical next steps, and trusted documentation support."
          />
          <TrustCard
            title="Real Proof of Delivery"
            text="Diaspora meetings, title deed handovers, and client references reinforce the confidence clients place in Hyssop Properties."
          />
        </div>
      </div>
    </section>
  );
}

function TrustCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[24px] border border-[#e7edf5] bg-white p-6 shadow-[0_12px_35px_rgba(11,31,82,0.05)] lg:p-8">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 leading-7 text-[#42557a]">{text}</p>
    </div>
  );
}

/* =========================================================
   HOW WE SUPPORT YOU (copy from the live page)
========================================================== */

function HowWeSupport() {
  const steps = [
    {
      step: "01",
      title: "Consultation",
      text: "We understand your goals, budget, location preferences, and timeline.",
    },
    {
      step: "02",
      title: "Project Guidance",
      text: "We recommend suitable opportunities and share practical next steps clearly.",
    },
    {
      step: "03",
      title: "Documentation Support",
      text: "We guide you through reservation, payments, and title-related processes with transparency.",
    },
    {
      step: "04",
      title: "Ownership and Beyond",
      text: "We remain available as your local partner as you build, hold, or develop.",
    },
  ];

  return (
    <section className="bg-white px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>How we support you</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          A guided process from first inquiry to final{" "}
          <span className="italic text-[#4a8c2f]">ownership.</span>
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#42557a]">
          Buying land in Kenya from abroad requires trust, clarity, and documentation. Our
          process is built to keep you informed at each step.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((item) => (
            <li
              key={item.step}
              className="rounded-[24px] border border-[#e7edf5] bg-white p-6 lg:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8cc63f]">
                {item.step}
              </p>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-[#42557a]">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* =========================================================
   LEADERSHIP (photo and copy from the live page)
========================================================== */

function Leadership() {
  return (
    <section className="bg-[#f6f8fb] px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 lg:gap-12">
        <div className="relative hidden overflow-hidden rounded-[28px] bg-[#e9edf3] shadow-[0_20px_50px_rgba(11,31,82,0.10)] md:block">
          <div className="relative aspect-[4/3]">
            <Image
              src="/hyssop/diaspora/leadership1.jpg"
              alt="Hyssop leadership at a diaspora property event"
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <Eyebrow>Leadership you can trust</Eyebrow>
          <h2 className="mt-4 font-serif text-[28px] leading-[1.2] lg:text-[2.4rem] lg:leading-[1.15]">
            Credibility that travels with the client{" "}
            <span className="italic text-[#4a8c2f]">journey.</span>
          </h2>
          {/* Phones: photo straight after the heading */}
          <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[24px] bg-[#e9edf3] shadow-[0_20px_50px_rgba(11,31,82,0.10)] md:hidden">
            <Image
              src="/hyssop/diaspora/leadership1.jpg"
              alt="Hyssop leadership at a diaspora property event"
              fill
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-5 text-[15px] leading-7 text-[#42557a] lg:text-base lg:leading-8">
            Hyssop&rsquo;s leadership presence in diaspora forums and international
            investment conversations reinforces a simple message: clients are not dealing
            with a faceless company. They are dealing with a team that shows up, educates,
            and stands behind the process.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-[#42557a] lg:text-base lg:leading-8">
            That visibility helps diaspora buyers move forward with greater confidence,
            especially when navigating land ownership decisions from thousands of miles
            away.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CO-OPERATIVE (copy and link from the live page)
========================================================== */

function CoOperative() {
  return (
    <section className="bg-[#0b1f52] px-6 py-14 text-white lg:px-12 lg:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8cc63f]">
          Smarter investing from abroad
        </p>
        <h2 className="mt-4 font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          A smarter way to invest from <span className="italic text-[#8cc63f]">abroad.</span>
        </h2>
        <p className="mt-5 text-[15px] leading-7 text-white/85 lg:text-base lg:leading-8">
          Through the Hyssop Investment Co-operative, property ownership becomes even more
          accessible for diaspora clients who want to save, invest, and grow towards land
          ownership in Kenya.
        </p>
        <p className="mt-4 text-[15px] leading-7 text-white/85 lg:text-base lg:leading-8">
          Clients can save towards land ownership in a structured way, earn interest on
          their savings, and access quick, affordable financing using their property as
          security.
        </p>
        <p className="mt-4 text-[15px] leading-7 text-white/85 lg:text-base lg:leading-8">
          This integrated system ensures that distance is never a barrier and that every
          client has the tools to build wealth sustainably.
        </p>
        <Link
          href="/investments"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-8 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f]"
        >
          Explore the Co-operative
        </Link>
      </div>
    </section>
  );
}

/* =========================================================
   PHOTO WALL — tap to enlarge
========================================================== */

function DiasporaWall() {
  return (
    <section id="diaspora-gallery" className="bg-white px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Diaspora moments</Eyebrow>
        <h2 className="mt-4 font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          Real presence, real <span className="italic text-[#4a8c2f]">engagement.</span>
        </h2>
        <p className="mt-3 text-sm text-[#65728a]">Tap any photo to enlarge it.</p>
        <div className="mt-8">
          <PhotoGallery photos={wallPhotos} layout="grid" label="Hyssop diaspora photo wall" />
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   FINAL CTA (copy from the live page, new number)
========================================================== */

function FinalCta() {
  return (
    <section className="bg-[#f6f8fb] px-6 py-14 text-center lg:px-12 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          Start your journey <span className="italic text-[#4a8c2f]">home.</span>
        </h2>
        <p className="mt-5 text-[15px] leading-7 text-[#42557a] lg:text-lg lg:leading-8">
          Whether you are planning to invest, build, or secure land for the future, Hyssop
          Properties can guide you from abroad with clarity, documentation support, and a
          trusted local team.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(
              "Hello Hyssop Properties, I am in the diaspora and would like to start my property journey."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8cc63f] px-8 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f] sm:w-auto"
          >
            <FaWhatsapp aria-hidden /> Speak to a Consultant
          </a>
          <Link
            href="/properties"
            className="inline-flex w-full items-center justify-center rounded-full border border-[#0b1f52]/15 bg-white px-8 py-3.5 text-sm font-bold text-[#0b1f52] transition hover:border-[#0b1f52] hover:bg-[#0b1f52] hover:text-white sm:w-auto"
          >
            View Properties
          </Link>
        </div>
      </div>
    </section>
  );
}
