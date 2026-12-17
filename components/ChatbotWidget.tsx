"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaCommentDots } from "react-icons/fa6";

type Message = {
  sender: "bot" | "user";
  text: string;
  link?: { href: string; label: string };
};

type Reply = {
  text: string;
  link?: { href: string; label: string };
  project?: string;
};

const WHATSAPP_URL =
  "https://wa.me/254758555000?text=Hello%20Hyssop%20Properties%2C%20I%20need%20assistance.";

const PHONE = "+254 758 555 000";
/* Nakuru projects (Elementaita, Tumaini, NCC, Bahati) use the Nakuru office. */
const NAKURU_PHONE = "+254 758 707 050";
const NAKURU_WHATSAPP_URL =
  "https://wa.me/254758707050?text=Hello%20Hyssop%20Properties%2C%20I%20need%20assistance.";
const NAKURU_KEYS = ["elementaita", "tumaini", "ncc", "bahati"];
const WA_NUDGE = "Tap “Continue on WhatsApp” to book a site visit.";

/* ---------------------------------------------------------
   Knowledge base. Prices and terms follow the 2026 Website
   Update Brief (25 Nov 2026). Elementaita terms were confirmed
   separately (KSh 1.5M, 300K deposit, balance within 1 year).
   Order = Elementaita first, then Tumaini (project rule).
---------------------------------------------------------- */

type Project = {
  key: string;
  name: string;
  keywords: string[];
  price: number;
  size: string;
  deposit: number;
  balance: string;
  where: string;
  title: string;
  visit: string;
  link: string;
  summary: string;
};

