"use client";

import { FaWhatsapp } from "react-icons/fa";

/* One number on every page, per the 2026 Website Update Brief
   (the old NCC-only number +254 723 032 522 is retired).
   Smaller on phones so it does not cover hero text. */
const WHATSAPP_NUMBER = "254707666000";

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 left-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-105 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
    >
      <FaWhatsapp className="h-5 w-5 sm:h-6 sm:w-6" />
    </a>
  );
}
