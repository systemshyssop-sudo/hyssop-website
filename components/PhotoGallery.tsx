"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";

/* =========================================================
   Tap-to-enlarge photo gallery, used on /foundation and
   /diaspora. No sideways scrolling anywhere:
   - "strip": small static 2-column grid of extra photos, each
     at its own shape (never cropped).
   - "wall": masonry wall (2 columns on phones, 3 on desktop).
   - "posters": posters at their own shape, each one large and
     readable (one per row), used on phones in the tour cards.
   - "photos": static 2-column grid at each photo's own shape
     (never cropped); wide photos take the full row. Used on
     phones after a tour's text.
   - "grid": even 4:5 tiles (2 columns on phones, 4 on desktop),
     for photos of unknown size.
   - "tour": desktop only: posters column + photo column.
   Tapping any photo opens a full-screen viewer with
   previous / next, swipe, arrow keys and Esc.
========================================================== */

export type GalleryPhoto = {
  src: string;
  alt: string;
  /* Leave width/height out for photos of unknown size: they are
     then shown in fixed 4:5 tiles ("grid" layout). */
  width?: number;
  height?: number;
  poster?: boolean;
};

type Layout = "strip" | "wall" | "grid" | "tour" | "posters" | "photos";

export default function PhotoGallery({
  photos,
  layout = "strip",
  label,
}: {
  photos: GalleryPhoto[];
  layout?: Layout;
  label: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      {layout === "strip" && <Strip photos={photos} onOpen={setOpen} label={label} />}
      {layout === "wall" && <Wall photos={photos} onOpen={setOpen} label={label} />}
      {layout === "grid" && <Grid photos={photos} onOpen={setOpen} label={label} />}
      {layout === "posters" && <Posters photos={photos} onOpen={setOpen} label={label} />}
      {layout === "photos" && <Photos photos={photos} onOpen={setOpen} label={label} />}
      {layout === "tour" && <Tour photos={photos} onOpen={setOpen} label={label} />}

      {open !== null && (
        <Viewer
          photos={photos}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}

/* =========================================================
   MobileWrap (phones only; desktop keeps its own layout).
   Text and photos together, with no blank gaps:
   - each tall (portrait) photo floats beside a paragraph, about
     40% wide, and the text wraps around it. Sides alternate,
     starting with `side`.
   - wide photos go full width under the text; two of the same
     shape sit side by side.
   Photos are never cropped and open full screen on tap.
========================================================== */

export function MobileWrap({
  photos,
  paragraphs,
  side = "left",
  label,
  textClassName = "text-[15px] leading-7 text-[#4b5872]",
}: {
  photos: GalleryPhoto[];
  paragraphs: ReactNode[];
  side?: "left" | "right";
  label: string;
  textClassName?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const ratio = (p: GalleryPhoto) => (p.width ?? 1) / (p.height ?? 1);
  const indexed = photos.map((photo, index) => ({ photo, index }));
  const tall = indexed.filter(({ photo }) => ratio(photo) < 0.9);
  const floated = tall.slice(0, paragraphs.length);
  const below = indexed.filter((item) => !floated.includes(item));
  const pairBelow =
    below.length === 2 && Math.abs(ratio(below[0].photo) - ratio(below[1].photo)) < 0.08;

  return (
    <div aria-label={label}>
      {paragraphs.map((text, i) => {
        const item = floated[i];
        const left = (i % 2 === 0) === (side === "left");
        return (
          <div key={i} className={`flow-root ${i > 0 ? "mt-4" : ""}`}>
            {item && (
              <Thumb
                photo={item.photo}
                index={item.index}
                onOpen={setOpen}
                fill={false}
                className={`mb-2 w-[40%] ${left ? "float-left mr-3.5" : "float-right ml-3.5"}`}
                sizes="40vw"
              />
            )}
            <p className={textClassName}>{text}</p>
          </div>
        );
      })}

      {below.length > 0 && (
        <ul className={`mt-4 grid items-start gap-2 ${pairBelow ? "grid-cols-2" : "grid-cols-1"}`}>
          {below.map(({ photo, index }) => (
            <li key={photo.src}>
              <Thumb
                photo={photo}
                index={index}
                onOpen={setOpen}
                fill={false}
                className="w-full"
                sizes={pairBelow ? "50vw" : "100vw"}
              />
            </li>
          ))}
        </ul>
      )}

      {open !== null && (
        <Viewer photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </div>
  );
}

type ViewProps = {
  photos: GalleryPhoto[];
  onOpen: (index: number) => void;
  label: string;
};

function Thumb({
  photo,
  index,
  onOpen,
  className,
  sizes,
  fill = true,
}: {
  photo: GalleryPhoto;
  index: number;
  onOpen: (index: number) => void;
  className: string;
  sizes: string;
  fill?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Enlarge photo: ${photo.alt}`}
      className={`group relative block overflow-hidden rounded-2xl bg-[#e9edf3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cc63f] ${className}`}
    >
      {fill || !photo.width || !photo.height ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className={`transition duration-500 group-hover:scale-[1.03] ${
            photo.poster ? "object-contain" : "object-cover"
          }`}
        />
      ) : (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
        />
      )}
    </button>
  );
}

function Strip({ photos, onOpen, label }: ViewProps) {
  return (
    <ul aria-label={label} className="grid grid-cols-2 items-start gap-2 lg:gap-3">
      {photos.map((photo, index) => (
        <li key={photo.src}>
          <Thumb
            photo={photo}
            index={index}
            onOpen={onOpen}
            fill={false}
            className="w-full"
            sizes="(max-width: 1024px) 50vw, 280px"
          />
        </li>
      ))}
    </ul>
  );
}

function Posters({ photos, onOpen, label }: ViewProps) {
  return (
    <ul aria-label={label} className="mx-auto grid max-w-[300px] gap-4">
      {photos.map((photo, index) => (
        <li key={photo.src}>
          <Thumb
            photo={photo}
            index={index}
            onOpen={onOpen}
            fill={false}
            className="w-full bg-white shadow-[0_10px_28px_rgba(11,31,82,0.12)]"
            sizes="300px"
          />
        </li>
      ))}
    </ul>
  );
}

function Photos({ photos, onOpen, label }: ViewProps) {
  return (
    <ul aria-label={label} className="grid grid-cols-2 items-start gap-2">
      {photos.map((photo, index) => {
        const wide = (photo.width ?? 1) / (photo.height ?? 1) > 1.2;
        return (
          <li key={photo.src} className={wide ? "col-span-2" : ""}>
            <Thumb
              photo={photo}
              index={index}
              onOpen={onOpen}
              fill={false}
              className="w-full"
              sizes={wide ? "100vw" : "50vw"}
            />
          </li>
        );
      })}
    </ul>
  );
}

function Wall({ photos, onOpen, label }: ViewProps) {
  return (
    <ul aria-label={label} className="columns-2 gap-3 lg:columns-3 lg:gap-4">
      {photos.map((photo, index) => (
        <li key={photo.src} className="mb-3 break-inside-avoid lg:mb-4">
          <Thumb
            photo={photo}
            index={index}
            onOpen={onOpen}
            fill={false}
            className="w-full"
            sizes="(max-width: 1024px) 50vw, 380px"
          />
        </li>
      ))}
    </ul>
  );
}

function Grid({ photos, onOpen, label }: ViewProps) {
  return (
    <ul aria-label={label} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {photos.map((photo, index) => (
        <li key={photo.src}>
          <Thumb
            photo={photo}
            index={index}
            onOpen={onOpen}
            className="aspect-[4/5] w-full"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          />
        </li>
      ))}
    </ul>
  );
}

function Tour({ photos, onOpen, label }: ViewProps) {
  const posters = photos
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => photo.poster);
  const shots = photos
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => !photo.poster);

  return (
    <>
      {/* Desktop: posters in a column, photos in a grid */}
      <div className="grid grid-cols-[0.9fr_1.1fr] gap-4">
        <ul aria-label={`${label}: posters`} className="grid gap-4">
          {posters.map(({ photo, index }) => (
            <li key={photo.src}>
              <Thumb
                photo={photo}
                index={index}
                onOpen={onOpen}
                className="aspect-[4/5] w-full bg-white"
                sizes="320px"
              />
            </li>
          ))}
        </ul>
        <ul aria-label={`${label}: photos`} className="grid auto-rows-fr gap-4">
          {shots.map(({ photo, index }) => (
            <li key={photo.src} className="min-h-[150px]">
              <Thumb
                photo={photo}
                index={index}
                onOpen={onOpen}
                className="h-full w-full"
                sizes="380px"
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Viewer({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const count = photos.length;
  const photo = photos[index];
  const [touchX, setTouchX] = useState<number | null>(null);

  const go = useCallback(
    (step: number) => onIndex((index + step + count) % count),
    [index, count, onIndex]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[100000] flex flex-col bg-[#050d24]"
      onTouchStart={(event) => setTouchX(event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (touchX === null) return;
        const delta = event.changedTouches[0].clientX - touchX;
        if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
        setTouchX(null);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white lg:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-white/60">
          {index + 1} / {count}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg text-white transition hover:bg-white/20"
        >
          <FaXmark aria-hidden />
        </button>
      </div>

      <div className="relative flex-1" onClick={onClose}>
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="object-contain px-2 lg:px-24"
          onClick={(event) => event.stopPropagation()}
        />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                go(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 lg:left-6"
            >
              <FaChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                go(1);
              }}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 lg:right-6"
            >
              <FaChevronRight aria-hidden />
            </button>
          </>
        )}
      </div>

      <p className="px-6 py-4 text-center text-sm text-white/75">{photo.alt}</p>
    </div>
  );
}
