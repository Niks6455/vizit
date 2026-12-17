/**
 * Locale catalog for the mothilal page.
 * English facts stay in lib/content.ts. Russian facts come from profiles.ru;
 * mothilal-only UI lines are translated here.
 */

import { profiles } from "@/app/_data/profile";
import type { Locale } from "@/app/_i18n/types";
import {
  about as aboutEn,
  achievements as achievementsEn,
  contactChannels as contactChannelsEn,
  faqs as faqsEn,
  footer as footerEn,
  marquee as marqueeEn,
  nav as navEn,
  person as personEn,
  projects as projectsEn,
  services as servicesEn,
  site as siteEn,
  skillCategories as skillCategoriesEn,
  timeline as timelineEn,
  type Achievement,
  type FAQItem,
  type Project,
  type ServiceMode,
  type ServiceStep,
  type SkillCategory,
  type TimelineEntry,
} from "@/lib/content";

export type UiCopy = {
  skip: string;
  nav: {
    cta: string;
    openMenu: string;
    closeMenu: string;
    aria: string;
    language: string;
  };
  hero: {
    roleLine: string;
    viewWork: string;
    resume: string;
    contact: string;
  };
  about: { eyebrow: string; title: string };
  skills: { eyebrow: string; title: string };
  experience: { eyebrow: string; title: string };
  projects: {
    eyebrow: string;
    title: string;
    problem: string;
    role: string;
    outcome: string;
    live: string;
    repo: string;
    watch: string;
    closeVideo: string;
    shot: string;
  };
  achievements: { eyebrow: string; title: string };
  faq: { eyebrow: string; title: string };
  contact: { eyebrow: string; title: string; body: string };
  form: {
    aria: string;
    name: string;
    email: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: { resume: string; email: string; backToTop: string };
  notFound: { title: string; body: string; home: string };
  scene: {
    open: string;
    lab: string;
    title: string;
    close: string;
    region: string;
    mesh: string;
    solid: string;
    wireframe: string;
    crystal: string;
    speed: string;
    particles: string;
    off: string;
    normal: string;
    supernova: string;
    hue: string;
    lime: string;
    cyan: string;
    amber: string;
    reset: string;
  };
};

export type Content = {
  site: {
    url: string;
    title: string;
    description: string;
    formEndpoint: string;
  };
  person: {
    name: string;
    firstName: string;
    lastName: string;
    monogram: string;
    role: string;
    company: string;
    companyUrl: string;
    location: string;
    email: string;
    availability: string;
    heroBio: string;
    links: {
      github: string;
      telegram: string;
      vk: string;
      resume: string;
      site: string;
    };
  };
  marquee: { hero: readonly string[]; band: readonly string[] };
  about: { statement: string; paragraphs: readonly string[]; stats: readonly string[] };
  skillCategories: readonly SkillCategory[];
  timeline: readonly TimelineEntry[];
  projects: readonly Project[];
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    roadmapLabel: string;
    steps: readonly ServiceStep[];
    modes: readonly ServiceMode[];
  };
  achievements: readonly Achievement[];
  faqs: readonly FAQItem[];
  nav: readonly { label: string; href: string }[];
  contactChannels: readonly { label: string; value: string; href: string }[];
  footer: { blurb: string; location: string };
  ui: UiCopy;
};