const PROJECTS: Project[] = [
  {
    key: "elementaita",
    name: "Elementaita Estate",
    keywords: ["elementaita", "kikopey", "sleeping warrior", "gilgil", "lake", "heaven", "prayer mountain"],
    price: 1500000,
    size: "50 x 100",
    deposit: 300000,
    balance: "the balance within 1 year",
    where:
      "at Kikopey, between Gilgil and Nakuru town, 2 minutes from the Nairobi–Nakuru highway. The land touches Lake Elementaita, near the Sleeping Warrior, and is a 5-minute drive to Heaven’s Gate (Prayer Mountain)",
    title: "Our team will confirm the title status for Elementaita Estate on WhatsApp or a call.",
    visit: "Book your Elementaita site visit on WhatsApp or call " + NAKURU_PHONE + ".",
    link: "/properties/plots-for-sale-in-elementaita-nakuru",
    summary:
      "Elementaita Estate offers 50 x 100 plots at Kikopey, touching Lake Elementaita and near the Sleeping Warrior, at KSh 1,500,000. You pay KSh 300,000 deposit and the balance within 1 year. It is between Gilgil and Nakuru town, 2 minutes from the Nairobi–Nakuru highway, and a 5-minute drive to Heaven’s Gate (Prayer Mountain). " + WA_NUDGE,
  },
  {
    key: "tumaini",
    name: "Tumaini Estate",
    keywords: ["tumaini", "njoro"],
    price: 1200000,
    size: "50 x 100",
    deposit: 500000,
    balance: "the KSh 700,000 balance within 3 months",
    where: "on the Nakuru–Njoro corridor, minutes from Nakuru CBD, in a gated estate with graded internal roads",
    title: "Tumaini Estate has ready title deeds.",
    visit: "Book your Tumaini site visit on WhatsApp or call " + NAKURU_PHONE + ".",
    link: "/properties/plots-for-sale-in-tumaini-nakuru",
    summary:
      "Tumaini Estate offers gated 50 x 100 plots in Nakuru at KSh 1,200,000. You pay KSh 500,000 deposit and the KSh 700,000 balance within 3 months. It is on the Nakuru–Njoro corridor, minutes from the CBD, with ready title deeds, water and electricity, graded internal roads, and beaconed plots. " + WA_NUDGE,
  },
  {
    key: "ncc",
    name: "NCC (Ngata Commercial Centre)",
    keywords: ["ncc", "ngata", "commercial centre", "commercial center", "commercial plot", "commercial land", "eldoret highway"],
    price: 2000000,
    size: "50 x 100",
    deposit: 500000,
    balance: "the KSh 1,500,000 balance within 3 months",
    where: "in Ngata, at the gateway to Nakuru, a short drive from the CBD and close to the Nakuru–Eldoret Highway",
    title: "NCC has ready title deeds.",
    visit: "Site visits to NCC are free. Book yours on WhatsApp or call " + NAKURU_PHONE + ".",
    link: "/plots-for-sale-in-nakuru",
    summary:
      "NCC (Ngata Commercial Centre) offers 50 x 100 commercial and residential plots in Ngata, Nakuru, at KSh 2,000,000. You pay KSh 500,000 deposit and the KSh 1,500,000 balance within 3 months. It is a short drive from the CBD, close to the Nakuru–Eldoret Highway, with ready title deeds, water and electricity. " + WA_NUDGE,
  },
  {
    key: "bahati",
    name: "Bahati Greens",
    keywords: ["bahati"],
    price: 449000,
    size: "50 x 100",
    deposit: 150000,
    balance: "the KSh 299,000 balance within 6 months",
    where: "about 3 km past Bahati Police Station, 20 to 25 minutes from Nakuru CBD",
    title: "Bahati Greens has ready title deeds.",
    visit: "Site visits to Bahati Greens are free every day. Book on WhatsApp or call " + NAKURU_PHONE + ".",
    link: "/properties/plots-for-sale-in-bahati-nakuru",
    summary:
      "Bahati Greens in Nakuru offers 50 x 100 plots at KSh 449,000. You pay KSh 150,000 deposit and the KSh 299,000 balance within 6 months. It is about 3 km past Bahati Police Station, 20 to 25 minutes from Nakuru CBD, with ready title deeds, water and electricity. Site visits are free every day.",
  },
  {
    key: "kitengela",
    name: "Kitengela Lush 4",
    keywords: ["kitengela", "lush", "tangaza", "kajiado"],
    price: 899000,
    size: "50 x 100",
    deposit: 200000,
    balance: "the KSh 699,000 balance within 3 months",
    where: "10 minutes from Kitengela Town, next to Tangaza University, in Kajiado County",
    title: "Lush 4 plots are freehold. Our team will take you through the title process.",
    visit: "Book your Kitengela site visit on WhatsApp or call " + PHONE + ".",
    link: "/properties/plots-for-sale-in-kitengela",
    summary:
      "Lush 4 in Kitengela offers 50 x 100 freehold plots at KSh 899,000. You pay KSh 200,000 deposit and the KSh 699,000 balance within 3 months. It is 10 minutes from Kitengela Town, next to Tangaza University, with water and electricity available.",
  },
  {
    key: "konza",
    name: "Konza Ridge",
    keywords: ["konza", "malili", "technopolis", "sgr", "machakos"],
    price: 499000,
    size: "50 x 100",
    deposit: 150000,
    balance: "the KSh 349,000 balance within 6 months",
    where: "directly opposite Konza Technopolis, 2.5 km off the Mombasa–Nairobi Highway and near Konza SGR Station",
    title: "Konza Ridge has ready title deeds.",
    visit: "Book your Konza site visit on WhatsApp or call " + PHONE + ".",
    link: "/properties/plots-for-sale-in-machakos",
    summary:
      "Konza Ridge offers 50 x 100 plots at KSh 499,000. You pay KSh 150,000 deposit and the KSh 349,000 balance within 6 months. It is directly opposite Konza Technopolis, 2.5 km off the Mombasa–Nairobi Highway and near Konza SGR Station, with ready title deeds, water and electricity.",
  },
  {
    key: "malindi2",
    name: "Hyssop Acres Malindi Phase Two",
    keywords: [],
    price: 299000,
    size: "1/4 acre",
    deposit: 90000,
    balance: "the KSh 209,000 balance within 3 months",
    where: "on the Salagate Bypass in Malindi, 400 m from tarmac, near Malindi Airport and the beach",
    title: "Hyssop Acres Phase Two has ready title deeds.",
    visit: "Site visits to Malindi Phase Two are free every Friday. Book on WhatsApp or call " + PHONE + ".",
    link: "/properties/plots-for-sale-in-malindi-phase-2",
    summary:
      "Hyssop Acres Phase Two in Malindi offers 1/4 acre plots at KSh 299,000. You pay KSh 90,000 deposit, the lowest in our portfolio, and the KSh 209,000 balance within 3 months. It is on the Salagate Bypass, 400 m from tarmac, near Malindi Airport and the beach, with ready title deeds, water and electricity. Site visits are free every Friday.",
  },
  {
    key: "malindi1",
    name: "Hyssop Acres Malindi Phase One",
    keywords: [],
    price: 400000,
    size: "1 acre",
    deposit: 100000,
    balance: "the KSh 300,000 balance within 3 months",
    where: "on the Salagate Bypass in Malindi, 400 m from tarmac, minutes from Malindi Town",
    title: "Hyssop Acres Phase One has ready title deeds.",
    visit: "Book your Malindi Phase One site visit on WhatsApp or call " + PHONE + ".",
    link: "/properties/plots-for-sale-in-malindi",
    summary:
      "Hyssop Acres Phase One in Malindi offers 1 acre plots at KSh 400,000. You pay KSh 100,000 deposit and the KSh 300,000 balance within 3 months. It is on the Salagate Bypass, 400 m from tarmac, minutes from Malindi Town, with ready title deeds, water and electricity.",
  },
];

