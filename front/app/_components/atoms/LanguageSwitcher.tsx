"use client";

import { useLocale } from "../../_i18n/LocaleProvider";
import { LOCALES, LOCALE_LABEL, type Locale } from "../../_i18n/types";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] p-0.5 text-[12px] font-medium"
      role="group"
      aria-label="Language"
    >
      {LOCALES.map((code: Locale) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={[
              "min-w-9 rounded-full px-2.5 py-1.5 transition-colors",
              active
                ? "bg-[rgba(145,255,0,0.16)] text-foreground"
                : "text-(--muted) hover:text-foreground",
            ].join(" ")}
          >
            {LOCALE_LABEL[code]}
          </button>
        );
      })}
    </div>
  );
}