const ui = {
  en: {
    skip: "Skip to content",
    nav: {
      cta: "Get in touch",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      aria: "Main",
      language: "Language",
    },
    hero: {
      roleLine: "// full-stack developer",
      viewWork: "My works ↓",
      resume: "Resume ↗",
      contact: "Get in touch",
    },
    about: { eyebrow: "About", title: "Systems that stay fast as data grows." },
    skills: { eyebrow: "Skills", title: "The stack I ship with." },
    experience: { eyebrow: "Experience", title: "Where I've been." },
    projects: {
      eyebrow: "Selected work",
      title: "Built to ship, built to last.",
      problem: "Problem",
      role: "Role",
      outcome: "Outcome",
      live: "Live site",
      repo: "GitHub",
      watch: "Watch Demo",
      closeVideo: "Close video",
      shot: "screenshot",
    },
    achievements: { eyebrow: "Achievements", title: "Hackathons, taken." },
    faq: { eyebrow: "FAQ", title: "Frequently asked questions." },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk",
      body: "Open to new products and teams. Telegram or email is fastest — happy to jump on a call and talk through the work.",
    },
    form: {
      aria: "Contact form",
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "What are we building?",
      send: "Send message",
      sending: "Sending…",
      success: "Message sent — I'll reply soon.",
      error: "Something broke. Email me directly instead — the link is on the left.",
    },
    footer: { resume: "Resume", email: "Email", backToTop: "Back to top ↑" },
    notFound: {
      title: "This page drifted off into the particle field.",
      body: "The URL you followed doesn't exist here. Everything worth seeing is on the home page.",
      home: "Back home",
    },
    scene: {
      open: "Open 3D Canvas Controls",
      lab: "3D Lab",
      title: "3D Engine Lab",
      close: "Close 3D controls",
      region: "3D Canvas Controls",
      mesh: "Geometry Mesh",
      solid: "Solid",
      wireframe: "Wireframe",
      crystal: "Crystal",
      speed: "Physics Speed",
      particles: "Particle Field",
      off: "Off",
      normal: "Normal",
      supernova: "Supernova",
      hue: "Accent Hue",
      lime: "Lime",
      cyan: "Cyan",
      amber: "Amber",
      reset: "Reset Defaults ↺",
    },
  },
  ru: {
    skip: "К содержанию",
    nav: {
      cta: "Связаться",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      aria: "Навигация",
      language: "Язык",
    },
    hero: {
      roleLine: "// full-stack разработчик",
      viewWork: "Смотреть работы ↓",
      resume: "Резюме PDF ↗",
      contact: "Связаться",
    },
    about: {
      eyebrow: "Обо мне",
      title: "Системы, которые не замедляются с ростом данных.",
    },
    skills: { eyebrow: "Навыки", title: "Стек, на котором я собираю продукты." },
    experience: { eyebrow: "Опыт", title: "Где я успел поработать." },
    projects: {
      eyebrow: "Подборка",
      title: "Собрано, чтобы работать и жить долго.",
      problem: "Задача",
      role: "Роль",
      outcome: "Результат",
      live: "Сайт",
      repo: "GitHub",
      watch: "Смотреть демо",
      closeVideo: "Закрыть видео",
      shot: "скриншот",
    },
    achievements: { eyebrow: "Достижения", title: "Хакатоны, которые взяли." },
    faq: { eyebrow: "Вопросы", title: "Частые вопросы." },
    contact: {
      eyebrow: "Контакты",
      title: "Поговорим",
      body: "Открыт к новым продуктам и командам. Быстрее всего — Telegram или почта. С радостью созвонюсь и обсужу задачу.",
    },
    form: {
      aria: "Форма связи",
      name: "Имя",
      email: "Почта",
      message: "Сообщение",
      namePlaceholder: "Ваше имя",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "Что будем делать?",
      send: "Отправить сообщение",
      sending: "Отправка…",
      success: "Сообщение отправлено — отвечу скоро.",
      error: "Что-то сломалось. Напишите напрямую — ссылка слева.",
    },
    footer: { resume: "Резюме", email: "Почта", backToTop: "Наверх ↑" },
    notFound: {
      title: "Эта страница уплыла в поле частиц.",
      body: "Такого адреса здесь нет. Всё, что стоит посмотреть, — на главной.",
      home: "На главную",
    },
    scene: {
      open: "Открыть настройки 3D",
      lab: "3D-лаборатория",
      title: "3D-лаборатория",
      close: "Закрыть настройки 3D",
      region: "Настройки 3D",
      mesh: "Сетка",
      solid: "Сплошная",
      wireframe: "Каркас",
      crystal: "Кристалл",
      speed: "Скорость",
      particles: "Частицы",
      off: "Выкл",
      normal: "Обычно",
      supernova: "Сверхновая",
      hue: "Акцент",
      lime: "Лайм",
      cyan: "Циан",
      amber: "Янтарь",
      reset: "Сбросить ↺",
    },
  },
} as const satisfies Record<Locale, UiCopy>;