const byKey = (key: string) => PROJECTS.find((p) => p.key === key)!;

const ksh = (n: number) => "KSh " + n.toLocaleString("en-US");

const SOLD_OUT =
  "Ebenezer Gardens (off Nakuru–Eldoret Highway), Amani Estate (Nakuru), Lanet Oasis Phase 2 (Lanet, Nakuru), Fahari Gardens (Kisaju, Kitengela) and Greenzone Apartments (luxury apartments in Thindigua Estate, Kiambu Road)";

/* Places we do not sell in, so the bot can say so and suggest the closest option. */
const OTHER_PLACES: Record<string, string> = {
  nairobi: "kitengela",
  ruiru: "kitengela",
  juja: "kitengela",
  thika: "kitengela",
  kiambu: "kitengela",
  athi: "kitengela",
  syokimau: "konza",
  mombasa: "malindi2",
  diani: "malindi2",
  watamu: "malindi2",
  lamu: "malindi2",
  nyeri: "elementaita",
  nanyuki: "elementaita",
  narok: "elementaita",
  naivasha: "elementaita",
  kericho: "tumaini",
  eldoret: "ncc",
  kisumu: "ncc",
  kakamega: "ncc",
  kitale: "ncc",
  kisii: "ncc",
  meru: "konza",
  embu: "konza",
  kitui: "konza",
  makueni: "konza",
};

/* ---------------------------------------------------------
   Matching helpers
---------------------------------------------------------- */

function includesAny(text: string, keywords: string[]) {
  return keywords.some((keyword) => text.includes(keyword));
}

function hasWord(text: string, words: string[]) {
  return words.some((w) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(text));
}

function findProjects(text: string): Project[] {
  const found = PROJECTS.filter((p) => includesAny(text, p.keywords));
  const malindi = includesAny(text, ["malindi", "hyssop acres", "salagate", "beach", "coast", "kilifi"]);
  const phaseTwo = includesAny(text, ["phase two", "phase 2", "quarter acre", "1/4 acre", "quarter"]);
  const phaseOne = includesAny(text, ["phase one", "phase 1", "1 acre", "one acre", "full acre"]);
  if (phaseTwo) found.push(byKey("malindi2"));
  if (phaseOne) found.push(byKey("malindi1"));
  if (malindi && !phaseOne && !phaseTwo) found.push(byKey("malindi2"), byKey("malindi1"));
  return found;
}

/* "500k", "KSh 1.2m", "300,000", "half a million" -> number, else null. */
function parseBudget(text: string): number | null {
  const clean = text
    .replace(/50\s*x\s*100/g, " ")
    .replace(/1\/4/g, " ")
    .replace(/phase\s*\d/g, " ");
  if (text.includes("half a million")) return 500000;
  const m = clean.match(/(\d+(?:[.,]\d+)*)\s*(k|m|million|mil|thousand|bob)?\b/);
  if (!m) return null;
  let n = parseFloat(m[1].replace(/,/g, ""));
  const unit = m[2];
  if (unit === "k" || unit === "thousand") n *= 1000;
  if (unit === "m" || unit === "million" || unit === "mil") n *= 1000000;
  const money = Boolean(unit) || /ksh|kes|budget|afford|have|with|under|below|less than|bob/.test(text);
  if (!money || n < 20000) return null;
  return n;
}

