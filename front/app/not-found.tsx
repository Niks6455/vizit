"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export default function NotFound() {
  const { notFound } = useLocale().content.ui;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">404</p>
      <h1 className="mt-4 font-display text-h2 leading-tight tracking-tight text-text">
        {notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-muted">{notFound.body}</p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-mono text-sm uppercase tracking-wider text-accent-ink transition-colors hover:bg-text"
      >
        {notFound.home}
      </Link>
    </main>
  );
}
