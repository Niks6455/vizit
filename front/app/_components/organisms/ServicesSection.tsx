"use client";

import { useLocale } from "../../_i18n/LocaleProvider";
import { Card } from "../molecules/Card";
import { Section } from "../molecules/Section";

export function ServicesSection() {
  const { t } = useLocale();
  const { services } = t;

  return (
    <Section id="services" eyebrow={services.eyebrow} title={services.title}>
      <p
        data-stagger
        className="mb-8 max-w-3xl text-[15px] leading-8 text-(--muted)"
      >
        {services.intro}
      </p>

      <Card className="relative overflow-hidden p-5 sm:p-6 md:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[rgba(145,255,0,0.08)] blur-3xl"
          aria-hidden="true"
        />

        <div
          data-stagger
          className="mb-6 text-[12px] tracking-[0.18em] text-(--muted-2)"
        >
          {services.roadmapLabel}
        </div>

        {/* Desktop / tablet: horizontal roadmap */}
        <div className="relative hidden md:block">
          <div
            className="pointer-events-none absolute left-[8%] right-[8%] top-[22px] h-px bg-[linear-gradient(to_right,rgba(145,255,0,0.35),rgba(255,255,255,0.12),rgba(145,255,0,0.35))]"
            aria-hidden="true"
          />
          <ol className="relative grid grid-cols-6 gap-3">
            {services.steps.map((step, index) => (
              <li
                key={step.title}
                data-stagger
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(145,255,0,0.35)] bg-[#0a0a0a] text-[13px] font-semibold text-(--accent) shadow-[0_0_24px_rgba(145,255,0,0.12)]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="text-[14px] font-semibold tracking-[-0.02em] text-foreground">
                  {step.title}
                </div>
                <p className="mt-2 text-[12px] leading-5 text-(--muted)">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="relative md:hidden">
          <div
            className="pointer-events-none absolute bottom-3 left-[15px] top-3 w-px bg-[linear-gradient(to_bottom,rgba(145,255,0,0.4),rgba(255,255,255,0.1),rgba(145,255,0,0.25))]"
            aria-hidden="true"
          />
          <ol className="relative space-y-0">
            {services.steps.map((step, index) => (
              <li
                key={step.title}
                data-stagger
                className="relative flex gap-4 pb-6 last:pb-0"
              >
                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(145,255,0,0.35)] bg-[#0a0a0a] text-[11px] font-semibold text-(--accent)">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="min-w-0 pt-0.5">
                  <div className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
                    {step.title}
                  </div>
                  <p className="mt-1 text-[13px] leading-6 text-(--muted)">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {services.modes.map((mode) => (
          <Card key={mode.title} className="p-5 sm:p-6 md:p-6">
            <div
              data-stagger
              className="text-[12px] tracking-[0.18em] text-(--muted-2)"
            >
              {mode.eyebrow}
            </div>
            <div
              data-stagger
              className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-foreground"
            >
              {mode.title}
            </div>
            <p
              data-stagger
              className="mt-3 text-[14px] leading-7 text-(--muted)"
            >
              {mode.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