/* ---------------------------------------------------------
   Answers
---------------------------------------------------------- */

const ASKS = {
  deposit: ["deposit", "down payment", "downpayment", "to start", "start with", "booking fee", "commitment"],
  price: ["price", "prices", "cost", "how much", "bei", "pay", "installment", "instalment", "balance", "payment plan"],
  where: ["where", "location", "located", "how far", "distance", "directions", "map", "wapi", "near"],
  title: ["title", "deed", "ownership", "documents", "documentation"],
  visit: ["visit", "viewing", "view the", "see the land", "tour", "show me the land"],
  utilities: ["water", "electric", "power", "utilities", "tarmac", "road"],
  size: ["size", "how big", "acre", "dimension", "50 by 100", "measure"],
};

const MONTHLY = ["monthly", "per month", "a month", "installment", "instalment", "lipa pole pole", "in parts", "spread"];

function projectAnswer(p: Project, text: string): Reply {
  const link = { href: p.link, label: `View ${p.name}` };
  const asked = (k: keyof typeof ASKS) => includesAny(text, ASKS[k]);
  const parts: string[] = [];
  if (asked("deposit") || asked("price") || includesAny(text, MONTHLY))
    parts.push(`${p.name}: ${p.size} at ${ksh(p.price)}. You pay ${ksh(p.deposit)} deposit and ${p.balance}.`);
  if (includesAny(text, MONTHLY))
    parts.push("You can pay the balance in parts within that period. Our team will agree a schedule with you on WhatsApp.");
  if (asked("where")) parts.push(`${p.name} is ${p.where}.`);
  if (asked("title")) parts.push(p.title);
  if (asked("utilities")) parts.push(`${p.name} has water and electricity.`);
  if (asked("size") && !parts.length) parts.push(`${p.name} plots are ${p.size}.`);
  if (asked("visit")) parts.push(p.visit);
  return { text: parts.length ? parts.join(" ") : p.summary, link, project: p.key };
}

