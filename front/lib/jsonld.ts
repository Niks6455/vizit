import { achievements, faqs, person, projects, services, site } from "./content";

/**
 * Compact JSON-LD for a static export. Fed from lib/content.ts.
 * No blog, no phone, no third-party employer graph beyond the current role.
 */

const PERSON_ID = `${site.url}/#person`;
const WEBSITE_ID = `${site.url}/#website`;
const WEBPAGE_ID = `${site.url}/#webpage`;

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.name,
    givenName: person.firstName,
    familyName: person.lastName,
    jobTitle: person.role,
    description: site.description,
    url: `${site.url}/`,
    image: `${site.url}/favicon.png`,
    email: `mailto:${person.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Taganrog",
      addressCountry: "RU",
    },
    worksFor: {
      "@type": "Organization",
      name: person.company,
      url: person.companyUrl,
    },
    knowsAbout: [
      "TypeScript",
      "Node.js",
      "Express",
      "Sequelize",
      "PostgreSQL",
      "MongoDB",
      "React",
      "Next.js",
      "Vue",
      "Nuxt",
      "REST API",
      "WebSocket",
    ],
    sameAs: [person.links.github, person.links.telegram, person.links.vk, person.links.site],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${site.url}/`,
    name: site.title,
    description: site.description,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en",
  };
}

export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": WEBPAGE_ID,
    url: `${site.url}/`,
    name: site.title,
    description: site.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    inLanguage: "en",
  };
}

export function breadcrumbSchema() {
  const crumbs = [
    ["Home", `${site.url}/`],
    ["About", `${site.url}/#about`],
    ["Services", `${site.url}/#services`],
    ["Skills", `${site.url}/#skills`],
    ["Experience", `${site.url}/#experience`],
    ["Work", `${site.url}/#work`],
    ["Achievements", `${site.url}/#achievements`],
    ["Contact", `${site.url}/#contact`],
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item,
    })),
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${person.name} — Full-stack development`,
    description: services.intro,
    url: `${site.url}/`,
    email: person.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Taganrog",
      addressCountry: "RU",
    },
    areaServed: "Worldwide",
    serviceType: [
      "Full-stack development",
      "Frontend development",
      "Backend development",
      "API development",
      ...services.modes.map((mode) => mode.title),
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function projectsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Projects by ${person.name}`,
    itemListElement: projects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: `${project.problem} ${project.outcome}`,
        applicationCategory: "WebApplication",
        author: { "@id": PERSON_ID },
        url: project.links.live || site.url,
      },
    })),
  };
}

export function achievementsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Hackathon results — ${person.name}`,
    itemListElement: achievements.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${item.place}: ${item.title} (${item.event}, ${item.org})`,
    })),
  };
}

export function allSchemas() {
  return [
    personSchema(),
    websiteSchema(),
    profilePageSchema(),
    breadcrumbSchema(),
    professionalServiceSchema(),
    faqSchema(),
    projectsSchema(),
    achievementsSchema(),
  ];
}
