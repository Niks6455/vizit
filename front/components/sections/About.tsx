"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { about, person, ui } = useLocale().content;

  return (
    <section id="about" className="py-section">
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-6 md:grid-cols-[2fr_3fr] md:gap-20 md:px-12">
        <div data-animate="about-portrait" className="relative max-w-md">
          <div className="flex aspect-square flex-col justify-between overflow-hidden rounded-card border border-border bg-surface p-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              {person.location}
            </p>
            <p className="font-display text-[clamp(5rem,12vw,8rem)] font-bold leading-none tracking-tight text-text">
              {person.monogram}
              <span className="text-accent">.</span>
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
              {person.role}
            </p>
          </div>
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-card border border-accent/30"
          />
        </div>

        <div>
          <SectionHeading index="01" eyebrow={ui.about.eyebrow} title={ui.about.title} />
          <p
            data-animate="fill-text"
            className="mt-10 max-w-2xl font-display text-h3 leading-snug tracking-tight text-text"
          >
            {about.statement}
          </p>
          <div className="mt-8 space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-animate="about-para" className="max-w-2xl leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6">
            {about.stats.map((stat) => (
              <li key={stat} className="font-mono text-xs uppercase tracking-[0.2em] text-text">
                {stat}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
