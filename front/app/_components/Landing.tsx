"use client";

import { useRef } from "react";
import { LocaleProvider, useLocale } from "../_i18n/LocaleProvider";
import { useRevealAnimations } from "../_hooks/useRevealAnimations";
import { Hr } from "./atoms/Hr";
import { DecorCorner } from "./organisms/DecorCorner";
import { SiteHeader } from "./organisms/SiteHeader";
import { Hero } from "./organisms/Hero";
import { AboutSection } from "./organisms/AboutSection";
import { ServicesSection } from "./organisms/ServicesSection";
import { StackSection } from "./organisms/StackSection";
import { ExperienceSection } from "./organisms/ExperienceSection";
import { ProjectsSection } from "./organisms/ProjectsSection";
import { AchievementsSection } from "./organisms/AchievementsSection";
import { ContactsSection } from "./organisms/ContactsSection";
import { SiteFooter } from "./organisms/SiteFooter";

function LandingInner() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { locale } = useLocale();
  useRevealAnimations(rootRef, locale === "en" ? 0 : 1);

  return (
    <div ref={rootRef} className="min-h-screen">
      <DecorCorner />
      <SiteHeader />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:px-6 sm:pt-12 md:px-10 md:pb-24 md:pt-16">
        <Hero />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <AboutSection />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <ServicesSection />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <StackSection />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <ExperienceSection />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <ProjectsSection />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <AchievementsSection />

        <div className="py-10 md:py-12">
          <Hr />
        </div>
        <ContactsSection />

        <SiteFooter />
      </main>
    </div>
  );
}

export function Landing() {
  return (
    <LocaleProvider>
      <LandingInner />
    </LocaleProvider>
  );
}