const skillRu: Record<string, { label: string; blurb: string; skills?: readonly string[] }> = {
  backend: {
    label: "Бэкенд",
    blurb: "API и сервисы, которые ведут себя предсказуемо в проде.",
  },
  data: {
    label: "Данные",
    blurb: "Модели, запросы и CRUD, которые остаются быстрыми при росте таблиц.",
    skills: ["PostgreSQL", "MongoDB", "Sequelize", "PgAdmin", "Проектирование БД"],
  },
  frontend: {
    label: "Фронтенд",
    blurb: "Продуктовый UI на React и Vue — от форм до тяжёлых таблиц.",
  },
  state: {
    label: "Продуктовый UI",
    blurb: "Стейт, формы и компонентные системы, которые беру на реальных продуктах.",
  },
  delivery: {
    label: "Поставка",
    blurb: "Как работа попадает в прод и остаётся наблюдаемой.",
  },
  practice: {
    label: "Практика",
    blurb: "Как мне нравится работать с продуктовой командой.",
    skills: ["Полный цикл", "Архитектура", "Код-ревью", "Техдолг", "Командная работа"],
  },
};

const experienceRu: { location: string; start: string; end: string; description: string }[] = [
  {
    location: "Удалённо · Таганрог",
    start: "Ноябрь 2025",
    end: "настоящее время",
    description: "Digital Signage платформа для централизованных сетей экранов.",
  },
  {
    location: "Удалённо · Таганрог",
    start: "Март 2025",
    end: "Ноябрь 2025",
    description: "Агрегатор таксопарков — клиент, API и потоки данных.",
  },
  {
    location: "Таганрог",
    start: "Июнь 2023",
    end: "настоящее время · part-time",
    description: "Учебные и корпоративные платформы, которые веду от начала до конца.",
  },
  {
    location: "Таганрог",
    start: "Май 2022",
    end: "Июнь 2023",
    description: "CRM для ремонта и обслуживания.",
  },
];

const projectRu: { role: string; outcome: string }[] = [
  {
    role: "Full-stack: редактор, расписание, API устройств и синхронизация воспроизведения.",
    outcome: "Централизованное управление парками экранов — среди клиентов T-Bank, Hoff, Окей и Dodo.",
  },
  {
    role: "UX редактора, телестрация, нарезка/плейлисты и модули AI-трекинга.",
    outcome: "Тренеры режут, тегируют и размечают матчи без ценников уровня Sportscode.",
  },
  {
    role: "UI, REST и real-time обновления для парков, водителей и финансов.",
    outcome: "CRM таксопарка с интеграциями Яндекса и таблицами под большие объёмы данных.",
  },
  {
    role: "Роли, кабинеты, формы и API данных для инклюзивной платформы.",
    outcome: "Студенты, вузы и работодатели в одном доступном продукте.",
  },
  {
    role: "Auth, подача материалов и статусные пайплайны на клиенте и в API.",
    outcome: "Сервис конференции, где материалы проходят реальные статусы рецензирования.",
  },
  {
    role: "Тяжёлый CRUD: фильтры, роли, большие таблицы, Sequelize и PostgreSQL.",
    outcome: "Учебная нагрузка в одной системе вместо разрозненных таблиц.",
  },
  {
    role: "Кабинеты, формы и контентные процессы портала института.",
    outcome: "Внутренняя информация для студентов, сотрудников и администраторов в одном месте.",
  },
  {
    role: "Структура и навигация по программам, конкурсам и правилам поступления.",
    outcome: "Абитуриенты сравнивают направления, не собирая информацию по разным страницам.",
  },
  {
    role: "Фронтенд-модули и API для ремонта и эксплуатации объектов.",
    outcome: "Статусы, фильтры и уведомления — в том числе Telegram — в одной операционной CRM.",
  },
];

