"use client";

import { useEffect, useRef, useState } from "react";

/* Same count-up as the homepage stats strip.
   Starts at the real number, so the server HTML always holds
   the true figure (crawlers and AI read 18+, 9,600+, 8,600+, 9).
   The animation only runs in the browser, once in view. */
export default function CountUp({
  end,
  suffix = "",
}: {
  end: number;
  suffix?: string;
}) {
  const [value, setValue] = useState(end);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const from = Math.round(end * 0.6);
        const duration = 1200;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(from + (end - from) * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setValue(end);
    };
  }, [end]);

  return (
    <span ref={ref}>
      {new Intl.NumberFormat("en-US").format(value)}
      {suffix}
    </span>
  );
}
