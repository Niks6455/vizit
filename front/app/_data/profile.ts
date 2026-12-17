import type { Locale } from "../_i18n/types";

export type ProfileLink = {
  label: string;
  href: string;
};

export type ProfileProject = {
  name: string;
  description: string;
  stack?: string[];
  href?: string;
  details?: string;
  images?: string[];
  links?: Array<{ label: string; href: string }>;
};

export type ProfileExperience = {
  period: string;
  company: string;
  title: string;
  bullets: string[];
};

export type Profile = {
  name: string;
  title: string;
  location: string;
  summary: string;
  contacts: ProfileLink[];
  stack: {
    primary: string[];
    also: string[];
  };
  experience: ProfileExperience[];
  achievements: string[];
  projects: ProfileProject[];
};

const sharedStack = {
  primary: [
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
  also: [
    "Redux",
    "Zustand",
    "Pinia",
    "Tailwind CSS",
    "PrimeVue",
    "Material UI",
    "Git",
    "Postman",
    "Sentry",
    "Figma",
    "PgAdmin",
    "WordPress",
    "SCSS",
    "CSR",
    "SSG",
    "SSR",
  ],
};

const sharedContactsEn: ProfileLink[] = [
  { label: "Email", href: "mailto:7929189niks64@gmail.com" },
  { label: "GitHub", href: "https://github.com/Niks6455" },
  { label: "Telegram", href: "https://t.me/NiksKap" },
  { label: "VK", href: "https://vk.com/nkapylov" },
];

const sharedContactsRu: ProfileLink[] = [
  { label: "Email", href: "mailto:7929189niks64@gmail.com" },
  { label: "GitHub", href: "https://github.com/Niks6455" },
  { label: "Telegram", href: "https://t.me/NiksKap" },
  { label: "VK", href: "https://vk.com/nkapylov" },
];

const profileEn: Profile = {
  name: "Nikita Kapylov",
  title: "Full-stack Developer",
  location: "Taganrog, Russia",
  summary:
    "I ship product web systems end to end — from UI and UX flows to API design, business logic, and databases. Frontend: React / Next.js, Vue / Nuxt, TypeScript. Backend: Node.js, Express, Sequelize, PostgreSQL, and MongoDB. I care about clean architecture, reliable CRUD, and apps that stay fast as data grows.",
  contacts: sharedContactsEn,
  stack: sharedStack,
  experience: [
    {
      period: "Nov 2025 — Present",
      company: "SmartPlayer",
      title: "Full-stack Developer",
      bullets: [
        "Developing the SmartPlayer Digital Signage platform for centralized screen networks in retail, banking, and corporate spaces.",
        "Building content editor and scheduling flows: playlists, multi-zone layouts, widgets, and remote publish from the browser.",
        "Device and network management APIs: screen fleets, licenses (Screen / VideoWall / Touch / Sound), roles, and reporting.",
        "Integrations with client infrastructure and POS/retail systems; real-time sync and playback control across thousands of surfaces.",
      ],
    },
    {
      period: "Mar 2025 — Nov 2025",
      company: "Hantico",
      title: "Full-stack Developer",
      bullets: [
        "Building a taxi-fleet aggregator platform across client and server layers.",
        "Yandex API integrations: auth flows, data exchange, and order monitoring.",
        "REST endpoints and data models for fleets, drivers, and order pipelines.",
        "Corporate landings plus UI performance work and test coverage.",
      ],
    },
    {
      period: "Jun 2023 — Present (part-time)",
      company: "Research & Development Center LLC",
      title: "Full-stack Developer",
      bullets: [
        "Workload — academic load system: complex tables, forms, filters, and full CRUD API + UI.",
        "RUMC — inclusive platform for students and employers: roles, forms, business logic, and data layer.",
        "SSPS — conference service with many entities, status flows, auth modules, and REST integrations.",
        "Ostarbaiter — data-driven web platform with CRUD scenarios across client and backend.",
        "ICTIS / Ilinsky — portals and internal modules: UI, API wiring, and content workflows.",
        "Corporate services end to end: interfaces, Express APIs, PostgreSQL/Mongo models, and UI optimization.",
      ],
    },
    {
      period: "May 2022 — Jun 2023",
      company: "SOVA-TECH",
      title: "Full-stack Developer",
      bullets: [
        "CRM for repair and maintenance: tables, forms, and server-side business rules.",
        "REST API, database integration, and Telegram bot hooks for operational alerts.",
        "UI performance improvements and SEO for public-facing pages.",
      ],
    },
  ],
  achievements: [
    "Winner of CuberGarden 19 hackathon: user engagement analytics for media content (Neurotech).",
    "Winner of Southern IT Forum 2025: host & DNS resolution checker service (AEZA).",
    "Winner of CuberGarden 18 hackathon: interactive office map (IBS DUNICE).",
    "Participant in CuberGarden 16/17 — cases from IBS DUNICE / OJJETTO.",
  ],
  projects: [
    {
      name: "SmartPlayer",
      description:
        "Digital Signage platform — manage screen networks, content, and schedules from one place.",
      href: "https://smartplayer.ru/",
      details:
        "Professional Digital Signage software for business and retail: connect screens into a single network and control them centrally. Content editor and scheduling, multi-zone / video wall layouts, interactive widgets and navigation, background audio, and license modules (Smart Screen, VideoWall, Touch, Sound, School). Built product features across UI and API for remote management, device fleets, and playback sync — used by brands like T-Bank, Hoff, Okey, and Dodo Brands.",
      stack: [
        "TypeScript",
        "Vue",
        "Node.js",
        "Express",
        "REST API",
        "WebSocket",
        "PostgreSQL",
        "MongoDB",
      ],
      images: ["/images/smartplayerFirst.png"],
      links: [{ label: "Website", href: "https://smartplayer.ru/" }],
    },
    {
      name: "SportCut",
      description:
        "Desktop sports video editor — clip cutting, live tagging, telestration, and AI tracking modules.",
      href: "https://sportcut.youchip.pro",
      details:
        "Product for coaches and academies: load or capture match video, tag events with custom collections and hotkeys, cut clips into playlists or films, draw telestration overlays (zones, arrows, shapes, text), and export clips plus reports (PDF / CSV / Excel / XML). Worked on editor workflows, telestration tools, organizer/playlist UX, and AI-assisted tracking / markup modules used in football and hockey analysis.",
      stack: [
        "TypeScript",
        "Electron",
        "React",
        "Canvas",
        "Node.js",
        "Video",
        "AI Tracking",
      ],
      images: ["/images/sportcutFirst.png", "/images/sportcutSecond.png"],
      links: [{ label: "Website", href: "https://sportcut.youchip.pro" }],
    },
    {
      name: "Hantico",
      description:
        "CRM platform for taxi fleets and platform employment — UI, API, and data flows.",
      href: "https://hantico.ru/",
      details:
        "Product CRM for fleets: clients, drivers, finance, reports, and analytics. Built complex table UIs with filtering and visualization, plus API integrations and real-time updates. Focus on performance, scalability, and working with large datasets across the full stack.",
      stack: [
        "Vue",
        "Nuxt",
        "TypeScript",
        "Node.js",
        "Express",
        "REST API",
        "WebSocket",
        "PostgreSQL",
        "PrimeVue",
        "Pinia",
      ],
      images: ["/images/hanticoFirst.png", "/images/hanticoSecond.png"],
      links: [{ label: "Website", href: "https://hantico.ru/" }],
    },
    {
      name: "RUMC",
      description:
        "Inclusive platform for students and employers with roles, cabinets, and data APIs.",
      href: "https://digitaltwin.sfedu.ru/",
      details:
        "Platform for students with special educational needs and employers: personal cabinets, forms, roles, and communication between students, universities, and organizations. Covered accessibility-focused UI plus backend flows for auth, roles, and data exchange.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Sequelize",
        "PostgreSQL",
        "Zustand",
        "TanStack Query",
        "React Hook Form",
      ],
      images: ["/images/rumcFirst.png", "/images/rumcSecond.png"],
      links: [{ label: "Platform", href: "https://digitaltwin.sfedu.ru/" }],
    },
    {
      name: "SSPS",
      description:
        "Scientific conference platform with auth, submissions, and REST backend.",
      href: "https://ssas.sfedu.ru/",
      details:
        "Conference platform: user roles, authentication modules, material submission forms, and REST API integration. Worked on both submission UX and server-side validation / status pipelines.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "TanStack Query",
        "Redux",
      ],
      images: ["/images/ssFirst.png", "/images/ssSecond.png"],
      links: [{ label: "Platform", href: "https://ssas.sfedu.ru/" }],
    },
    {
      name: "WORKLOAD",
      description:
        "Academic workload distribution system — heavy CRUD on UI and API.",
      details:
        "Information system for distributing teaching load: complex CRUD, filters, roles, large tables and forms. Implemented client workflows and API endpoints with relational data in PostgreSQL via Sequelize.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Sequelize",
        "PostgreSQL",
        "REST API",
        "WebSocket",
        "Redux",
      ],
      images: ["/images/workloadFirst.png", "/images/workloadSecond.png"],
    },
    {
      name: "ICTIS",
      description: "Internal institute platform for IKTI B SFedU.",
      href: "https://ictis.sfedu.ru/",
      details:
        "Corporate platform for storing and managing internal information. Personal cabinets, forms, and services for students, staff, and admins. Data workflows, user scenarios, and backend API integration.",
      stack: ["JavaScript", "WordPress", "Elementor", "PHP", "MySQL"],
      images: ["/images/ictisFirst.png", "/images/ictisSecond.png"],
      links: [{ label: "Platform", href: "https://ictis.sfedu.ru/" }],
    },
    {
      name: "SFedU applicants platform (ICTIS)",
      description:
        "Web service for applicants: programs, requirements, and admission rules.",
      href: "https://abit-ictis.sfedu.ru/directions?level=1",
      details:
        "Platform that aggregates directions, contests, and admission rules. Clear structure, navigation, and fast access to key data for choosing a program.",
      stack: ["WordPress", "JavaScript", "PHP", "MySQL", "CSS"],
      images: ["/images/abitFirst.png", "/images/abitSecond.png"],
      links: [
        {
          label: "Platform",
          href: "https://abit-ictis.sfedu.ru/directions?level=1",
        },
      ],
    },
    {
      name: "SOVA-TECH",
      description: "CRM for repair, operations, and maintenance — full product cycle.",
      href: "https://sova-fix.com",
      details:
        "CRM for managing repair and facility operations: tables, forms, business logic, filters, statuses, and API integrations. Covered frontend modules and backend endpoints for operational workflows.",
      stack: [
        "Vue",
        "Nuxt",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "REST API",
        "Pinia",
        "PrimeVue",
      ],
      images: ["/images/sovaFirst.png", "/images/sovaSecond.png"],
      links: [{ label: "Landing", href: "https://sova-tech.com" }],
    },
  ],
};

