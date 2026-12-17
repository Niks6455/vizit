"use client";

import { useLocale } from "../../_i18n/LocaleProvider";
import { Chip } from "../atoms/Chip";
import { Card } from "../molecules/Card";
import { Section } from "../molecules/Section";

export function StackSection() {
  const { profile, t } = useLocale();

  return (
    <Section id="stack" eyebrow={t.stack.eyebrow} title={t.stack.title}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
        <Card className="p-5 sm:p-6 md:col-span-6 md:p-7">
          <div
            data-stagger
            className="text-[12px] tracking-[0.18em] text-(--muted-2)"
          >
            {t.stack.primary}
          </div>
          <div data-stagger className="mt-4 flex flex-wrap gap-2">
            {profile.stack.primary.map((s) => (
              <Chip key={s} tone="accent">
                {s}
              </Chip>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6 md:col-span-6 md:p-7">
          <div
            data-stagger
            className="text-[12px] tracking-[0.18em] text-(--muted-2)"
          >
            {t.stack.also}
          </div>
          <div data-stagger className="mt-4 flex flex-wrap gap-2">
            {profile.stack.also.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}
