"use client";

import { useLocale } from "../../_i18n/LocaleProvider";
import { reachGoal } from "../../_lib/mailRuPixel";
import { formatLink } from "../../_utils/formatLink";
import { Chip } from "../atoms/Chip";
import { Card } from "../molecules/Card";
import { Section } from "../molecules/Section";

export function AboutSection() {
  const { profile, t } = useLocale();

  return (
    <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
        <Card className="p-5 sm:p-6 md:col-span-7 md:p-7">
          <p data-stagger className="text-[15px] leading-8 text-(--muted)">
            {t.about.body}
          </p>
          <div data-stagger className="mt-6 flex flex-wrap gap-2">
            {t.about.chips.map((chip, idx) => (
              <Chip key={chip} tone={idx === 0 ? "accent" : "neutral"}>
                {chip}
              </Chip>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6 md:col-span-5 md:p-7">
          <div
            data-stagger
            className="text-[12px] tracking-[0.18em] text-(--muted-2)"
          >
            {t.about.contactsLabel}
          </div>
          <div className="mt-4 space-y-3">
            {profile.contacts.map((c) => (
              <a
                key={c.href}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  c.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                onClick={() => reachGoal("contact")}
                data-stagger
                className="flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] px-4 py-3 text-[14px] text-foreground transition-colors hover:bg-[rgba(255,255,255,0.05)]"
              >
                <span className="text-(--muted)">{c.label}</span>
                <span className="font-medium">{formatLink(c.href)}</span>
              </a>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}
