"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";

export function Contact() {
  const { contactChannels, person, ui } = useLocale().content;

  return (
    <section id="contact" className="py-section">
      <div className="mx-auto w-full max-w-[90rem] px-6 md:px-12">
        <p data-scramble className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-accent">
          [08] — {ui.contact.eyebrow}
        </p>

        <a
          href={`mailto:${person.email}`}
          data-cursor="hover"
          data-animate="heading"
          className="cta-flood block font-display text-mega font-bold uppercase leading-[0.9] tracking-tight"
        >
          {ui.contact.title}
          <span aria-hidden className="align-top text-[0.5em]">
            {" "}
            ↗
          </span>
        </a>

        <p className="mt-8 max-w-xl leading-relaxed text-muted">{ui.contact.body}</p>

        <ul className="mt-14 max-w-xl">
          {contactChannels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                data-cursor="hover"
                {...(channel.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-baseline justify-between gap-4 border-b border-border py-5 transition-colors hover:border-accent/50"
              >
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted transition-colors group-hover:text-accent">
                  {channel.label}
                </span>
                <span className="text-right text-sm text-text transition-colors group-hover:text-accent md:text-base">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
