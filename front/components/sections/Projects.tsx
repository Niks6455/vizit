"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoCard } from "@/components/ui/BentoCard";

const SIZE_CLASSES: Record<string, string> = {
  lg: "md:col-span-2",
  // row-span stretches cards into empty towers — keep equal-height rows only
  tall: "",
  wide: "md:col-span-2",
  sm: "",
};

export function Projects() {
  const { projects, ui } = useLocale().content;

  return (
    <section id="work" className="py-section">
      <div className="mx-auto w-full max-w-[90rem] px-6 md:px-12">
        <SectionHeading index="05" eyebrow={ui.projects.eyebrow} title={ui.projects.title} />

        <div className="mt-14 grid auto-rows-auto grid-flow-dense gap-4 md:grid-cols-3 md:items-start">
          {projects.map((project, i) => (
            <BentoCard
              key={project.slug}
              project={project}
              index={i}
              className={SIZE_CLASSES[project.size]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
