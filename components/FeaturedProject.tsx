import Image from "next/image";
import Link from "next/link";

export type FeaturedProjectData = {
  title: string;
  image: string;
  desc: string;
  location: string;
  size: string;
  price: string;
  priceLabel: string;
  tag: string;
  badge: string;
  note: string;
  link: string;
};

export default function FeaturedProject({
  title,
  image,
  desc,
  location,
  size,
  price,
  priceLabel,
  tag,
  badge,
  note,
  link,
}: FeaturedProjectData) {
  return (
    <div className="grid items-stretch gap-8 rounded-[2rem] border border-[#e8eef5] bg-[#f8fafc] p-4 sm:p-6 lg:grid-cols-2 lg:p-8">
      {/* MOBILE: text/badges before image */}
      <div className="lg:hidden">
        <div className="mb-3 inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0b1f52] shadow-sm">
          {badge}
        </div>

        <div className="mb-4 rounded-[1.25rem] bg-[#0b1f52] px-4 py-4 text-white shadow-lg">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8cc63f]">
            Starting Price
          </p>

          <p className="text-xl font-bold leading-tight">{price}</p>

          <p className="mt-1 text-xs text-white/75">{priceLabel}</p>
        </div>
      </div>

      <Link href={link} className="block">
        <div className="relative h-[420px] w-full cursor-pointer overflow-hidden rounded-[1.5rem] bg-[#f3f6f9] sm:h-[500px]">
          <Image
            src={image}
            alt={`${title} by Hyssop Properties`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={95}
            className="object-cover"
          />

          {/* DESKTOP ONLY: text on image */}
          <div className="absolute left-4 top-4 z-10 hidden flex-col items-start gap-2 lg:flex">
            <div className="rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0b1f52] shadow-sm backdrop-blur-sm">
              {badge}
            </div>

            <div className="min-w-[210px] rounded-2xl bg-[#0b1f52]/90 px-4 py-3 text-white shadow-lg backdrop-blur-sm">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8cc63f]">
                Starting Price
              </p>

              <p className="text-xl font-bold leading-tight">{price}</p>

              <p className="mt-1 text-xs text-white/75">{priceLabel}</p>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex flex-col justify-center lg:pl-4">
        <div className="mb-5 inline-flex w-fit rounded-full bg-[#8cc63f]/15 px-4 py-2 text-xs font-bold text-[#4c7d16]">
          {tag}
        </div>

        <h3 className="mb-4 text-3xl font-bold sm:text-4xl">{title}</h3>

        <p className="mb-6 leading-7 text-gray-600">{desc}</p>

        <div className="mb-7 grid gap-3 sm:grid-cols-3">
          <Fact label="Location" value={location} />
          <Fact label="Plot Size" value={size} />
          <Fact label="Price" value={price} />
        </div>

        <p className="mb-7 text-sm leading-6 text-gray-500">{note}</p>

        <Link href={link}>
          <button className="rounded-full bg-[#7ab62f] px-7 py-3 font-semibold text-[#0b1f52] transition hover:scale-105">
            View Project
          </button>
        </Link>
      </div>
    </div>
  );
}

export function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#e8eef5] bg-white p-4">
      <p className="mb-1 text-xs text-gray-500">{label}</p>
      <p className="font-bold text-[#0b1f52]">{value}</p>
    </div>
  );
}
