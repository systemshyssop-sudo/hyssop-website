"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

/* Asset paths match the current live page (public/hyssop/testimonials/).
   Note the upper-case .PNG on posters 2, 4 and 7: paths are case-sensitive
   on the live server. */
const T = "/hyssop/testimonials";

const videos = [
  { src: `${T}/1.mp4` },
  { src: `${T}/2.mp4`, poster: `${T}/poster2.PNG` },
  { src: `${T}/3.mp4`, poster: `${T}/poster3.png` },
  { src: `${T}/4.mp4`, poster: `${T}/poster4.PNG` },
  { src: `${T}/5.mp4`, poster: `${T}/poster5.png` },
  { src: `${T}/6.mp4` },
  { src: `${T}/7.mp4`, poster: `${T}/poster7.PNG` },
];

const photos = [
  "1.png", "02.png", "3.png", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "80.png",
  "9.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.jpg", "16.png",
].map((file) => `${T}/${file}`);

/* ---------------------------------------------------------
   CLIENT VIDEOS
   Mobile: swipeable row of portrait cards.
   Desktop: 4 columns in a narrower row.
   Only one video plays at a time.
---------------------------------------------------------- */
export function ClientVideos() {
  const pauseOthers = (event: React.SyntheticEvent<HTMLVideoElement>) => {
    document.querySelectorAll<HTMLVideoElement>("video[data-testimonial]").forEach((v) => {
      if (v !== event.currentTarget) v.pause();
    });
  };

  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-4 sm:-mx-8 sm:px-8 lg:mx-auto lg:grid lg:max-w-5xl lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
      {videos.map((video, i) => (
        <figure
          key={video.src}
          className="w-[56vw] max-w-[230px] shrink-0 snap-start lg:w-auto lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-[#0b1f52] shadow-[0_12px_30px_rgba(11,31,82,0.14)] ring-1 ring-[#0b1f52]/5">
            <video
              data-testimonial
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              onPlay={pauseOthers}
              aria-label={`Hyssop Properties client testimonial ${i + 1}`}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#65728a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8cc63f]" aria-hidden="true" />
            Client story {String(i + 1).padStart(2, "0")}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------
   OWNERSHIP GALLERY
   Mobile: 3 columns. Desktop: 6 columns. Tap any photo to open the lightbox (arrows / Esc).
---------------------------------------------------------- */
export function OwnershipGallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((cur) =>
        cur === null ? cur : (cur + dir + photos.length) % photos.length
      ),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6 lg:gap-4">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className="group relative aspect-square overflow-hidden rounded-[14px] bg-[#e9edf3]"
            aria-label={`Open title deed photo ${i + 1}`}
          >
            <Image
              src={src}
              alt={`Hyssop Properties title deed client ${i + 1}`}
              fill
              sizes="(max-width: 1024px) 33vw, 16vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#061531]/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Title deed photo, enlarged"
          className="fixed inset-0 z-[2147483002] flex items-center justify-center bg-[#061531]/95 p-4"
          onClick={close}
        >
          <div
            className="relative h-[78vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[active]}
              alt={`Hyssop Properties title deed client ${active + 1}, enlarged`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
          >
            Close ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-xl text-white hover:bg-white/20"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-xl text-white hover:bg-white/20"
          >
            ›
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-[0.2em] text-white/60">
            {active + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
