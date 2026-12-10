import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/app/properties/listings";

/* =========================================================
   Shared property pieces used by /properties and the homepage,
   so both always show the same card and tile design.
========================================================== */

export function LocationTile({
  name,
  image,
  count,
}: {
  name: string;
  image: string;
  count: number;
}) {
  return (
    <div className="group relative h-36 overflow-hidden rounded-2xl bg-[#e8eef5] sm:h-44 lg:h-48">
      <Image
        src={image}
        alt={`Plots for sale in ${name}`}
        fill
        sizes="(max-width: 1024px) 50vw, 25vw"
        quality={85}
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

      <p className="absolute left-4 top-3 text-sm font-bold uppercase tracking-[0.14em] text-white sm:text-base">
        {name}
      </p>

      <p className="absolute bottom-3 left-4 text-xs font-semibold text-white/90 sm:text-sm">
        {count} available
      </p>

      <span
        className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-sm text-[#0b1f52] transition group-hover:bg-[#7ab62f]"
        aria-hidden="true"
      >
        →
      </span>
    </div>
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={listing.link}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#e8eef5] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden bg-[#e8eef5]">
        <Image
          src={listing.image}
          alt={`${listing.title}, ${listing.location}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={85}
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${
            listing.featured
              ? "bg-[#0b1f52] text-white"
              : "bg-white/95 text-[#0b1f52]"
          }`}
        >
          {listing.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-4 pt-4">
        <h3 className="text-lg font-bold leading-snug group-hover:text-[#4c7d16]">
          {listing.title}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0 text-[#7ab62f]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          {listing.location}
        </p>

        <p className="mb-4 mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
          {listing.blurb}
        </p>

        <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-[#e8eef5] pt-4 text-[#0b1f52]">
          <CardStat label="Size" value={listing.size} />
          <CardStat label="Price" value={listing.price} />
          <CardStat label="Deposit" value={listing.deposit} />
        </dl>
      </div>
    </Link>
  );
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] uppercase tracking-[0.14em] text-gray-400">
        {label}
      </dt>
      <dd className="mt-0.5 truncate text-[13px] font-semibold">{value}</dd>
    </div>
  );
}
