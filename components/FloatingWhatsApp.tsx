"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

/* Rendered once for every page by app/layout.tsx (pages must not
   add their own copy). Site-wide number +254 758 555 000; the
   Nakuru pages below use the Nakuru office number instead.
   Smaller on phones so it does not cover hero text. */
const WHATSAPP_NUMBER = "254758555000";
const NAKURU_NUMBER = "254758707050";

const NAKURU_PATHS = [
  "/properties/plots-for-sale-in-elementaita-nakuru",
  "/properties/plots-for-sale-in-tumaini-nakuru",
  "/properties/plots-for-sale-in-bahati-nakuru",
  "/plots-for-sale-in-nakuru", // NCC
  "/plots-for-sale-in-nakuru-county",
];

export default function FloatingWhatsApp({ number }: { number?: string }) {
  const pathname = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const whatsapp =
    number ?? (NAKURU_PATHS.includes(pathname) ? NAKURU_NUMBER : WHATSAPP_NUMBER);

  return (
    <a
      href={`https://wa.me/${whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 left-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-105 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
    >
      <FaWhatsapp className="h-5 w-5 sm:h-6 sm:w-6" />
    </a>
  );
}
