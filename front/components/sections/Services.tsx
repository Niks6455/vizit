"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Roadmap with a traveling impulse: a glow runs circle → circle,
 * lighting the active step title in a loop.
 */
export function Services() {
  const { services } = useLocale().content;
  const steps = services.steps;
  const count = steps.length;

  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);
  const [pulseLeft, setPulseLeft] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Impulse sits on the connector line under the active circle — never over the digit
  const syncPulse = (index: number) => {
    const track = trackRef.current;
    const node = nodeRefs.current[index];
    if (!track || !node) return;
    const tr = track.getBoundingClientRect();
    const nr = node.getBoundingClientRect();
    setPulseLeft(nr.left - tr.left + nr.width / 2);
  };

  useEffect(() => {
    syncPulse(active);
    const onResize = () => syncPulse(active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, count]);

  useEffect(() => {
    if (!inView || count === 0) return;
    const dwell = reduceMotion ? 3200 : 2200;
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setActive((prev) => (prev + 1) % count);
    }, dwell);
    return () => window.clearInterval(id);
  }, [inView, count, reduceMotion]);

  return (
    <section id="services" ref={sectionRef} className="py-section">
      <div className="mx-auto w-full max-w-[90rem] px-6 md:px-12">
        <SectionHeading index="02" eyebrow={services.eyebrow} title={services.title} />
        <p data-animate="about-para" className="mt-8 max-w-2xl leading-relaxed text-muted">
          {services.intro}
        </p>

        <div
          data-animate="card"
          className="mt-14 rounded-card border border-border bg-surface p-6 md:p-10"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            {services.roadmapLabel}
          </p>

          {/* Desktop horizontal roadmap */}
          <div ref={trackRef} className="relative mt-10 hidden md:block">
            <div
              aria-hidden
              className="pointer-events-none absolute top-[1.35rem] right-[8%] left-[8%] h-px bg-border"
            />
            {/* Progress fill along the line up to active */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-[1.35rem] left-[8%] z-0 h-px bg-accent/70 transition-[width] duration-700 ease-out"
              style={{
                width:
                  count > 1
                    ? `calc(${(active / (count - 1)) * 84}% )`
                    : "0%",
              }}
            />

            {/* Impulse bead on the line — under the circles, not on the digit */}
            <div
              aria-hidden
              className={clsx(
                "pointer-events-none absolute top-[1.35rem] z-[1] -translate-x-1/2 -translate-y-1/2 transition-[left] duration-700 ease-out",
                pulseLeft == null ? "opacity-0" : "opacity-100",
              )}
              style={{ left: pulseLeft ?? 0 }}
            >
              <span className="absolute inset-0 -m-2 rounded-full bg-accent/20 blur-sm" />
              <span className="relative block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(214,255,63,0.8)]" />
            </div>

            <ol className="relative z-10 grid grid-cols-6 gap-6">
              {steps.map((step, index) => {
                const isActive = index === active;
                const isPast = index < active;
                return (
                  <li key={step.title} className="relative text-center">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      className="group w-full"
                      aria-pressed={isActive}
                    >
                      <div
                        ref={(el) => {
                          nodeRefs.current[index] = el;
                        }}
                        className={clsx(
                          "relative z-10 mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border bg-base font-mono text-xs transition-all duration-500",
                          isActive
                            ? "scale-110 border-accent text-accent shadow-[0_0_24px_rgba(214,255,63,0.45)] ring-2 ring-accent/30"
                            : isPast
                              ? "border-accent/60 text-accent"
                              : "border-accent/40 text-accent/70 group-hover:border-accent/70",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <h3
                        className={clsx(
                          "font-display text-lg tracking-tight transition-colors duration-500",
                          isActive ? "text-accent" : "text-text",
                        )}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={clsx(
                          "mt-2 text-sm leading-relaxed transition-opacity duration-500",
                          isActive ? "text-muted opacity-100" : "text-muted opacity-55",
                        )}
                      >
                        {step.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Mobile vertical */}
          <div className="relative mt-8 md:hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute top-3 bottom-3 left-[1.3rem] w-px bg-border"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute top-3 left-[1.3rem] w-px bg-accent/70 transition-[height] duration-700 ease-out"
              style={{
                height:
                  count > 1
                    ? `calc(${(active / (count - 1)) * 100}% - 0.75rem)`
                    : "0",
              }}
            />
            <ol className="space-y-0">
              {steps.map((step, index) => {
                const isActive = index === active;
                return (
                  <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      className="flex w-full gap-4 text-left"
                      aria-pressed={isActive}
                    >
                      <div
                        className={clsx(
                          "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-base font-mono text-xs transition-all duration-500",
                          isActive
                            ? "border-accent text-accent shadow-[0_0_20px_rgba(214,255,63,0.4)]"
                            : "border-accent/40 text-accent",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="pt-1">
                        <h3
                          className={clsx(
                            "font-display text-lg tracking-tight transition-colors duration-500",
                            isActive ? "text-accent" : "text-text",
                          )}
                        >
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {services.modes.map((mode) => (
            <article
              key={mode.title}
              data-animate="card"
              className="rounded-card border border-border bg-surface p-7 transition-colors duration-500 hover:border-accent/40 md:p-8"
            >
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.25em] text-accent">
                {mode.eyebrow}
              </p>
              <h3 className="mt-4 font-display text-h3 leading-tight tracking-tight text-text">
                {mode.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{mode.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
