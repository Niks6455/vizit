"use client";

import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Choreography } from "@/components/fx/Choreography";
import { AccentBand } from "@/components/ui/AccentBand";
import { useLocale } from "@/lib/i18n/LocaleProvider";

/**
 * Client shell for the home page. Keyed by locale so GSAP SplitText
 * (which rewrites text nodes) rebuilds against the new copy.
 */
export function HomeView() {
  const { locale } = useLocale();

  return (
    <div key={locale} className="flex flex-1 flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        {/* Curtain stack: slides over the sticky hero */}
        <div className="relative z-10 rounded-t-[2rem] border-t border-border bg-base shadow-[0_-24px_80px_rgb(0_0_0/0.7)] md:rounded-t-[3rem]">
          <About />
          <Services />
          <Skills />
          <AccentBand />
          <Experience />
          <Projects />
          <Achievements />
          <FAQ />
          <Contact />
          <Footer />
        </div>
      </main>
      <Choreography />
    </div>
  );
}