function getBotResponse(input: string, lastProject: string | null): Reply {
  const text = input.toLowerCase().replace(/[’']/g, "'").trim();
  const GREET = ["hi", "hello", "hey", "hallo", "habari", "jambo", "mambo", "niaje", "sasa", "good morning", "good afternoon", "good evening"];
  const THANKS = ["thanks", "thank you", "thank", "asante", "shukran", "great", "perfect", "ok", "okay"];
  /* True when the message is only small talk, e.g. "hi there" but not "hi, Konza price?" */
  const onlySmallTalk = (words: string[]) => {
    let rest = text.replace(/[^a-z\s]/g, " ");
    for (const w of words) rest = rest.replace(new RegExp(`(^|\\s)${w}(?=\\s|$)`, "g"), " ");
    const FILLER = ["there", "team", "hyssop", "again", "so", "much", "very", "you", "all", "guys", "sir", "madam", "bot", "good", "day", "how", "are", "is", "it", "going", "and", "for", "the", "help", "your"];
    return hasWord(text, words) && rest.trim().split(/\s+/).filter(Boolean).every((w) => FILLER.includes(w));
  };

  /* Small talk */
  if (onlySmallTalk(THANKS)) {
    return { text: "You’re welcome! 😊 Anything else about our plots, prices or site visits? You can also reach us on " + PHONE + "." };
  }
  if (onlySmallTalk(["bye", "goodbye", "kwaheri", "see you"])) {
    return { text: "Goodbye, and thank you for considering Hyssop Properties. We’re on WhatsApp and " + PHONE + " whenever you need us." };
  }
  if (onlySmallTalk(GREET)) {
    return {
      text: "Hello! 👋 I’m the Hyssop assistant. I can tell you about prices, deposits, payment plans, site visits and title deeds. Our featured project is Elementaita Estate, 50 x 100 plots touching Lake Elementaita at KSh 1,500,000 (KSh 300,000 deposit, balance within 1 year). What are you looking for?",
      link: { href: byKey("elementaita").link, label: "View Elementaita Estate" },
    };
  }

  const asksTitleTime =
    includesAny(text, ["title", "deed"]) && includesAny(text, ["time", "long", "take", "duration", "when"]);
  if (asksTitleTime) {
    return {
      text: "Title deed timelines depend on the project, payment status, documentation, and processing stage. Usually, title processing and issuance takes as little as 14 days after the completion of payment. Hyssop supports clients through verification, documentation, and title processing. For an exact timeline, please continue on WhatsApp.",
    };
  }

  /* Sold-out projects and apartments */
  if (includesAny(text, ["greenzone", "green zone", "ebenezer", "fahari", "amani", "lanet", "sold out", "sold-out", "past project", "previous project", "apartment", "house", "home for sale"])) {
    return {
      text: `Our sold-out projects are ${SOLD_OUT}. We currently sell land only, and every plot in those projects is taken. Our featured project now is Elementaita Estate on the lake (KSh 1,500,000).`,
      link: { href: "/properties#sold-out", label: "See sold-out projects" },
    };
  }

  const projects = findProjects(text);

  /* Two or more projects named: compare them */
  if (projects.length > 1 && !(projects.length === 2 && projects.every((p) => p.key.startsWith("malindi")))) {
    const lines = projects.map(
      (p) => `${p.name}: ${p.size} at ${ksh(p.price)}, ${ksh(p.deposit)} deposit, ${p.balance}.`
    );
    return { text: lines.join("\n"), link: { href: "/properties", label: "Compare all properties" } };
  }

  if (projects.length === 2) {
    return {
      text: "Hyssop Acres Malindi has two phases on the Salagate Bypass, 400 m from tarmac. Phase Two (newest): 1/4 acre at KSh 299,000 (KSh 90,000 deposit, balance within 3 months, free site visits every Friday). Phase One: 1 acre at KSh 400,000 (KSh 100,000 deposit, balance within 3 months). Both have ready title deeds, water and electricity.",
      link: { href: "/properties?location=malindi#projects", label: "View Malindi plots" },
    };
  }

  if (projects.length === 1) return projectAnswer(projects[0], text);

  /* Budget questions: "I have 500k", "below 1m" */
  const budget = parseBudget(text);
  if (budget) {
    const outright = PROJECTS.filter((p) => p.price <= budget);
    const deposit = PROJECTS.filter((p) => p.price > budget && p.deposit <= budget);
    if (!outright.length && !deposit.length) {
      return {
        text: `Our lowest deposit is KSh 90,000 for a 1/4 acre in Malindi Phase Two. With ${ksh(budget)} you can start saving towards it through Hyssop Investment Co-operative. Talk to us on WhatsApp for a plan that fits.`,
        link: { href: byKey("malindi2").link, label: "View Malindi Phase Two" },
      };
    }
    const parts: string[] = [];
    if (outright.length)
      parts.push(`With ${ksh(budget)} you can buy outright:\n${outright.map((p) => `• ${p.name}, ${ksh(p.price)}`).join("\n")}`);
    if (deposit.length)
      parts.push(`You can also pay the deposit now and the balance later:\n${deposit.map((p) => `• ${p.name}, ${ksh(p.deposit)} deposit`).join("\n")}`);
    return { text: parts.join("\n\n"), link: { href: "/properties", label: "See all properties" } };
  }

  if (includesAny(text, ["cheapest", "lowest", "most affordable", "affordable", "least expensive", "budget"])) {
    return {
      text: "Our most affordable option is Hyssop Acres Phase Two in Malindi: 1/4 acre at KSh 299,000 with a KSh 90,000 deposit, the lowest in our portfolio. For 50 x 100 plots, Bahati Greens (KSh 449,000) and Konza Ridge (KSh 499,000) start from a KSh 150,000 deposit.",
      link: { href: byKey("malindi2").link, label: "View Malindi Phase Two" },
      project: "malindi2",
    };
  }

  /* Follow-up about the last project discussed ("and the deposit?") */
  const officeQuestion = includesAny(text, ["office", "branch", "headquarter", " hq", "are you located", "your location"]);
  const generalList = includesAny(text, ["all ", "prices", "projects", "every", "other"]);
  /* Only treat it as a follow-up when it points back ("is it", "what about")
     or is a short question that names nothing general ("deposit?"). */
  const pointsBack =
    hasWord(text, ["it", "there", "that", "this", "its", "same"]) || /^(and|what about|how about)\b/.test(text);
  const general = hasWord(text, ["you", "your", "all", "any", "deposits", "prices", "plots", "ploti", "projects", "properties"]);
  const shortQ = text.split(/\s+/).length <= 4;
  if (lastProject && !officeQuestion && !generalList && (pointsBack || (shortQ && !general))) {
    const asked = (Object.keys(ASKS) as (keyof typeof ASKS)[]).some((k) => includesAny(text, ASKS[k]));
    if (asked || includesAny(text, MONTHLY)) return projectAnswer(byKey(lastProject), text);
  }

  /* Areas */
  if (includesAny(text, ["nakuru", "rift valley"])) {
    return {
      text: "In Nakuru County we have Elementaita Estate (KSh 1,500,000, touching the lake), Tumaini Estate (KSh 1,200,000), NCC Ngata (KSh 2,000,000, commercial) and Bahati Greens (KSh 449,000). All are 50 x 100 plots.",
      link: { href: "/plots-for-sale-in-nakuru-county", label: "See Nakuru projects" },
    };
  }
  const place = officeQuestion ? undefined : Object.keys(OTHER_PLACES).find((t) => hasWord(text, [t]));
  if (place) {
    const near = byKey(OTHER_PLACES[place]);
    const name = place[0].toUpperCase() + place.slice(1);
    return {
      text: `We don’t have plots in ${name} right now. Our projects are in Nakuru County, Kitengela, Konza and Malindi. The closest option for you is ${near.name} at ${ksh(near.price)}.`,
      link: { href: near.link, label: `View ${near.name}` },
      project: near.key,
    };
  }

  /* Site visits, utilities, payments */
  if (includesAny(text, ASKS.visit)) {
    return {
      text: "Site visits are free. Malindi Phase Two runs visits every Friday and Bahati Greens any day; for Elementaita, Tumaini, NCC, Konza and Kitengela we arrange a day that suits you. Tell us the project and date on WhatsApp or call " + PHONE + " (Nakuru projects: " + NAKURU_PHONE + ").",
    };
  }

  if (includesAny(text, ["water", "electric", "power", "utilities"])) {
    return { text: "Yes. All our active projects have water and electricity. Ask about any project for its full details." };
  }

  if (includesAny(text, [...MONTHLY, "payment plan", "mpesa", "m-pesa", "bank"])) {
    return {
      text: "Every project has a deposit and then a set period for the balance: Elementaita within 1 year; Bahati Greens and Konza Ridge within 6 months; Tumaini, NCC, Kitengela Lush 4 and both Malindi phases within 3 months. You can pay the balance in parts within that period. Our team will share official payment details and agree a schedule with you on WhatsApp.",
    };
  }

  if (includesAny(text, ["deposit"]) && !includesAny(text, ["prices", "price", "cost"])) {
    return {
      text: "Deposits: Elementaita Estate KSh 300,000; Tumaini Estate KSh 500,000; NCC Ngata KSh 500,000; Bahati Greens KSh 150,000; Lush 4 Kitengela KSh 200,000; Konza Ridge KSh 150,000; Malindi Phase Two KSh 90,000 (our lowest); Malindi Phase One KSh 100,000. Ask about any project for its balance period.",
      link: { href: "/properties", label: "See all properties" },
    };
  }

  if (includesAny(text, ["prices", "price", "cost", "how much", "bei"])) {
    return {
      text: "Current prices: Malindi Phase Two 1/4 acre KSh 299,000; Malindi Phase One 1 acre KSh 400,000; Bahati Greens KSh 449,000; Konza Ridge KSh 499,000; Lush 4 Kitengela KSh 899,000; Tumaini Estate KSh 1,200,000; Elementaita Estate KSh 1,500,000; NCC Ngata KSh 2,000,000. Plots are 50 x 100 unless stated. Ask about any project for its deposit and payment plan.",
      link: { href: "/properties", label: "See all properties" },
    };
  }

  /* Company */
  if (includesAny(text, ["award", "recognition", "recognised", "recognized", "winning"])) {
    return {
      text: "Hyssop has 9 documented awards, including Best Land-Selling Company (Nation Property Awards, 2025), Most Trusted & Reliable Company (RESA, 2024), Most Credible Land-Selling Company of the Year (Dependable Brands Africa, 2024) and Company of the Year (NaBLA, 2022).",
      link: { href: "/awards", label: "See all awards" },
    };
  }

  if (includesAny(text, ["testimonial", "review", "client say", "clients say", "legit", "genuine", "scam", "trust", "real company", "reliable"])) {
    return {
      text: "Hyssop has issued 9,600+ title deeds to 8,600+ satisfied clients over more than 10 years, and holds 9 industry awards. You can read and watch real client stories on our testimonials page, and we always encourage a free site visit before you buy.",
      link: { href: "/testimonials", label: "Read client testimonials" },
    };
  }

  if (
    includesAny(text, ["diaspora", "abroad", "outside kenya", "overseas", "remote", "america", "canada", "dubai", "europe", "germany", "australia", "qatar", "saudi", "united kingdom", "london"]) ||
    hasWord(text, ["uk", "usa", "us\\.a", "uae"])
  ) {
    return {
      text: "Hyssop supports diaspora clients who want to invest in Kenyan land while living abroad. The team guides you remotely on available projects, pricing, documentation, payment steps, ownership verification, and title deed processing. Our team shares official payment details directly with you.",
      link: { href: "/diaspora", label: "Diaspora investing" },
    };
  }

  if (includesAny(text, ["job", "career", "vacanc", "hiring", "employ", "work with you", "work for"])) {
    return {
      text: "We’re hiring a Digital Strategist (applications close 31 December 2026) and Relationship Managers (open on an ongoing basis).",
      link: { href: "/careers", label: "See open roles" },
    };
  }

  if (includesAny(text, ["foundation", "charity", "donate", "community", "csr"])) {
    return { text: "The Hyssop Foundation is our community arm.", link: { href: "/foundation", label: "Visit Hyssop Foundation" } };
  }

  if (includesAny(text, ["ceo", "founder", "owner", "leadership", "who runs", "management"])) {
    return { text: "You can meet our CEO and leadership on the About Us page.", link: { href: "/about#leadership", label: "Our leadership" } };
  }

  if (includesAny(text, ["about hyssop", "tell me about hyssop", "who is hyssop", "what is hyssop", "who are you", "what do you do", "company", "hyssop"])) {
    return {
      text: "Hyssop Properties is an award-winning Kenyan land company. For over 10 years we’ve helped buyers at home and abroad own land with confidence: 18+ projects, 9,600+ title deeds issued and 8,600+ satisfied clients, with support from site visit to title deed.",
      link: { href: "/about", label: "About Hyssop" },
    };
  }

  if (includesAny(text, ["properties", "projects", "available", "land", "plots", "plot", "ploti", "shamba"])) {
    return {
      text: "Hyssop’s active projects are Elementaita Estate, Tumaini Estate, NCC (Ngata) and Bahati Greens in Nakuru County, Hyssop Acres Phase Two and Phase One in Malindi, Konza Ridge opposite Konza Technopolis, and Lush 4 in Kitengela.",
      link: { href: "/properties", label: "See all properties" },
    };
  }

  if (includesAny(text, ["title", "deed", "ownership", "documents", "documentation"])) {
    return {
      text: "Hyssop emphasizes secure ownership, clear documentation, and title deed delivery. The team supports clients from inquiry to verification, payment, documentation, and title processing. Kindly call us or contact us on WhatsApp for more information.",
    };
  }

  if (includesAny(text, ["cooperative", "co-operative", "loan", "savings", "save", "financing", "sacco"])) {
    return { text: "Hyssop Investment Co-operative helps clients save towards land ownership and may support quick, flexible loans using title deeds." };
  }

  if (includesAny(text, ["office", "offices", "location", "address", "branches", "where"])) {
    return { text: "Hyssop has offices in Nairobi, Nakuru, Kisii, and Malindi. Nairobi HQ is at Hyssop Center, Ridgeways Springs, Kiambu Road." };
  }

  if (includesAny(text, ["contact", "call", "phone", "whatsapp", "speak", "number", "talk", "agent", "human", "email"])) {
    return { text: "You can reach Hyssop on WhatsApp or call " + PHONE + ". For our Nakuru projects (Elementaita, Tumaini, NCC, Bahati), call the Nakuru office on " + NAKURU_PHONE + ". Tap “Continue on WhatsApp” below." };
  }

  return {
    text: "Sorry, I didn’t quite get that. Try asking “How much is Elementaita?”, “I have 500k, what can I buy?” or “Can I visit the site?”. For anything else, our team is on WhatsApp and " + PHONE + ".",
  };
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const lastProject = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi 👋 Ask me about Hyssop, projects, prices, title deeds, diaspora investment, offices, or contacts.",
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function sendMessage(customInput?: string) {
    const messageText = customInput || input;
    if (!messageText.trim() || typing) return;

    const reply = getBotResponse(messageText, lastProject.current);
    if (reply.project) lastProject.current = reply.project;

    setMessages((prev) => [...prev, { sender: "user", text: messageText }]);
    setInput("");
    setTyping(true);

    /* Short pause so the reply reads like a conversation. */
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: reply.text, link: reply.link }]);
      setTyping(false);
    }, 450);
  }

  return (
    <div className="fixed bottom-4 right-4 z-[99999] sm:bottom-6 sm:right-6">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Chat with us"
          title="Chat with us"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1f52] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-105 sm:h-14 sm:w-14"
        >
          <FaCommentDots className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      )}

      {open && (
        <div
          style={{
            width: "360px",
            height: "540px",
            maxWidth: "calc(100vw - 32px)",
            maxHeight: "calc(100vh - 48px)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            borderRadius: "22px",
            background: "#ffffff",
            border: "1px solid #e7ecf2",
            boxShadow: "0 20px 45px rgba(11,31,82,0.18)",
          }}
        >
          {/* HEADER */}
          <div className="flex shrink-0 items-center justify-between bg-[#0b1f52] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Hyssop Assistant</p>
              <p className="text-xs text-white/70">Quick property help</p>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="text-2xl leading-none text-white/80 hover:text-white"
            >
              ×
            </button>
          </div>

          {/* MESSAGES - ONLY THIS AREA SCROLLS */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              minHeight: 0,
            }}
          >
            <div className="space-y-3">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-5 ${
                    message.sender === "bot"
                      ? "bg-[#f3f6fa] text-[#0b1f52]"
                      : "ml-auto bg-[#0b1f52] text-white"
                  }`}
                >
                  <span className="whitespace-pre-line">{message.text}</span>
                  {message.link &&
                    (message.link.href.includes("?") ? (
                      <a
                        href={message.link.href}
                        className="mt-2 block font-semibold text-[#4a8c2f] underline underline-offset-2"
                      >
                        {message.link.label} →
                      </a>
                    ) : (
                      <Link
                        href={message.link.href}
                        onClick={() => setOpen(false)}
                        className="mt-2 block font-semibold text-[#4a8c2f] underline underline-offset-2"
                      >
                        {message.link.label} →
                      </Link>
                    ))}
                </div>
              ))}
              {typing && (
                <div className="w-fit rounded-2xl bg-[#f3f6fa] px-3 py-2 text-sm text-[#6c7b94]">
                  typing…
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* QUICK REPLIES + INPUT */}
          <div className="shrink-0 border-t border-[#e7ecf2] bg-white">
            <div className="flex flex-wrap gap-2 px-3 py-2">
              {["About Hyssop", "Projects", "Prices", "Diaspora"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(item)}
                    className="rounded-full bg-[#eef3f8] px-3 py-1 text-xs text-[#0b1f52]"
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <div className="border-t border-[#e7ecf2] p-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                  placeholder="Type a message..."
                  className="min-w-0 flex-1 rounded-full border border-[#dfe6ee] px-3 py-2 text-sm outline-none"
                />

                <button
                  onClick={() => sendMessage()}
                  className="rounded-full bg-[#8cc63f] px-4 py-2 text-sm font-semibold text-[#0b1f52]"
                >
                  Send
                </button>
              </div>

              <a
                href={
                  lastProject.current && NAKURU_KEYS.includes(lastProject.current)
                    ? NAKURU_WHATSAPP_URL
                    : WHATSAPP_URL
                }
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block rounded-full bg-[#25D366] px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Continue on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
