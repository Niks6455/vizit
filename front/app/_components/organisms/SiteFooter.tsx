"use client";

import { useLocale } from "../../_i18n/LocaleProvider";

export function SiteFooter() {
  const { profile } = useLocale();

  return (
    <footer className="pt-8 text-center text-[12px] text-(--muted-2)">
      <span className="text-foreground">{profile.name}</span>{" "}
      <span className="opacity-70">·</span>{" "}
      <span>{new Date().getFullYear()}</span>{" "}
    </footer>
  );
}
