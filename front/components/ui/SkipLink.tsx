"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";

export function SkipLink() {
  const { content } = useLocale();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:text-accent-ink"
    >
      {content.ui.skip}
    </a>
  );
}
