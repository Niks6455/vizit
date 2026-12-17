"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface MarqueeProps {
  items: readonly string[];
  separator?: string;
  className?: string;
  /** Reverse base direction */
  reverse?: boolean;
  /** Seconds for one loop at rest */
  speed?: number;
}

function Sequence({
  items,
  separator,
  times,
  sample,
}: {
  items: readonly string[];
  separator: string;
  times: number;
  sample?: boolean;
}) {
  return (
    <span
      aria-hidden
      data-marquee-sample={sample ? "" : undefined}
      className="flex shrink-0 items-center"
    >
      {Array.from({ length: times }, (_, copy) =>
        items.map((item, i) => (
          <span key={`${copy}-${i}`} className="flex shrink-0 items-center">
            <span className="px-5">{item}</span>
            <span className="text-current/50">{separator}</span>
          </span>
        )),
      )}
    </span>
  );
}

/**
 * Infinite ticker that reacts to scroll velocity — speeds up, skews,
 * and flips direction with fast scrolling. Static strip under
 * reduced motion.
 *
 * Content is repeated until one half is wider than the viewport, then
 * doubled so `xPercent: ±50` loops without a visible gap.
 */
export function Marquee({
  items,
  separator = "·",
  className,
  reverse,
  speed = 22,
}: MarqueeProps) {
  const scope = useRef<HTMLDivElement>(null);
  /** How many item-cycles fit in one seamless half */
  const [cyclesPerHalf, setCyclesPerHalf] = useState(2);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    const measure = () => {
      const sample = root.querySelector<HTMLElement>("[data-marquee-sample]");
      if (!sample) return;
      const viewport = root.clientWidth;
      const unit = sample.scrollWidth / Math.max(1, cyclesPerHalf);
      if (unit <= 0 || viewport <= 0) return;
      // One half must be at least as wide as the viewport (+1 for safety).
      const next = Math.max(2, Math.ceil(viewport / unit) + 1);
      setCyclesPerHalf((prev) => (prev === next ? prev : next));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items, cyclesPerHalf]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = scope.current?.querySelector("[data-marquee-track]");
        if (!track) return;

        const tween = gsap.to(track, {
          xPercent: reverse ? 50 : -50,
          duration: speed,
          ease: "none",
          repeat: -1,
        });

        const skewTo = gsap.quickTo(track, "skewX", {
          duration: 0.4,
          ease: "power2.out",
        });
        let rate = 1;
        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            const v = self.getVelocity();
            rate = gsap.utils.clamp(-4, 4, 1 + v / 600);
            skewTo(gsap.utils.clamp(-8, 8, v / 250));
          },
        });
        const tick = () => {
          tween.timeScale(gsap.utils.interpolate(tween.timeScale(), rate, 0.08));
          rate = gsap.utils.interpolate(rate, 1, 0.04);
        };
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          st.kill();
          tween.kill();
        };
      });
    },
    { scope, dependencies: [reverse, speed, cyclesPerHalf, items] },
  );

  return (
    <div ref={scope} className={clsx("overflow-hidden whitespace-nowrap", className)}>
      <div data-marquee-track className="flex w-max will-change-transform">
        <Sequence items={items} separator={separator} times={cyclesPerHalf} sample />
        <Sequence items={items} separator={separator} times={cyclesPerHalf} />
      </div>
      <span className="sr-only">{items.join(", ")}</span>
    </div>
  );
}