const profileRu: Profile = {
  name: "Никита Капылов",
  title: "Full-stack Developer",
  location: "Россия, г. Таганрог",
  summary:
    "Делаю продуктовые web-системы по полному циклу — от UI и пользовательских сценариев до API, бизнес-логики и баз данных. Фронт: React / Next.js, Vue / Nuxt, TypeScript. Бэкенд: Node.js, Express, Sequelize, PostgreSQL и MongoDB. Ценю чистую архитектуру, надёжный CRUD и сервисы, которые остаются быстрыми при росте данных.",
  contacts: sharedContactsRu,
  stack: sharedStack,
  experience: [
    {
      period: "Ноябрь 2025 — настоящее время",
      company: "SmartPlayer",
      title: "Full-stack Developer",
      bullets: [
        "Разработка Digital Signage платформы SmartPlayer для централизованных сетей экранов в ритейле, банках и корпоративных пространствах.",
        "Редактор контента и расписания: плейлисты, мультизонные раскладки, виджеты и удалённая публикация из браузера.",
        "API управления устройствами и сетями: парки экранов, лицензии (Screen / VideoWall / Touch / Sound), роли и отчётность.",
        "Интеграции с инфраструктурой клиентов и POS/ритейл-системами; real-time синхронизация и управление воспроизведением на тысячах поверхностей.",
      ],
    },
    {
      period: "Март 2025 — Ноябрь 2025",
      company: "Hantico",
      title: "Full-stack Developer",
      bullets: [
        "Разработка платформы-агрегатора для таксопарков — клиент и серверная часть.",
        "Интеграции с API Яндекса: авторизация, обмен данными, мониторинг заказов.",
        "REST-эндпоинты и модели данных для парков, водителей и цепочек заказов.",
        "Корпоративные лендинги, оптимизация UI и покрытие кода тестами.",
      ],
    },
    {
      period: "Июнь 2023 — настоящее время (part-time)",
      company: "ООО «Центр исследований и разработки»",
      title: "Full-stack Developer",
      bullets: [
        "Workload — система учебной нагрузки: сложные таблицы, формы, фильтры и полный CRUD API + UI.",
        "РУМЦ — инклюзивная платформа: роли, формы, бизнес-логика и слой данных.",
        "ССПС — сервис конференции с сущностями, статусами, auth-модулями и REST-интеграциями.",
        "Ostarbaiter — data-driven платформа с CRUD-сценариями на клиенте и бэкенде.",
        "ICTIS / Ilinsky — порталы и внутренние модули: UI, API и контентные процессы.",
        "Корпоративные сервисы end-to-end: интерфейсы, Express API, модели PostgreSQL/Mongo и оптимизация UI.",
      ],
    },
    {
      period: "Май 2022 — Июнь 2023",
      company: "SOVA-TECH",
      title: "Full-stack Developer",
      bullets: [
        "CRM для ремонта и ТО: таблицы, формы и серверная бизнес-логика.",
        "Интеграция REST API, БД и Telegram-бота для операционных уведомлений.",
        "Оптимизация UI и SEO публичных страниц.",
      ],
    },
  ],
  achievements: [
    "Победитель хакатона CuberGarden 19: «Система анализа вовлечённости пользователей в медиаконтент» (Нейротех).",
    "Победитель «Южный ИТ-форум 2025»: «Сервис проверки хостов и DNS-резолвинга» (AEZA).",
    "Победитель хакатона CuberGarden 18: «Интерактивная карта офиса» (IBS DUNICE).",
    "Участие в хакатонах CuberGarden 16/17, реализации кейсов от компаний IBS DUNICE / OJJETTO.",
  ],
  projects: [
    {
      name: "SmartPlayer",
      description:
        "Digital Signage платформа — управление сетями экранов, контентом и расписанием из одного места.",
      href: "https://smartplayer.ru/",
      details:
        "Профессиональное ПО Digital Signage для бизнеса и ритейла: экраны в единой сети и централизованное управление. Редактор контента и расписания, мультизоны / видеостены, интерактивные виджеты и навигация, фоновый звук, модули лицензий (Smart Screen, VideoWall, Touch, Sound, School). Фичи на UI и API для удалённого управления, парка устройств и синхронизации воспроизведения — среди клиентов T-Bank, Hoff, Окей, Dodo Brands.",
      stack: [
        "TypeScript",
        "Vue",
        "Node.js",
        "Express",
        "REST API",
        "WebSocket",
        "PostgreSQL",
        "MongoDB",
      ],
      images: ["/images/smartplayerFirst.png"],
      links: [{ label: "Сайт", href: "https://smartplayer.ru/" }],
    },
    {
      name: "SportCut",
      description:
        "Десктопный видеоредактор для спорта — нарезка клипов, лайв-разметка, телестрация и AI-трекинг.",
      href: "https://sportcut.youchip.pro",
      details:
        "Продукт для тренеров и академий: загрузка и захват матчевого видео, тегирование событий через коллекции и горячие клавиши, нарезка клипов в плейлисты или фильм, телестрация (зоны, стрелки, фигуры, текст) и экспорт клипов и отчётов (PDF / CSV / Excel / XML). Работал над сценариями редактора, инструментами телестрации, органайзером/плейлистами и модулями AI-трекинга / разметки для анализа футбола и хоккея.",
      stack: [
        "TypeScript",
        "Electron",
        "React",
        "Canvas",
        "Node.js",
        "Video",
        "AI Tracking",
      ],
      images: ["/images/sportcutFirst.png", "/images/sportcutSecond.png"],
      links: [{ label: "Сайт", href: "https://sportcut.youchip.pro" }],
    },
    {
      name: "Hantico",
      description:
        "CRM-платформа для таксопарков и платформенной занятости — UI, API и данные.",
      href: "https://hantico.ru/",
      details:
        "Продуктовая CRM для парков: клиенты, водители, финансы, отчёты и аналитика. Сложные табличные интерфейсы с фильтрацией и визуализацией, API-интеграции и real-time обновления. Фокус на производительность, масштабируемость и работу с большими данными на всём стеке.",
      stack: [
        "Vue",
        "Nuxt",
        "TypeScript",
        "Node.js",
        "Express",
        "REST API",
        "WebSocket",
        "PostgreSQL",
        "PrimeVue",
        "Pinia",
      ],
      images: ["/images/hanticoFirst.png", "/images/hanticoSecond.png"],
      links: [{ label: "Сайт", href: "https://hantico.ru/" }],
    },
    {
      name: "РУМЦ",
      description:
        "Инклюзивная платформа для студентов и работодателей с ролями, кабинетами и API.",
      href: "https://digitaltwin.sfedu.ru/",
      details:
        "Платформа для студентов с особыми образовательными потребностями и работодателей: личные кабинеты, формы, роли и коммуникация между студентами, вузами и организациями. UI с акцентом на доступность плюс бэкенд-потоки auth, ролей и обмена данными.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Sequelize",
        "PostgreSQL",
        "Zustand",
        "TanStack Query",
        "React Hook Form",
      ],
      images: ["/images/rumcFirst.png", "/images/rumcSecond.png"],
      links: [{ label: "Платформа", href: "https://digitaltwin.sfedu.ru/" }],
    },
    {
      name: "ССПС",
      description:
        "Платформа научной конференции: auth, подача материалов и REST-бэкенд.",
      href: "https://ssas.sfedu.ru/",
      details:
        "Платформа конференции: роли пользователей, модули аутентификации, формы подачи материалов и интеграция с REST API. Работал и над UX подачи, и над серверной валидацией / статусными пайплайнами.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "TanStack Query",
        "Redux",
      ],
      images: ["/images/ssFirst.png", "/images/ssSecond.png"],
      links: [{ label: "Платформа", href: "https://ssas.sfedu.ru/" }],
    },
    {
      name: "WORKLOAD",
      description:
        "Система распределения учебной нагрузки — тяжёлый CRUD на UI и API.",
      details:
        "ИС для распределения нагрузки преподавателей: сложный CRUD, фильтры, роли, большие таблицы и формы. Клиентские сценарии и API-эндпоинты с реляционными данными в PostgreSQL через Sequelize.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Sequelize",
        "PostgreSQL",
        "REST API",
        "WebSocket",
        "Redux",
      ],
      images: ["/images/workloadFirst.png", "/images/workloadSecond.png"],
    },
    {
      name: "ICTIS",
      description: "Внутренняя платформа института ИКТИБ ЮФУ.",
      href: "https://ictis.sfedu.ru/",
      details:
        "Корпоративная платформа для хранения и управления внутренней информацией. Личные кабинеты, формы и сервисы для студентов, сотрудников и администраций. Работа с данными, пользовательскими сценариями и интеграция с backend-API.",
      stack: ["JavaScript", "WordPress", "Elementor", "PHP", "MySQL"],
      images: ["/images/ictisFirst.png", "/images/ictisSecond.png"],
      links: [{ label: "Платформа", href: "https://ictis.sfedu.ru/" }],
    },
    {
      name: "Платформа абитуриентов ЮФУ (ICTIS)",
      description:
        "Веб-сервис для абитуриентов: направления, требования и правила поступления.",
      href: "https://abit-ictis.sfedu.ru/directions?level=1",
      details:
        "Платформа, которая агрегирует направления, конкурсы и правила поступления. Понятная структура, навигация и быстрый доступ к ключевым данным для выбора программы.",
      stack: ["WordPress", "JavaScript", "PHP", "MySQL", "CSS"],
      images: ["/images/abitFirst.png", "/images/abitSecond.png"],
      links: [
        {
          label: "Платформа",
          href: "https://abit-ictis.sfedu.ru/directions?level=1",
        },
      ],
    },
    {
      name: "SOVA-TECH",
      description: "CRM для ремонта, эксплуатации и ТО — полный продуктовый цикл.",
      href: "https://sova-tech.com",
      details:
        "CRM для управления ремонтом и эксплуатацией объектов: таблицы, формы, бизнес-логика, фильтрация, статусы и API-интеграции. Фронтенд-модули и бэкенд-эндпоинты для операционных процессов.",
      stack: [
        "Vue",
        "Nuxt",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "REST API",
        "Pinia",
        "PrimeVue",
      ],
      images: ["/images/sovaFirst.png", "/images/sovaSecond.png"],
      links: [{ label: "Лендинг", href: "https://sova-tech.com" }],
    },
  ],
};

export const profiles: Record<Locale, Profile> = {
  en: profileEn,
  ru: profileRu,
};

/** Default export for metadata / SSR-friendly EN baseline */
export const profile = profileEn;
