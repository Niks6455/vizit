"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Achievements() {
  const { achievements, ui } = useLocale().content;

  return (
    <section id="achievements" className="py-section">
      <div className="mx-auto w-full max-w-[90rem] px-6 md:px-12">
        <SectionHeading index="06" eyebrow={ui.achievements.eyebrow} title={ui.achievements.title} />

        <ol className="mt-14 border-t border-border">
          {achievements.map((item, index) => (
            <li
              key={item.title}
              data-animate="card"
              className="grid gap-3 border-b border-border py-8 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10"
            >
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {String(index + 1).padStart(2, "0")} — {item.place}
              </span>
              <div>
                <h3 className="font-display text-h3 leading-tight tracking-tight text-text">
                  {item.title}
                </h3>
                <p className="mt-2 font-mono text-sm text-muted">{item.event}</p>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:text-right">
                {item.org}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
