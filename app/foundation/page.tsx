import type { ReactNode } from "react";
import Image from "next/image";
import { FaHandHoldingHeart } from "react-icons/fa6";
import Navbar from "@/components/navbar";
import ContactRequestForm from "@/components/ContactRequestForm";
import ContactSection from "@/components/ContactSection";
import PhotoGallery, { MobileWrap, type GalleryPhoto } from "@/components/PhotoGallery";

/* =========================================================
   /foundation — Hyssop Foundation (CSR is only a small label).
   Order: hero → recent moments (four stories) → the four
   existing impact sections (unchanged) → photo wall →
   "Because of You" closing → Instagram CTA → contact.
   The WhatsApp button and chatbot come from app/layout.tsx.
   Same design on phones and desktop: phones get one column
   with swipe strips, desktop gets alternating rows.
   No dates anywhere (the photos mix last year and this year)
   and no photo credits. Metadata and schema are in layout.tsx.
========================================================== */

const WHATSAPP = "254758555000";
const PHONE = "254758555000";
const DIR = "/hyssop/foundation";

const partnerLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  "Hello Hyssop Properties, I would like to support or partner with the Hyssop Foundation."
)}`;

function photo(file: string, alt: string, width: number, height: number): GalleryPhoto {
  return { src: `${DIR}/${file}.webp`, alt, width, height };
}

const P = {
  heha01: photo("charity-heha-na-title-01", "Heha Movers title deed ceremony under the Hyssop tent", 1200, 1600),
  heha02: photo("charity-heha-na-title-02", "Title deed handed over to the Heha Movers", 1200, 1600),
  heha04: photo("charity-heha-na-title-04", "The Heha Movers with their title deed and the model house", 1200, 1600),
  heha07: photo("charity-heha-na-title-07", "The Heha Movers and the Hyssop team in Heha T-shirts and Hyssop caps", 1600, 1200),
  heha08: photo("charity-heha-na-title-08", "Heha Movers in Hyssop caps", 1200, 1600),
  csr01: photo("charity-csr-hyssop-foundation-01", "Hot meals served from big pots at the community outreach", 1600, 1066),
  csr02: photo("charity-csr-hyssop-foundation-02", "Hyssop team addressing the community under the Hyssop tent", 1600, 1066),
  csr03: photo("charity-csr-hyssop-foundation-03", "A Hyssop team member speaking to the crowd", 1600, 1066),
  csr05: photo("charity-csr-hyssop-foundation-05", "Community members at the Hyssop Foundation outreach", 1600, 1066),
  csr06: photo("charity-csr-hyssop-foundation-06", "Hyssop Foundation community outreach", 1600, 1000),
  csr07: photo("charity-csr-hyssop-foundation-07", "Hyssop team member with a guest at the outreach", 1600, 1066),
  dimba01: photo("charity-dimba-na-hyssop-01", "Hyssop staff cheering from the stands", 1600, 1066),
  dimba02: photo("charity-dimba-na-hyssop-02", "Hyssop FC supporters in the stands", 1600, 1066),
  dimba03: photo("charity-dimba-na-hyssop-03", "The teams walking off the pitch after the friendly", 1600, 1066),
  dimba04: photo("charity-dimba-na-hyssop-04", "Hyssop FC team huddle", 1600, 1066),
  dimba05: photo("charity-dimba-na-hyssop-05", "Hyssop staff supporting Hyssop FC", 1600, 1066),
  golf01: photo("event-golf-njoro-125th-anniversary-01", "Hyssop team at the first tee, Njoro Country Club", 1600, 1200),
  golf06: photo("event-golf-njoro-125th-anniversary-06", "Njoro Country Club 125th anniversary golf day", 1600, 1200),
  golf08: photo("event-golf-njoro-125th-anniversary-08", "Hyssop flag banner at the Njoro Country Club entrance", 1200, 1600),
};

type Activity = {
  id: string;
  label: string;
  title: string;
  story: ReactNode;
  lead: GalleryPhoto;
  leadPosition: string;
  strip: GalleryPhoto[];
};

const activities: Activity[] = [
  {
    id: "heha-na-title",
    label: "Charitable works",
    title: "Heha Na Title",
    story: (
      <>
        We visited the Heha Movers, content creators from Kibera, to see how hard they
        work on their content. Then we made them our newest property owners: a
        quarter-acre plot on Kangundo Road, a house design, funding support and their title
        deed, handed over under the Hyssop tent with a model house on display. A big
        thank you to Naf Mwangi (CEO) and Nicki Big Fish.
      </>
    ),
    lead: P.heha02,
    leadPosition: "object-[center_42%]",
    strip: [P.heha07, P.heha04],
  },
  {
    id: "community-outreach",
    label: "Charitable works",
    title: "Community outreach",
    story: (
      <>
        Under the Hyssop tents, our staff and volunteers served hot meals from big pots
        to a large gathering seated in the shade, and shared out donated clothes. Our
        team spoke with the crowd, listened, and made sure everyone ate.
      </>
    ),
    lead: P.csr01,
    leadPosition: "object-center",
    strip: [P.csr03, P.csr07],
  },
  {
    id: "dimba-na-hyssop",
    label: "Sport",
    title: "Dimba Na Hyssop",
    story: (
      <>
        Dimba Na Hyssop is our football activity under the Hyssop Foundation. Hyssop FC,
        in white jerseys with the Foundation logo, played a friendly match while our staff
        cheered from the stands with vuvuzelas. A day of sport, team spirit and community.
      </>
    ),
    lead: P.dimba04,
    leadPosition: "object-center",
    strip: [P.dimba03, P.dimba01],
  },
  {
    id: "community-events",
    label: "Events and sponsorship",
    title: "Njoro Country Club 125th Anniversary Golf Day",
    story: (
      <>
        We joined Njoro Country Club, founded in 1901, for its 125th anniversary golf day.
        Our flags stood at the club entrance and the first tee, and our team teed off in
        Hyssop caps and polos alongside golfers and sponsors: a good day with partners and
        friends of the brand, away from the usual site visit.
      </>
    ),
    lead: P.golf06,
    leadPosition: "object-center",
    strip: [P.golf01, P.golf08],
  },
];

/* Photo wall: only photos not already shown above (no repeats,
   near-identical shots left out). */
const wall: GalleryPhoto[] = [P.heha01, P.dimba02, P.csr02, P.heha08, P.dimba05, P.csr05];

/* =========================================================
   EXISTING IMPACT SECTIONS — kept as they were on the live
   page, with their existing photos.
========================================================== */

type ImpactSection = {
  eyebrow: string;
  title: string;
  description: string;
  images: string[];
  reverse?: boolean;
};

const impactSections: ImpactSection[] = [
  {
    eyebrow: "Essential care",
    title: "Clothing & Essential Support",
    description:
      "Through the Hyssop Foundation, we support families and individuals with clothing and essential items. These outreach efforts help meet basic needs while restoring confidence, dignity, and a sense of care.",
    images: [
      "/hyssop/foundation/clothing-a.png",
      "/hyssop/foundation/clothing-b.png",
      "/hyssop/foundation/clothing-c.png",
      "/hyssop/foundation/clothing-d.png",
    ],
    reverse: false,
  },
  {
    eyebrow: "Shelter & comfort",
    title: "Providing Bedding & Shelter Support",
    description:
      "We provide bedding and basic living support to vulnerable families and individuals, helping create safer, more comfortable living conditions for people who need practical support.",
    images: [
      "/hyssop/foundation/bedding-a.png",
      "/hyssop/foundation/bedding-b.png",
      "/hyssop/foundation/bedding-c.png",
      "/hyssop/foundation/bedding-d.png",
    ],
    reverse: true,
  },
  {
    eyebrow: "Community outreach",
    title: "Feeding the Needy",
    description:
      "Our outreach programs provide meals to street families and vulnerable members of the community. Beyond food, these moments offer dignity, human connection, and a reminder that people are seen and valued.",
    images: [
      "/hyssop/foundation/feed-e.png",
      "/hyssop/foundation/feed-b.png",
      "/hyssop/foundation/feed-c.png",
      "/hyssop/foundation/feed-f.png",
    ],
    reverse: false,
  },
  {
    eyebrow: "Economic empowerment",
    title: "Supporting Local Businesses",
    description:
      "We also support dignity through opportunity by empowering local entrepreneurs and small businesses. Stronger livelihoods help strengthen families, communities, and the wider economy around them.",
    images: [
      "/hyssop/foundation/biz-a.png",
      "/hyssop/foundation/biz-f.png",
      "/hyssop/foundation/biz-c.png",
      "/hyssop/foundation/biz-e.png",
    ],
    reverse: true,
  },
];

export default function FoundationPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1f52]">
      <Navbar />
      <Hero />
      <Activities />
      <ImpactSections />
      <Wall />
      <Closing />
      <FollowCta />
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
        Hyssop Foundation · Hyssop Properties
      </h1>
      <p
        className={
          desktop
            ? "mt-4 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.03em]"
            : "mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.015em]"
        }
      >
        Community <span className="text-[#8cc63f]">first.</span>
        <span className="block text-white/90">Giving back where we build.</span>
      </p>
      <p
        className={
          desktop
            ? "mt-4 max-w-md text-[15px] leading-6 text-white/70"
            : "mt-3 text-sm leading-6 text-white/75"
        }
      >
        The Hyssop Foundation is the charitable arm of Hyssop Properties: hot meals and
        clothes for families, land for young creators, and football that brings people
        together.
      </p>
      <span className="mt-4 inline-flex rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
        Our CSR
      </span>
      <div className={`flex flex-wrap items-center gap-3 ${desktop ? "mt-6" : "mt-5"}`}>
        <a
          href="#our-work"
          className={`inline-flex items-center justify-center rounded-full bg-[#8cc63f] text-sm font-bold text-[#0b1f52] transition hover:bg-[#9bd24f] ${
            desktop ? "px-7 py-3.5" : "px-6 py-3"
          }`}
        >
          See our work
        </a>
        <a
          href={partnerLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/40 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1f52] ${
            desktop ? "px-7 py-3.5" : "px-6 py-3"
          }`}
        >
          <FaHandHoldingHeart aria-hidden /> Partner with us
        </a>
      </div>
    </>
  );
}

