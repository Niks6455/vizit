"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/app/_i18n/types";
import { getLenis } from "@/lib/scroll";
import { MagneticButton } from "./MagneticButton";

function goHome(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  e.stopPropagation();
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.2, force: true });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale, content } = useLocale();
  const codes: Locale[] = ["en", "ru"];

  return (
    <div
      role="group"
      aria-label={content.ui.nav.language}
      className={clsx("flex items-center font-mono text-xs uppercase tracking-[0.2em]", className)}
    >
      {codes.map((code, index) => {
        const active = code === locale;
        return (
          <span key={code} className="flex items-center">
            {index > 0 && (
              <span aria-hidden className="mx-1.5 text-muted/40">
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => setLocale(code)}
              aria-pressed={active}
              className={clsx(
                "transition-colors",
                active ? "text-accent" : "text-muted hover:text-accent",
              )}
            >
              {code.toUpperCase()}
            </button>
          </span>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { content } = useLocale();
  const { nav, person, ui } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled && !open
          ? "border-b border-border bg-base/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav
        aria-label={ui.nav.aria}
        className="mx-auto flex w-full max-w-[90rem] items-center justify-between px-6 py-4 md:px-12"
      >
        <a
          href="#home"
          className="font-display text-2xl font-bold tracking-tight text-text"
          data-cursor="hover"
          aria-label={`${person.name} — home`}
          onClick={(e) => {
            setOpen(false);
            goHome(e);
          }}
        >
          {person.monogram}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                data-cursor="hover"
                data-scramble-hover
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <LocaleToggle />
          <MagneticButton href="#contact" variant="outline" className="px-5 py-2.5 text-xs">
            {ui.nav.cta}
          </MagneticButton>
        </div>

        {/* Mobile: language always visible + menu */}
        <div className="flex items-center gap-3 md:hidden">
          <LocaleToggle className="rounded-full border border-border/80 bg-surface/70 px-3 py-1.5 backdrop-blur-sm" />
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            aria-expanded={open}
            aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={clsx(
                "h-px w-6 bg-text transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={clsx(
                "h-px w-6 bg-text transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div
        className={clsx(
          "fixed inset-0 top-[69px] z-40 bg-base transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="flex flex-col gap-2 px-6 pt-10">
          {nav.map((item, i) => (
            <li
              key={item.href}
              className={clsx(
                "translate-y-4 opacity-0 transition-all duration-500",
                open && "translate-y-0 opacity-100",
              )}
              style={{ transitionDelay: open ? `${i * 60 + 100}ms` : "0ms" }}
            >
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-4 font-display text-4xl tracking-tight text-text"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className={clsx(
            "px-6 pt-8 transition-all duration-500",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <MagneticButton
            href="#contact"
            variant="outline"
            className="px-5 py-2.5 text-xs"
            onClick={() => setOpen(false)}
          >
            {ui.nav.cta}
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
