"use client";

import { FormEvent, useState } from "react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa6";

/* Same fields and WhatsApp hand-off as before, in a compact
   two-panel card: navy intro on the left, form on the right.
   Stacks on phones. */
export default function ContactRequestForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function update(field: keyof typeof formData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = `Hello Hyssop Properties, I would like to be contacted.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Message: ${
      formData.message ||
      "Please contact me with more information about Hyssop Properties."
    }`;

    window.open(
      `https://wa.me/254707666000?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#e3e9f1] bg-[#f8fafc] px-4 py-2.5 text-sm text-[#0b1f52] outline-none transition placeholder:text-[#9aa6b8] focus:border-[#7ab62f] focus:bg-white focus:ring-2 focus:ring-[#8cc63f]/20";
  const labelClass = "mb-1.5 block text-xs font-semibold text-[#0b1f52]";
  const optional = (
    <span className="font-normal text-[#8a96a8]"> (optional)</span>
  );

  return (
    <section className="bg-[#f7f9fc] px-6 py-14 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_rgba(11,31,82,0.10)] ring-1 ring-[#e7edf4] md:grid-cols-[0.85fr_1.15fr]">
        {/* INTRO */}
        <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-[#0b1f52] px-7 py-8 text-white sm:px-9 sm:py-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#8cc63f]/10"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8cc63f]">
              Request a call back
            </p>

            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              Want us to contact you?
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/70">
              Leave your details and our team will guide you on projects,
              prices, site visits and paperwork.
            </p>
          </div>

          <ul className="relative space-y-3 text-sm">
            <li>
              <a
                href="tel:+254707666000"
                className="flex items-center gap-3 text-white/85 transition hover:text-[#8cc63f]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                  <FaPhone className="text-[11px]" />
                </span>
                +254 707 666 000
              </a>
            </li>
            <li>
              <a
                href="mailto:info@hyssopproperties.com"
                className="flex items-center gap-3 text-white/85 transition hover:text-[#8cc63f]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                  <FaEnvelope className="text-[11px]" />
                </span>
                info@hyssopproperties.com
              </a>
            </li>
          </ul>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="px-7 py-8 sm:px-9 sm:py-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className={labelClass}>Name *</span>
              <input
                required
                value={formData.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Email *</span>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className={inputClass}
              />
            </label>

            <label className="sm:col-span-2">
              <span className={labelClass}>Phone number{optional}</span>
              <input
                type="tel"
                value={formData.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="+254 7XX XXX XXX"
                autoComplete="tel"
                className={inputClass}
              />
            </label>

            <label className="sm:col-span-2">
              <span className={labelClass}>Message{optional}</span>
              <textarea
                value={formData.message}
                onChange={(event) => update("message", event.target.value)}
                placeholder="Which project or area are you interested in?"
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7ab62f] px-7 py-3 text-sm font-bold text-[#0b1f52] transition hover:bg-[#8cc63f]"
          >
            <FaWhatsapp className="text-base" />
            Request to be contacted
          </button>

          <p className="mt-3 text-center text-[11px] leading-5 text-[#8a96a8]">
            Your request opens in WhatsApp so our team can reply directly.
          </p>
        </form>
      </div>
    </section>
  );
}