function Hero() {
  const hero = P.csr06;
  return (
    <section className="relative overflow-hidden bg-[#0b1f52] text-white">
      {/* MOBILE */}
      <div className="lg:hidden">
        {/* Photo at its own shape (1600x1000) so nothing is cut off */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9edf3]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Compact so photo + heading fit the first screen */}
        <div className="px-5 pb-5 pt-4">
          <h1 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Hyssop Foundation · CSR
          </h1>
          <p className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.015em]">
            Community <span className="text-[#8cc63f]">first.</span>
          </p>
          <p className="mt-1.5 text-[13px] leading-5 text-white/75">
            The charitable arm of Hyssop Properties, giving back where we build.
          </p>
          <a href="#our-work" className="mt-3 inline-block text-[13px] font-bold text-[#8cc63f]">
            See our work &darr;
          </a>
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
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                quality={85}
                sizes="(max-width: 1280px) 50vw, 640px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   FOUR ACTIVITY BLOCKS
   Phones: lead photo, story, swipe strip (one column).
   Desktop: alternating rows, strip under the story.
========================================================== */

function Activities() {
  return (
    <section id="our-work" className="scroll-mt-28 bg-[#f6f8fb] px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Recent moments</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          Real people, real <span className="italic text-[#4a8c2f]">impact.</span>
        </h2>

        <div className="mt-10 space-y-14 lg:mt-14 lg:space-y-20">
          {activities.map((activity, index) => (
            <article
              key={activity.id}
              id={activity.id}
              className="grid scroll-mt-28 items-center gap-6 lg:grid-cols-2 lg:gap-14"
            >
              {/* Desktop lead photo (phones show it under the heading) */}
              <div className={`relative hidden lg:block ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#e9edf3] shadow-[0_18px_45px_rgba(11,31,82,0.12)] lg:aspect-[5/4]">
                  <Image
                    src={activity.lead.src}
                    alt={activity.lead.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className={`object-cover ${activity.leadPosition}`}
                  />
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4a8c2f]">
                  {String(index + 1).padStart(2, "0")} · {activity.label}
                </p>
                <h3 className="mt-2 text-[22px] font-bold leading-tight lg:text-[1.9rem]">
                  {activity.title}
                </h3>
                {/* Phones: whole photo at its own shape, nothing cut off */}
                <div className="mt-4 overflow-hidden rounded-[20px] bg-[#e9edf3] shadow-[0_14px_35px_rgba(11,31,82,0.12)] lg:hidden">
                  <Image
                    src={activity.lead.src}
                    alt={activity.lead.alt}
                    width={activity.lead.width}
                    height={activity.lead.height}
                    sizes="100vw"
                    className="h-auto w-full"
                  />
                </div>
                {/* Phones: text wraps around tall photos, wide photos below */}
                <div className="mt-4 lg:hidden">
                  <MobileWrap
                    photos={activity.strip}
                    paragraphs={[activity.story]}
                    side={index % 2 === 0 ? "left" : "right"}
                    label={`${activity.title} photos`}
                  />
                </div>
                <p className="mt-3 hidden text-[15px] leading-7 text-[#4b5872] lg:block">{activity.story}</p>
                <div className="mt-5 hidden lg:block">
                  <PhotoGallery
                    photos={activity.strip}
                    layout="strip"
                    label={`${activity.title} photos`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PHOTO WALL — masonry, tap to enlarge
========================================================== */

function Wall() {
  return (
    <section className="bg-white px-6 py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Photo wall</Eyebrow>
        <h2 className="mt-4 font-serif text-[28px] leading-[1.2] lg:text-[2.6rem] lg:leading-[1.15]">
          Moments from the <span className="italic text-[#4a8c2f]">field.</span>
        </h2>
        <p className="mt-3 text-sm text-[#65728a]">Tap any photo to enlarge it.</p>
        <div className="mt-8">
          <PhotoGallery photos={wall} layout="wall" label="Hyssop Foundation photo wall" />
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   EXISTING IMPACT SECTIONS (unchanged from the live page)
========================================================== */

function PremiumCollage({
  images,
  altBase,
}: {
  images: string[];
  altBase: string;
}) {
  const collageImages = images.slice(0, 4);

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-4">
        {collageImages.map((img, index) => (
          <div
            key={`${img}-${index}`}
            className="h-[170px] overflow-hidden rounded-[20px] bg-[#eef3f8] sm:h-[220px] lg:h-[240px]"
          >
            <Image
              src={img}
              alt={`Hyssop Foundation ${altBase} ${index + 1}`}
              width={800}
              height={800}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ImpactSections() {
  return (
    <section className="bg-[#f7f8fa] px-6 pb-24 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8 lg:space-y-10">
        {impactSections.map((section) => (
          <div
            key={section.title}
            className="rounded-[28px] border border-[#e6ebf2] bg-white p-6 shadow-[0_16px_40px_rgba(11,31,82,0.05)] sm:p-8 lg:p-10"
          >
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div
                className={`hidden lg:block ${
                  section.reverse
                    ? "order-2 lg:order-2"
                    : "order-2 lg:order-1"
                }`}
              >
                <PremiumCollage
                  images={section.images}
                  altBase={section.title}
                />
              </div>

              <div
                className={
                  section.reverse
                    ? "order-1 lg:order-1"
                    : "order-1 lg:order-2"
                }
              >
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#8cc63f]">
                  {section.eyebrow}
                </p>

                <h3 className="text-3xl font-semibold tracking-tight text-[#0b1f52] sm:text-4xl lg:text-[2.8rem] lg:leading-[1.05]">
                  {section.title}
                </h3>

                {/* Phones: photos straight after the heading */}
                <div className="mt-6 lg:hidden">
                  <PremiumCollage
                    images={section.images}
                    altBase={section.title}
                  />
                </div>

                <p className="mt-6 max-w-xl text-base leading-8 text-[#61708a]">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   CLOSING (unchanged from the live page)
========================================================== */

function Closing() {
  return (
    <section className="bg-[#0b1f52] px-6 py-20 text-white lg:px-12">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#a7d85f]">
          Shared impact
        </p>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Because of You, We Can Do More
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/82">
          Every initiative through the Hyssop Foundation is made possible by
          the trust our clients place in us. Your journey with Hyssop
          Properties helps us extend impact beyond land ownership and into
          communities that need support most.
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/82">
          As we continue to grow, we remain committed to building not only
          investments, but also hope, dignity, and opportunity for others.
        </p>
      </div>
    </section>
  );
}

/* =========================================================
   INSTAGRAM CTA (from the live page; now links the Hyssop
   Instagram account used in the footer)
========================================================== */

function FollowCta() {
  return (
    <section className="px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-[#e6ebf2] bg-white px-8 py-14 text-center shadow-[0_24px_60px_rgba(11,31,82,0.06)] sm:px-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#8cc63f]">
          Stay connected
        </p>

        <h2 className="text-2xl font-semibold tracking-tight text-[#0b1f52] sm:text-3xl">
          Follow the Journey of Impact
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#61708a]">
          Stay updated on future outreach programs, community support
          initiatives, and the lives being touched through the Hyssop
          Foundation.
        </p>

        <a
          href="https://www.instagram.com/hyssopke/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[#8cc63f] px-8 py-3.5 font-semibold text-[#0b1f52] transition duration-300 hover:scale-[1.02]"
        >
          Follow Our Journey
        </a>
      </div>
    </section>
  );
}