function russian(): Content {
  const profile = profiles.ru;
  const [firstName, lastName] = profile.name.split(" ");

  const services: Content["services"] = {
    eyebrow: "Услуги",
    title: "Полный цикл — или внутри вашей команды.",
    intro:
      "Могу вести продукт по полному циклу — от первого discovery-звонка до продакшена и поддержки — или встроиться в существующую команду как сильный full-stack разработчик или тимлид.",
    roadmapLabel: "Полный цикл разработки",
    steps: [
      { title: "Анализ", description: "Цели, ограничения, метрики успеха и рамки задачи." },
      { title: "Исследование", description: "Пользователи, конкуренты, риски и технические варианты." },
      { title: "Проектирование", description: "Домен, API, хранение данных и UX-сценарии." },
      { title: "Разработка", description: "UI + API + БД: фичи, auth, интеграции, качество." },
      { title: "Развёртывание", description: "Деплой, CI/CD, мониторинг и готовность к продакшену." },
      { title: "Поддержка", description: "Итерации, фиксы, оптимизация и рост продукта." },
    ],
    modes: [
      {
        eyebrow: "Сотрудничество",
        title: "Подключаюсь к команде",
        description:
          "Встраиваюсь в существующий состав: беру фичи на фронте и бэке, ускоряю поставку и поднимаю планку по архитектуре и качеству кода.",
      },
      {
        eyebrow: "Лидерство",
        title: "Веду и довожу до релиза",
        description:
          "Могу вести небольшую команду или стрим: декомпозирую задачи, ревьюю PR, держу roadmap честным и веду продукт от идеи до стабильного релиза.",
      },
      {
        eyebrow: "Эволюция",
        title: "Доработка существующих систем",
        description:
          "Беру зрелые продукты: аудит кода, разбор техдолга, новые фичи, узкие места и модернизация стека — без поломки продакшена.",
      },
    ],
  };

  const achievements: Achievement[] = [
    {
      place: "Победитель",
      title: "Анализ вовлечённости в медиаконтент",
      event: "CuberGarden 19",
      org: "Нейротех",
    },
    {
      place: "Победитель",
      title: "Проверка хостов и DNS",
      event: "Южный ИТ-форум 2025",
      org: "AEZA",
    },
    {
      place: "Победитель",
      title: "Интерактивная карта офиса",
      event: "CuberGarden 18",
      org: "IBS DUNICE",
    },
    {
      place: "Участник",
      title: "Продуктовые кейсы IBS DUNICE и OJJETTO",
      event: "CuberGarden 16 / 17",
      org: "IBS DUNICE · OJJETTO",
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: "Кто я?",
      answer:
        "Я full-stack разработчик из Таганрога. Собираю продуктовые web-системы целиком: от интерфейса до API и базы данных. Делаю упор на чистую архитектуру и приложения, которые остаются быстрыми по мере роста данных.",
    },
    {
      question: "На чём я пишу?",
      answer:
        "TypeScript с обеих сторон. Бэкенд: Node.js, Express, Sequelize, PostgreSQL, MongoDB, REST и WebSocket. Фронтенд: React, Next.js, Vue и Nuxt, плюс Redux, Zustand, Pinia и Tailwind.",
    },
    {
      question: "Могу ли я вести продукт сам или только в команде?",
      answer:
        "И то и другое. Полный цикл — анализ, архитектура, разработка, запуск, поддержка — и работа в существующей команде: вести небольшой стрим или улучшать систему, которая уже в проде.",
    },
    {
      question: "Как со мной связаться?",
      answer:
        "Почта 7929189niks64@gmail.com, Telegram t.me/NiksKap, GitHub github.com/Niks6455 или VK vk.com/nkapylov. PDF-резюме: keykap.space/resume.pdf.",
    },
  ];

  const projects: Project[] = profile.projects.map((project, index) => {
    const base = projectsEn[index];
    const copy = projectRu[index];
    return {
      slug: base.slug,
      title: project.name,
      problem: project.description,
      role: copy.role,
      outcome: copy.outcome,
      tags: (project.stack ?? []).slice(0, 5),
      image: project.images?.[0],
      links: { ...base.links },
      size: base.size,
      preFramed: base.preFramed,
    };
  });

  const timeline: TimelineEntry[] = profile.experience.map((job, index) => {
    const base = timelineEn[index];
    const copy = experienceRu[index];
    return {
      kind: "work",
      title: job.title,
      org: job.company,
      orgUrl: base.orgUrl,
      location: copy.location,
      start: copy.start,
      end: copy.end,
      year: base.year,
      description: copy.description,
      bullets: [...job.bullets],
    };
  });

  return {
    site: {
      url: siteEn.url,
      title: `${profile.name} | Full-stack Developer`,
      description: profile.summary,
      formEndpoint: siteEn.formEndpoint,
    },
    person: {
      name: profile.name,
      firstName,
      lastName,
      monogram: personEn.monogram,
      role: profile.title,
      company: personEn.company,
      companyUrl: personEn.companyUrl,
      location: profile.location,
      email: personEn.email,
      availability: "Открыт к продуктовой работе",
      heroBio:
        "Делаю продуктовые web-системы целиком — UI, API, бизнес-логику и базы — на TypeScript, Node, React и Vue.",
      links: { ...personEn.links },
    },
    marquee: {
      hero: marqueeEn.hero,
      band: ["ПОЛНЫЙ ЦИКЛ", "ЧИСТАЯ АРХИТЕКТУРА", "СИСТЕМЫ, КОТОРЫЕ МАСШТАБИРУЮТСЯ", "ОТКРЫТ К РАБОТЕ"],
    },
    about: {
      statement: "Интерфейсы, API и базы — один продукт, а не три передачи между командами.",
      paragraphs: [
        "Делаю продуктовые web-системы целиком — от UI и UX-сценариев до API, бизнес-логики и баз данных. Фронтенд: React / Next.js, Vue / Nuxt, TypeScript. Бэкенд: Node.js, Express, Sequelize, PostgreSQL и MongoDB. Важны чистая архитектура, надёжный CRUD и приложения, которые остаются быстрыми по мере роста данных.",
        "Вхожу в продуктовую команду, веду стрим или беру уже существующую систему и ускоряю её, не ломая прод. Спокойно закрываю полный цикл — анализ, архитектура, разработка, запуск и поддержка.",
      ],
      stats: ["TypeScript · Node · React · Vue", "Полный цикл продукта", "Таганрог / удалённо"],
    },
    skillCategories: skillCategoriesEn.map((category) => {
      const copy = skillRu[category.key];
      return {
        key: category.key,
        label: copy.label,
        blurb: copy.blurb,
        skills: [...(copy.skills ?? category.skills)],
      };
    }),
    timeline,
    projects,
    services,
    achievements,
    faqs,
    nav: [
      { label: "Обо мне", href: "#about" },
      { label: "Услуги", href: "#services" },
      { label: "Навыки", href: "#skills" },
      { label: "Опыт", href: "#experience" },
      { label: "Проекты", href: "#work" },
      { label: "Достижения", href: "#achievements" },
      { label: "Вопросы", href: "#faq" },
      { label: "Контакты", href: "#contact" },
    ],
    contactChannels: [
      { label: "Почта", value: personEn.email, href: `mailto:${personEn.email}` },
      { label: "Telegram", value: "@NiksKap", href: personEn.links.telegram },
      { label: "GitHub", value: "Niks6455", href: personEn.links.github },
      { label: "VK", value: "nkapylov", href: personEn.links.vk },
    ],
    footer: {
      blurb:
        "Full-stack продуктовая разработка: TypeScript, Node, Express, PostgreSQL, MongoDB, React, Next, Vue и Nuxt. Открыт к новым продуктам и командам.",
      location: profile.location,
    },
    ui: ui.ru,
  };
}

function english(): Content {
  return {
    site: siteEn,
    person: personEn,
    marquee: marqueeEn,
    about: aboutEn,
    skillCategories: skillCategoriesEn,
    timeline: timelineEn,
    projects: projectsEn,
    services: servicesEn,
    achievements: achievementsEn,
    faqs: faqsEn,
    nav: navEn,
    contactChannels: contactChannelsEn,
    footer: footerEn,
    ui: ui.en,
  } as Content;
}

export function getContent(locale: Locale): Content {
  return locale === "ru" ? russian() : english();
}
