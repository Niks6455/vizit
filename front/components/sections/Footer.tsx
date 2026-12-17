"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { LocalClock } from "@/components/ui/LocalClock";
import { getLenis } from "@/lib/scroll";

function scrollToTop(e: React.MouseEvent<HTMLAnchorElement>) {
  // Stop Lenis anchors: #home is sticky, so getBoundingClientRect().top ≈ 0
  // and Lenis would only nudge by its navbar offset (~88px).
  e.preventDefault();
  e.stopPropagation();
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.2, force: true });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function Footer() {
  const { footer, person, ui } = useLocale().content;

  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-[90rem] px-6 py-12 md:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="font-display text-2xl font-bold tracking-tight text-text">
              {person.monogram}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{footer.blurb}</p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={person.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                {ui.footer.resume}
              </a>
              <a
                href={person.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                GitHub
              </a>
              <a
                href={person.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                Telegram
              </a>
              <a
                href={person.links.vk}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                VK
              </a>
              <a
                href={`mailto:${person.email}`}
                data-cursor="hover"
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                {ui.footer.email}
              </a>
            </div>
            <p className="font-mono text-xs tracking-wider text-muted">{footer.location}</p>
            <LocalClock />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.6875rem] tracking-wider text-muted">
            © {new Date().getFullYear()} keykap.space · {person.name} · {person.location}
          </p>
          <a
            href="#home"
            onClick={scrollToTop}
            data-cursor="hover"
            className="font-mono text-[0.6875rem] uppercase tracking-[0.25em] text-muted transition-colors hover:text-accent"
          >
            {ui.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
