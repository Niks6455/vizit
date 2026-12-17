import type { Locale } from "./types";

export type ServiceStep = {
  title: string;
  description: string;
};

export type ServiceMode = {
  eyebrow: string;
  title: string;
  description: string;
};

export type UiCopy = {
  nav: {
    about: string;
    services: string;
    stack: string;
    experience: string;
    projects: string;
    achievements: string;
    contacts: string;
  };
  menu: string;
  close: string;
  navigation: string;
  hero: {
    stackLine: string;
    viewProjects: string;
    contact: string;
    resume: string;
    openToWork: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    contactsLabel: string;
    chips: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    roadmapLabel: string;
    steps: ServiceStep[];
    modes: ServiceMode[];
  };
  stack: {
    eyebrow: string;
    title: string;
    primary: string;
    also: string;
  };
  experience: {
    eyebrow: string;
    title: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    more: string;
    open: string;
    projectLabel: string;
  };
  projectModal: {
    stack: string;
    links: string;
    preview: string;
    zoom: string;
    zoomAria: string;
  };
  achievements: {
    eyebrow: string;
    title: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    body: string;
    emailCta: string;
    telegramCta: string;
    linksLabel: string;
  };
};

export const ui: Record<Locale, UiCopy> = {
  en: {
    nav: {
      about: "About",
      services: "Services",
      stack: "Stack",
      experience: "Experience",
      projects: "Projects",
      achievements: "Achievements",
      contacts: "Contacts",
    },
    menu: "Menu",
    close: "Close",
    navigation: "NAVIGATION",
    hero: {
      stackLine: "Node · Express · React · Next · Vue · PostgreSQL · MongoDB",
      viewProjects: "View projects",
      contact: "Contact",
      resume: "Resume (PDF)",
      openToWork: "open to work",
    },
    about: {
      eyebrow: "Overview",
      title: "About me",
      body: "Full-stack developer focused on shipping complete product cycles: UI, API, auth, business logic, and databases. I build with React / Next.js and Vue / Nuxt on the front, and Node.js / Express with Sequelize, PostgreSQL, and MongoDB on the back. Comfortable owning data-heavy flows — tables, forms, roles, CRUD, and real-time updates — end to end.",
      contactsLabel: "CONTACTS",
      chips: [
        "Full-stack cycle",
        "Node · Express",
        "Sequelize · PostgreSQL · MongoDB",
        "REST · WebSocket",
        "React · Next · Vue",
      ],
    },
    services: {
      eyebrow: "What I offer",
      title: "Services",
      intro:
        "I can own a product end to end — from first discovery call to production and ongoing support — or plug into an existing team as a strong full-stack contributor or tech lead.",
      roadmapLabel: "FULL PRODUCT CYCLE",
      steps: [
        {
          title: "Discovery",
          description: "Goals, constraints, success metrics, and scope.",
        },
        {
          title: "Research",
          description: "Users, competitors, risks, and technical options.",
        },
        {
          title: "Architecture",
          description: "Domain model, API shape, data storage, and UX flows.",
        },
        {
          title: "Build",
          description: "UI + API + DB: features, auth, integrations, quality.",
        },
        {
          title: "Launch",
          description: "Deploy, CI/CD, monitoring, and production readiness.",
        },
        {
          title: "Support",
          description: "Iterate, fix, optimize, and grow the product.",
        },
      ],
      modes: [
        {
          eyebrow: "COLLABORATION",
          title: "Join your team",
          description:
            "I plug into existing squads: take ownership of features across frontend and backend, tighten delivery, and raise the bar on architecture and code quality.",
        },
        {
          eyebrow: "LEADERSHIP",
          title: "Lead & ship",
          description:
            "I can lead a small team or stream: break down work, review PRs, keep the roadmap honest, and drive the product from idea to stable release.",
        },
        {
          eyebrow: "EVOLUTION",
          title: "Improve existing systems",
          description:
            "I take on mature products: audit the codebase, untangle tech debt, add features, fix bottlenecks, and modernize the stack without breaking production.",
        },
      ],
    },
    stack: {
      eyebrow: "Toolkit",
      title: "Technologies",
      primary: "CORE",
      also: "ALSO USED",
    },
    experience: {
      eyebrow: "Career path",
      title: "Experience",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects",
      more: "Details",
      open: "Open",
      projectLabel: "PROJECT",
    },
    projectModal: {
      stack: "Project stack:",
      links: "LINKS",
      preview: "PREVIEW",
      zoom: "zoom",
      zoomAria: "Zoom image",
    },
    achievements: {
      eyebrow: "Highlights",
      title: "Achievements",
    },
    contacts: {
      eyebrow: "Let's build products",
      title: "Contacts",
      body: "Open to new projects and offers. Telegram or email works best. Happy to jump on a call and discuss details.",
      emailCta: "Email me",
      telegramCta: "Message on Telegram",
      linksLabel: "LINKS",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      services: "Услуги",
      stack: "Стек",
      experience: "Опыт",
      projects: "Проекты",
      achievements: "Достижения",
      contacts: "Контакты",
    },
    menu: "Меню",
    close: "Закрыть",
    navigation: "НАВИГАЦИЯ",
    hero: {
      stackLine: "Node · Express · React · Next · Vue · PostgreSQL · MongoDB",
      viewProjects: "Смотреть проекты",
      contact: "Связаться",
      resume: "Резюме (PDF)",
      openToWork: "open to work",
    },
    about: {
      eyebrow: "Коротко",
      title: "Обо мне",
      body: "Full-stack разработчик: веду продукты по полному циклу — UI, API, авторизация, бизнес-логика и базы данных. На фронте — React / Next.js и Vue / Nuxt, на бэке — Node.js / Express, Sequelize, PostgreSQL и MongoDB. Уверенно закрываю data-heavy сценарии: таблицы, формы, роли, CRUD и real-time обновления от клиента до БД.",
      contactsLabel: "КОНТАКТЫ",
      chips: [
        "Полный цикл",
        "Node · Express",
        "Sequelize · PostgreSQL · MongoDB",
        "REST · WebSocket",
        "React · Next · Vue",
      ],
    },
    services: {
      eyebrow: "Что предлагаю",
      title: "Услуги",
      intro:
        "Могу вести продукт по полному циклу — от первого discovery-звонка до продакшена и поддержки — или встроиться в существующую команду как сильный full-stack разработчик или тимлид.",
      roadmapLabel: "ПОЛНЫЙ ЦИКЛ РАЗРАБОТКИ",
      steps: [
        {
          title: "Анализ",
          description: "Цели, ограничения, метрики успеха и рамки задачи.",
        },
        {
          title: "Исследование",
          description: "Пользователи, конкуренты, риски и технические варианты.",
        },
        {
          title: "Проектирование",
          description: "Домен, API, хранение данных и UX-сценарии.",
        },
        {
          title: "Разработка",
          description: "UI + API + БД: фичи, auth, интеграции, качество.",
        },
        {
          title: "Развёртывание",
          description: "Деплой, CI/CD, мониторинг и готовность к продакшену.",
        },
        {
          title: "Поддержка",
          description: "Итерации, фиксы, оптимизация и рост продукта.",
        },
      ],
      modes: [
        {
          eyebrow: "СОТРУДНИЧЕСТВО",
          title: "Подключаюсь к команде",
          description:
            "Встраиваюсь в существующий состав: беру фичи на фронте и бэке, ускоряю поставку и поднимаю планку по архитектуре и качеству кода.",
        },
        {
          eyebrow: "ЛИДЕРСТВО",
          title: "Веду и довожу до релиза",
          description:
            "Могу вести небольшую команду или стрим: декомпозирую задачи, ревьюю PR, держу roadmap честным и веду продукт от идеи до стабильного релиза.",
        },
        {
          eyebrow: "ЭВОЛЮЦИЯ",
          title: "Доработка существующих систем",
          description:
            "Беру зрелые продукты: аудит кода, разбор техдолга, новые фичи, узкие места и модернизация стека — без поломки продакшена.",
        },
      ],
    },
    stack: {
      eyebrow: "Инструменты",
      title: "Технологии",
      primary: "ОСНОВНОЕ",
      also: "СМЕЖНЫЕ ТЕХНОЛОГИИ",
    },
    experience: {
      eyebrow: "Карьерный путь",
      title: "Опыт",
    },
    projects: {
      eyebrow: "Подборка",
      title: "Проекты",
      more: "Подробнее",
      open: "Открыть",
      projectLabel: "ПРОЕКТ",
    },
    projectModal: {
      stack: "Стек проекта:",
      links: "ССЫЛКИ",
      preview: "ПРЕВЬЮ",
      zoom: "увеличить",
      zoomAria: "Увеличить изображение",
    },
    achievements: {
      eyebrow: "Успехи",
      title: "Достижения",
    },
    contacts: {
      eyebrow: "Давайте делать продукты",
      title: "Контакты",
      body: "Открыт к новым проектам и предложениям. Удобнее всего общаться в Telegram или по почте. При необходимости с радостью созвонюсь и обсужу детали.",
      emailCta: "Написать на почту",
      telegramCta: "Написать в Telegram",
      linksLabel: "ССЫЛКИ",
    },
  },
};
