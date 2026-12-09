import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  PORTFOLIO_ANCHORS,
  SeniorityLevel,
  calculateAge,
  calculateYearsSince,
  countUniqueTechnologies,
  formatPeriodWithDuration,
  getSeniorityLevel
} from '../utils/portfolio-metrics.util';

export type PortfolioLang = 'es' | 'en';

export interface PipelineNode {
  id: string;
  step: string;
  label: string;
  shortMetric: string;
  icon: string;
  tone: 'cyan' | 'amber' | 'crimson' | 'emerald';
  title: string;
  detail: string;
  tags: string[];
  catQuip: string;
}

export interface TechPillar {
  id: string;
  title: string;
  eyebrow: string;
  icon: string;
  tone: 'cyan' | 'emerald' | 'crimson' | 'amber';
  headline: string;
  detail: string;
  tags: string[];
  catQuip: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  contractType: string;
  impactBadge: string;
  summary: string;
  highlights: string[];
  stack: string[];
  catQuip: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  cvMeta: string;
  role: string;
  category: 'saas' | 'hardware' | 'realtime';
  categoryLabel: string;
  accentTone: 'cyan' | 'crimson' | 'emerald' | 'amber';
  context: string;
  description: string;
  architectureHighlights: string[];
  stack: string[];
  primaryLinkUrl: string;
  primaryLinkLabel: string;
  cvLinkUrl: string;
  cvLinkLabel: string;
  isLiveUrl: boolean;
  catQuip: string;
}

export interface CvKpiItem {
  value: string;
  label: string;
}

export interface CvSkillGroup {
  title: string;
  skills: string;
}

export interface CvLanguageItem {
  label: string;
  detail: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  countPrefix: string;
  countStart: number;
  countTarget: number;
  countSuffix: string;
  label: string;
  catQuip: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  handle: string;
  copyValue: string;
  href: string;
  actionLabel: string;
  icon: string;
  tone: 'amber' | 'emerald' | 'cyan' | 'crimson';
  external: boolean;
  catQuip: string;
  actionQuip: string;
}

export interface NavAnchorItem {
  id: string;
  label: string;
}

export interface PortfolioCopy {
  nav: {
    brand: string;
    anchors: NavAnchorItem[];
    projectsCta: string;
    cvCta: string;
    backToPortfolio: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    catLabel: string;
    catSleepAria: string;
    catWakeAria: string;
  };
  home: {
    availabilityBadge: string;
    seniorityBadge: string;
    eyebrow: string;
    name: string;
    role: string;
    tagline: string;
    primaryCta: string;
    cvCta: string;
    copyEmailCta: string;
    copiedLabel: string;
    avatarLabel: string;
    avatarCaption: string;
    highlights: HeroMetric[];
    catQuips: {
      statusCard: string;
      projectsButton: string;
      cvButton: string;
      copyEmailHover: string;
      copyEmailDone: string;
      copyContactHover: string;
      copyContactDone: string;
    };
  };
  pipeline: {
    title: string;
    subtitle: string;
    clickHint: string;
    mascotHint: string;
    terminalQuip: string;
    telemetryQuip: string;
    nodes: PipelineNode[];
  };
  about: {
    paragraphs: string[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    pageTitle: string;
    pageSubtitle: string;
    inspectCta: string;
    allCatalogCta: string;
    filterAll: string;
    filterSaas: string;
    filterHardware: string;
    filterRealtime: string;
    highlightsTitle: string;
    roleLabel: string;
    stackLabel: string;
    closeBtn: string;
    heroQuip: string;
    filterQuips: {
      all: string;
      saas: string;
      hardware: string;
      realtime: string;
    };
    items: ProjectItem[];
  };
  stack: {
    eyebrow: string;
    badge: string;
    title: string;
    subtitle: string;
    items: TechPillar[];
  };
  education: {
    eyebrow: string;
    title: string;
    profileMeta: string;
    ageLabel: string;
    cvEducationSummary: string;
    cards: {
      id: string;
      icon: string;
      title: string;
      badge: string;
      lines: string[];
      catQuip: string;
    }[];
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyBtn: string;
    copiedToast: string;
    items: ContactLinkItem[];
  };
  footer: {
    note: string;
    location: string;
  };
  cvModal: {
    title: string;
    subtitle: string;
    downloadPdfBtn: string;
    printBtn: string;
    closeBtn: string;
    downloadNote: string;
    levelBadge: string;
    roleSubtitle: string;
    locationWithAge: string;
    portfolioLabel: string;
    liveDemoLabel: string;
    summaryTitle: string;
    summaryText: string;
    kpis: CvKpiItem[];
    experienceTitle: string;
    stackLabel: string;
    projectsTitle: string;
    educationTitle: string;
    educationDegree: string;
    educationInstitution: string;
    educationDetail: string;
    skillsTitle: string;
    skillGroups: CvSkillGroup[];
    languagesTitle: string;
    languagesList: CvLanguageItem[];
    footerRole: string;
    footerPortfolioLabel: string;
  };
}

function buildExperienceItems(lang: PortfolioLang, now: Date): ExperienceItem[] {
  const serdimprePeriod = formatPeriodWithDuration(2024, 10, 2026, 6, lang, now);
  const tmdPeriod = formatPeriodWithDuration(2026, 6, 2026, 11, lang, now);

  if (lang === 'es') {
    return [
      {
        id: 'serdimpre',
        role: 'Fullstack .NET Developer',
        company: 'Serdimpre C.A.',
        period: serdimprePeriod,
        contractType: 'Tiempo Completo',
        impactBadge: '-60% Tiempo de Respuesta API',
        summary:
          'Ingeniería y evolución integral de LEsys, plataforma SaaS de facturación web fiscal de alta disponibilidad con arquitectura Multi-Tenant y soporte multi-idioma (i18n).',
        highlights: [
          'Diseñé e implementé la arquitectura Multi-Tenant e internacionalización (i18n) en ASP.NET Core (.NET 8+), garantizando aislamiento estricto de datos por inquilino.',
          'Reduje en un 60% el tiempo de respuesta de los endpoints críticos combinando caché distribuida en Redis con ejecución paralela segura mediante Task.WhenAll.',
          'Optimicé consultas complejas en PostgreSQL y Entity Framework Core / LINQ, eliminando cuellos de botella en procesos transaccionales de facturación fiscal.',
          'Implementé notificaciones y sincronización bidireccional en tiempo real con SignalR / WebSockets junto a colas y tareas programadas resilientes usando Hangfire e IHostedService.',
          'Desarrollé módulos administrativos y flujos operativos responsivos en frontend con MudBlazor / Blazor integrados mediante RESTful APIs seguras.'
        ],
        stack: [
          '.NET 8+',
          'C#',
          'ASP.NET Core',
          'Multi-Tenant',
          'i18n',
          'PostgreSQL',
          'EF Core',
          'LINQ',
          'Redis',
          'Task.WhenAll',
          'SignalR',
          'WebSockets',
          'Hangfire',
          'IHostedService',
          'MudBlazor'
        ],
        catQuip: 'Serdimpre: -60% ms con Redis!'
      },
      {
        id: 'tmd',
        role: 'Fullstack .NET Developer (MVP por honorarios)',
        company: 'Two Millions Dreams (TMD)',
        period: tmdPeriod,
        contractType: 'Contrato MVP por Honorarios',
        impactBadge: 'Integración Hardware Tiempo Real',
        summary:
          'Desarrollo de aplicación de escritorio Windows en .NET / C# (Snap360) para coordinación y control de dispositivos físicos y periféricos en entorno productivo.',
        highlights: [
          'Construí el software de escritorio Windows en .NET / C# para orquestar sensores y periféricos de hardware con respuesta determinista.',
          'Implementé integración bidireccional en tiempo real entre el cliente desktop y los periféricos físicos, asegurando estabilidad continua durante la operación.',
          'Diseñé flujos de procesamiento asíncrono de baja latencia para evitar bloqueos de interfaz y cumplir los hitos de entrega del MVP productivo.'
        ],
        stack: [
          '.NET',
          'C#',
          'Windows Desktop',
          'Hardware & Peripherals I/O',
          'Bidirectional Real-Time',
          'Low-Latency Async'
        ],
        catQuip: 'TMD: Hardware en tiempo real!'
      }
    ];
  }

  return [
    {
      id: 'serdimpre',
      role: 'Fullstack .NET Developer',
      company: 'Serdimpre C.A.',
      period: serdimprePeriod,
      contractType: 'Full-Time',
      impactBadge: '-60% API Response Time',
      summary:
        'End-to-end engineering of LEsys, a high-availability fiscal web invoicing SaaS platform built on a Multi-Tenant architecture with full internationalization (i18n).',
      highlights: [
        'Architected and maintained the Multi-Tenant core and localization (i18n) layer in ASP.NET Core (.NET 8+), enforcing strict tenant data isolation.',
        'Reduced critical API response times by 60% by combining Redis distributed caching with safe parallel execution using Task.WhenAll.',
        'Tuned high-volume PostgreSQL and Entity Framework Core / LINQ queries, eliminating bottlenecks in core fiscal invoicing transactions.',
        'Engineered real-time bidirectional updates via SignalR / WebSockets alongside resilient background job pipelines with Hangfire and IHostedService.',
        'Built responsive administrative views and operational workflows in MudBlazor / Blazor backed by secure RESTful APIs.'
      ],
      stack: [
        '.NET 8+',
        'C#',
        'ASP.NET Core',
        'Multi-Tenant',
        'i18n',
        'PostgreSQL',
        'EF Core',
        'LINQ',
        'Redis',
        'Task.WhenAll',
        'SignalR',
        'WebSockets',
        'Hangfire',
        'IHostedService',
        'MudBlazor'
      ],
      catQuip: 'Serdimpre: -60% ms via Redis!'
    },
    {
      id: 'tmd',
      role: 'Fullstack .NET Developer (Contract MVP)',
      company: 'Two Millions Dreams (TMD)',
      period: tmdPeriod,
      contractType: 'Contract MVP',
      impactBadge: 'Real-Time Hardware I/O',
      summary:
        'Developed the Snap360 Windows desktop application in .NET / C# for real-time coordination and control of physical hardware and peripherals.',
      highlights: [
        'Engineered Windows desktop software in .NET / C# to orchestrate hardware peripherals with deterministic operational behavior.',
        'Implemented bidirectional real-time integration between the .NET desktop client and physical devices for continuous production reliability.',
        'Designed low-latency asynchronous processing pipelines to keep the UI responsive and deliver the production MVP on schedule.'
      ],
      stack: [
        '.NET',
        'C#',
        'Windows Desktop',
        'Hardware & Peripherals I/O',
        'Bidirectional Real-Time',
        'Low-Latency Async'
      ],
      catQuip: 'TMD: Real-time hardware I/O!'
    }
  ];
}

function buildProjectItems(lang: PortfolioLang, now: Date): ProjectItem[] {
  const serdimprePeriod = formatPeriodWithDuration(2024, 10, 2026, 6, lang, now);
  const tmdPeriod = formatPeriodWithDuration(2026, 6, 2026, 11, lang, now);

  if (lang === 'es') {
    return [
      {
        id: 'lesys',
        title: 'LEsys — Sistema SaaS de Facturación Web',
        subtitle: `Serdimpre C.A. · ${serdimprePeriod}`,
        cvMeta: `SaaS Empresarial Multi-Tenant · Producción (${serdimprePeriod})`,
        role: 'Fullstack Developer · Arquitectura Backend, Multi-Tenant & MudBlazor',
        category: 'saas',
        categoryLabel: 'SaaS Multi-Tenant',
        accentTone: 'emerald',
        context: 'Plataforma empresarial de facturación web fiscal con internacionalización (i18n) y alta disponibilidad.',
        description:
          'Plataforma SaaS de facturación fiscal web diseñada para alta concurrencia, aislamiento multi-tenant e internacionalización (i18n).',
        architectureHighlights: [
          'Arquitectura Multi-Tenant con aislamiento por cliente e internacionalización (i18n).',
          'Optimización de latencia (-60%) con Redis Cache y Task.WhenAll; tuning de consultas PostgreSQL / LINQ.',
          'Sincronización en tiempo real via SignalR y procesamiento asíncrono en segundo plano con Hangfire / IHostedService sobre UI en MudBlazor.'
        ],
        stack: ['.NET 8+', 'C#', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'SignalR', 'Hangfire', 'MudBlazor'],
        primaryLinkUrl: 'https://github.com/NasriZerbeh',
        primaryLinkLabel: 'Perfil en GitHub',
        cvLinkUrl: 'https://github.com/NasriZerbeh',
        cvLinkLabel: 'github.com/NasriZerbeh',
        isLiveUrl: false,
        catQuip: 'LEsys: SaaS fiscal + Redis!'
      },
      {
        id: 'snap360',
        title: 'Snap360 — Software de Control de Hardware',
        subtitle: `Two Millions Dreams (TMD) · ${tmdPeriod}`,
        cvMeta: `Aplicación Desktop Windows · Contrato MVP (${tmdPeriod})`,
        role: 'Fullstack Developer (Contrato MVP) · .NET/C# Desktop & I/O',
        category: 'hardware',
        categoryLabel: 'Desktop / Hardware',
        accentTone: 'crimson',
        context: 'Contrato MVP para software de escritorio en .NET/C# conectado a periféricos físicos.',
        description:
          'Software de escritorio en .NET / C# para control e integración bidireccional en tiempo real con periféricos de hardware físico.',
        architectureHighlights: [
          'Comunicación bidireccional de baja latencia con periféricos y manejo asíncrono no bloqueante.',
          'Entrega completa de MVP productivo bajo contrato por honorarios con Two Millions Dreams (TMD).'
        ],
        stack: ['.NET', 'C#', 'Windows Desktop', 'Bidirectional I/O', 'Async Processing'],
        primaryLinkUrl: 'https://github.com/NasriZerbeh',
        primaryLinkLabel: 'Perfil en GitHub',
        cvLinkUrl: 'https://github.com/NasriZerbeh',
        cvLinkLabel: 'github.com/NasriZerbeh',
        isLiveUrl: false,
        catQuip: 'Snap360: I/O baja latencia!'
      },
      {
        id: 'neocharge-novasplay',
        title: 'NeoCharge & Novasplay — SaaS de Recargas',
        subtitle: 'Proyecto Propio · En producción · Actualidad',
        cvMeta: 'Producto Propio Multi-Tenant · neocharge.app · novasplay.neocharge.app',
        role: 'Arquitecto & Fullstack Developer · .NET 8+ & Angular',
        category: 'saas',
        categoryLabel: 'SaaS Propio',
        accentTone: 'amber',
        context: 'Plataforma propia para gestión y automatización de recargas digitales multi-tenant.',
        description:
          'Plataforma SaaS multi-tenant para gestión transaccional, automatización y trazabilidad de recargas digitales, con APIs RESTful y webhooks.',
        architectureHighlights: [
          'Arquitectura limpia por capas (Domain, Application, Infrastructure, API) en .NET 8+ con autenticación OAuth2 / JWT y seguridad en fronteras.',
          'Panel web administrativo en Angular / TypeScript, persistencia en PostgreSQL y despliegue en Docker sobre VPS (Hetzner/Contabo) tras Cloudflare.'
        ],
        stack: ['.NET 8+', 'ASP.NET Core', 'Angular', 'TypeScript', 'PostgreSQL', 'Webhooks', 'OAuth2', 'JWT', 'Docker', 'Cloudflare'],
        primaryLinkUrl: 'https://github.com/NasriZerbeh',
        primaryLinkLabel: 'Perfil en GitHub',
        cvLinkUrl: 'https://neocharge.app',
        cvLinkLabel: 'neocharge.app',
        isLiveUrl: false,
        catQuip: 'NeoCharge: Clean Architecture!'
      },
      {
        id: 'neocharge-games',
        title: 'NeoCharge Games — Juegos de Mesa Online',
        subtitle: 'Plataforma Web · En producción · Actualidad',
        cvMeta: 'Aplicación Web en Tiempo Real · Producción',
        role: 'Fullstack Developer · Tiempo Real & Despliegue Web',
        category: 'realtime',
        categoryLabel: 'En Producción',
        accentTone: 'cyan',
        context: 'Plataforma de juegos de mesa online publicada en la web.',
        description:
          'Plataforma multijugador web con salas en vivo, sincronización instantánea de partidas y experiencia responsive para escritorio y móvil.',
        architectureHighlights: [
          'Estado de partidas sincronizado en tiempo real mediante SignalR / WebSockets con reconexión resiliente.',
          'Frontend en Angular / TypeScript desplegado en producción bajo Cloudflare en www.tecnocats.com/games/.'
        ],
        stack: ['ASP.NET Core', 'SignalR', 'WebSockets', 'Angular', 'TypeScript', 'Cloudflare'],
        primaryLinkUrl: 'https://www.tecnocats.com/games/',
        primaryLinkLabel: 'Abrir TecnoGames',
        cvLinkUrl: 'https://www.tecnocats.com/games/',
        cvLinkLabel: 'www.tecnocats.com/games/',
        isLiveUrl: true,
        catQuip: '¡Vamos a TecnoGames!'
      }
    ];
  }

  return [
    {
      id: 'lesys',
      title: 'LEsys — Web Invoicing SaaS System',
      subtitle: `Serdimpre C.A. · ${serdimprePeriod}`,
      cvMeta: `Enterprise Multi-Tenant SaaS · Production (${serdimprePeriod})`,
      role: 'Fullstack Developer · Backend Architecture, Multi-Tenant & MudBlazor',
      category: 'saas',
      categoryLabel: 'Multi-Tenant SaaS',
      accentTone: 'emerald',
      context: 'Enterprise fiscal web invoicing platform with i18n and high concurrency.',
      description:
        'Fiscal web invoicing SaaS platform engineered for concurrent workloads, tenant isolation, and multi-language (i18n) operations.',
      architectureHighlights: [
        'Multi-Tenant architecture with tenant data isolation and full i18n support.',
        'Delivered -60% API latency via Redis caching and Task.WhenAll alongside tuned PostgreSQL / LINQ queries.',
        'Real-time SignalR notifications and background scheduling with Hangfire / IHostedService paired with a MudBlazor UI.'
      ],
      stack: ['.NET 8+', 'C#', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'SignalR', 'Hangfire', 'MudBlazor'],
      primaryLinkUrl: 'https://github.com/NasriZerbeh',
      primaryLinkLabel: 'GitHub Profile',
      cvLinkUrl: 'https://github.com/NasriZerbeh',
      cvLinkLabel: 'github.com/NasriZerbeh',
      isLiveUrl: false,
      catQuip: 'LEsys: Fiscal SaaS + Redis!'
    },
    {
      id: 'snap360',
      title: 'Snap360 — Hardware Control Software',
      subtitle: `Two Millions Dreams (TMD) · ${tmdPeriod}`,
      cvMeta: `Windows Desktop Application · Contract MVP (${tmdPeriod})`,
      role: 'Fullstack Developer (Contract MVP) · .NET/C# Desktop & I/O',
      category: 'hardware',
      categoryLabel: 'Desktop / Hardware',
      accentTone: 'crimson',
      context: 'MVP contract for .NET/C# desktop software connected to physical peripherals.',
      description:
        '.NET / C# Windows desktop software orchestrating physical peripherals through bidirectional real-time communication.',
      architectureHighlights: [
        'Low-latency bidirectional peripheral integration with non-blocking asynchronous execution flows.',
        'Delivered as a production-ready contract MVP for Two Millions Dreams (TMD).'
      ],
      stack: ['.NET', 'C#', 'Windows Desktop', 'Bidirectional I/O', 'Async Processing'],
      primaryLinkUrl: 'https://github.com/NasriZerbeh',
      primaryLinkLabel: 'GitHub Profile',
      cvLinkUrl: 'https://github.com/NasriZerbeh',
      cvLinkLabel: 'github.com/NasriZerbeh',
      isLiveUrl: false,
      catQuip: 'Snap360: Low-latency I/O!'
    },
    {
      id: 'neocharge-novasplay',
      title: 'NeoCharge & Novasplay — Top-Up SaaS',
      subtitle: 'Own Product · Live · Present',
      cvMeta: 'Proprietary Multi-Tenant SaaS · neocharge.app · novasplay.neocharge.app',
      role: 'Architect & Fullstack Developer · .NET 8+ & Angular',
      category: 'saas',
      categoryLabel: 'Own SaaS',
      accentTone: 'amber',
      context: 'Proprietary multi-tenant SaaS platform for digital recharge operations.',
      description:
        'Multi-tenant SaaS platform for transactional digital top-up management, automated fulfillment, RESTful APIs, and webhook integrations.',
      architectureHighlights: [
        'Clean Architecture across Domain, Application, Infrastructure, and API layers in .NET 8+ with OAuth2 / JWT boundary security.',
        'Angular / TypeScript admin console, PostgreSQL persistence, and Dockerized VPS deployment (Hetzner/Contabo) behind Cloudflare.'
      ],
      stack: ['.NET 8+', 'ASP.NET Core', 'Angular', 'TypeScript', 'PostgreSQL', 'Webhooks', 'OAuth2', 'JWT', 'Docker', 'Cloudflare'],
      primaryLinkUrl: 'https://github.com/NasriZerbeh',
      primaryLinkLabel: 'GitHub Profile',
      cvLinkUrl: 'https://neocharge.app',
      cvLinkLabel: 'neocharge.app',
      isLiveUrl: false,
      catQuip: 'NeoCharge: Clean Architecture!'
    },
    {
      id: 'neocharge-games',
      title: 'NeoCharge Games — Online Board Games',
      subtitle: 'Web Platform · Live · Present',
      cvMeta: 'Real-Time Web Platform · Live in Production',
      role: 'Fullstack Developer · Real-Time & Web Delivery',
      category: 'realtime',
      categoryLabel: 'Live in Production',
      accentTone: 'cyan',
      context: 'Online multiplayer board games platform live on the web.',
      description:
        'Multiplayer online tabletop games platform featuring live rooms, instant state synchronization, and responsive desktop/mobile gameplay.',
      architectureHighlights: [
        'Real-time room and match state synchronization over SignalR / WebSockets with resilient reconnection.',
        'Angular / TypeScript frontend deployed in production behind Cloudflare at www.tecnocats.com/games/.'
      ],
      stack: ['ASP.NET Core', 'SignalR', 'WebSockets', 'Angular', 'TypeScript', 'Cloudflare'],
      primaryLinkUrl: 'https://www.tecnocats.com/games/',
      primaryLinkLabel: 'Open TecnoGames',
      cvLinkUrl: 'https://www.tecnocats.com/games/',
      cvLinkLabel: 'www.tecnocats.com/games/',
      isLiveUrl: true,
      catQuip: "Let's play TecnoGames!"
    }
  ];
}

function buildStackItems(lang: PortfolioLang): TechPillar[] {
  if (lang === 'es') {
    return [
      {
        id: 'core',
        title: 'Core & Backend',
        eyebrow: '01 · Arquitectura',
        icon: 'pi pi-server',
        tone: 'crimson',
        headline: 'C# · .NET 8+ · ASP.NET Core · Multi-Tenant',
        detail:
          'Diseño de APIs REST limpias, aislamiento multi-tenant, internacionalización (i18n) y separación estricta de capas.',
        tags: ['C#', '.NET 8+', 'ASP.NET Core', 'Multi-Tenant', 'Clean Architecture', 'i18n'],
        catQuip: 'Core .NET 8+ Multi-Tenant!'
      },
      {
        id: 'data',
        title: 'Datos, Caché & Background',
        eyebrow: '02 · Rendimiento',
        icon: 'pi pi-database',
        tone: 'emerald',
        headline: 'PostgreSQL · SQL Server · Redis · Hangfire',
        detail:
          'Tuning de consultas PostgreSQL/LINQ, caché distribuida en Redis + Task.WhenAll (-60% ms) y colas resilientes en segundo plano.',
        tags: ['PostgreSQL', 'SQL Server', 'EF Core / LINQ', 'Redis', 'Task.WhenAll', 'Hangfire', 'IHostedService'],
        catQuip: 'PostgreSQL + Redis + Hangfire!'
      },
      {
        id: 'frontend',
        title: 'Tiempo Real, Frontend & Seguridad',
        eyebrow: '03 · Interfaz & Hubs',
        icon: 'pi pi-desktop',
        tone: 'cyan',
        headline: 'SignalR · Angular · Blazor · MudBlazor',
        detail:
          'Comunicación bidireccional en vivo con SignalR/WebSockets, UI responsive en Angular o Blazor/MudBlazor y validación en fronteras.',
        tags: ['SignalR / WebSockets', 'Angular', 'TypeScript', 'Blazor / MudBlazor', 'Auth & RBAC'],
        catQuip: 'SignalR + Angular en vivo!'
      },
      {
        id: 'cloud',
        title: 'Cloud, VPS & Flujos IA',
        eyebrow: '04 · Operación',
        icon: 'pi pi-cloud',
        tone: 'amber',
        headline: 'Docker · Hetzner / Contabo · Cloudflare',
        detail:
          'Empaquetado con Docker, despliegue Linux en VPS con DNS/SSL en Cloudflare y flujo de ingeniería acelerado por agentes IA.',
        tags: ['Docker', 'Hetzner / Contabo', 'Cloudflare', 'Git / GitHub', 'AI Workflows'],
        catQuip: 'Docker + VPS + Cloudflare!'
      }
    ];
  }

  return [
    {
      id: 'core',
      title: 'Core & Backend',
      eyebrow: '01 · Architecture',
      icon: 'pi pi-server',
      tone: 'crimson',
      headline: 'C# · .NET 8+ · ASP.NET Core · Multi-Tenant',
      detail:
        'Clean REST APIs, multi-tenant data isolation, localization (i18n), and strict layered boundaries.',
      tags: ['C#', '.NET 8+', 'ASP.NET Core', 'Multi-Tenant', 'Clean Architecture', 'i18n'],
      catQuip: '.NET 8+ Multi-Tenant Core!'
    },
    {
      id: 'data',
      title: 'Data, Cache & Background',
      eyebrow: '02 · Performance',
      icon: 'pi pi-database',
      tone: 'emerald',
      headline: 'PostgreSQL · SQL Server · Redis · Hangfire',
      detail:
        'PostgreSQL/LINQ query tuning, Redis distributed caching + Task.WhenAll (-60% ms), and resilient background queues.',
      tags: ['PostgreSQL', 'SQL Server', 'EF Core / LINQ', 'Redis', 'Task.WhenAll', 'Hangfire', 'IHostedService'],
      catQuip: 'PostgreSQL + Redis + Hangfire!'
    },
    {
      id: 'frontend',
      title: 'Real-Time, Frontend & Security',
      eyebrow: '03 · UI & Hubs',
      icon: 'pi pi-desktop',
      tone: 'cyan',
      headline: 'SignalR · Angular · Blazor · MudBlazor',
      detail:
        'Live bidirectional communication via SignalR/WebSockets, responsive Angular or Blazor/MudBlazor UIs, and boundary security.',
      tags: ['SignalR / WebSockets', 'Angular', 'TypeScript', 'Blazor / MudBlazor', 'Auth & RBAC'],
      catQuip: 'SignalR + Angular Live!'
    },
    {
      id: 'cloud',
      title: 'Cloud, VPS & AI Workflows',
      eyebrow: '04 · Operations',
      icon: 'pi pi-cloud',
      tone: 'amber',
      headline: 'Docker · Hetzner / Contabo · Cloudflare',
      detail:
        'Docker containerization, Linux VPS deployments behind Cloudflare DNS/SSL, and AI-assisted engineering workflows.',
      tags: ['Docker', 'Hetzner / Contabo', 'Cloudflare', 'Git / GitHub', 'AI Workflows'],
      catQuip: 'Docker + VPS + Cloudflare!'
    }
  ];
}

export function buildPortfolioCopy(lang: PortfolioLang, now: Date = new Date()): PortfolioCopy {
  const age = calculateAge(PORTFOLIO_ANCHORS.birthDateIso, now);
  const years = calculateYearsSince(
    PORTFOLIO_ANCHORS.experienceStartYear,
    PORTFOLIO_ANCHORS.experienceStartMonth,
    now
  );
  const seniority = getSeniorityLevel(years);
  const currentYear = now.getFullYear();
  const graduationYear = PORTFOLIO_ANCHORS.graduationYear;

  const experienceItems = buildExperienceItems(lang, now);
  const projectItems = buildProjectItems(lang, now);
  const projectCount = projectItems.length;
  const stackItems = buildStackItems(lang);
  const totalTechCount = countUniqueTechnologies(stackItems);

  if (lang === 'es') {
    return {
      nav: {
        brand: 'NZ // .NET',
        anchors: [
          { id: 'inicio', label: 'Inicio' },
          { id: 'experiencia', label: 'Experiencia' },
          { id: 'proyectos', label: 'Proyectos' },
          { id: 'stack', label: 'Stack' },
          { id: 'contacto', label: 'Contacto' }
        ],
        projectsCta: 'Catálogo',
        cvCta: 'CV',
        backToPortfolio: 'Volver al Portafolio',
        menuOpenLabel: 'Abrir menú de navegación',
        menuCloseLabel: 'Cerrar menú de navegación',
        catLabel: 'Nya-Bot',
        catSleepAria: 'Pausar o dormir a Nya-Bot',
        catWakeAria: 'Despertar a Nya-Bot'
      },
      home: {
        availabilityBadge: 'Remoto · LATAM / España · Inglés B1',
        seniorityBadge: `${seniority} · .NET`,
        eyebrow: 'FULLSTACK .NET 8+ · ENFOQUE BACKEND',
        name: 'Nasri Zerbeh',
        role: 'Arquitectura Multi-Tenant, APIs de Alto Rendimiento y Tiempo Real',
        tagline:
          'C#, ASP.NET Core, PostgreSQL/LINQ, Redis (-60% latencia), SignalR, Hangfire, Blazor/MudBlazor y Angular. Sistemas productivos desde diseño de dominio hasta VPS con Docker y Cloudflare.',
        primaryCta: 'Ver Proyectos',
        cvCta: 'Ver / Imprimir CV',
        copyEmailCta: 'Copiar Email',
        copiedLabel: '¡Copiado!',
        avatarLabel: 'Avatar retro pixelado de Nasri Zerbeh',
        avatarCaption: 'Barquisimeto · UTC-4',
        highlights: [
          {
            id: 'latency',
            value: '-60%',
            countPrefix: '-',
            countStart: 0,
            countTarget: 60,
            countSuffix: '%',
            label: 'Latencia API con Redis + Task.WhenAll',
            catQuip: '¡-60% ms con Redis + Task.WhenAll!'
          },
          {
            id: 'years',
            value: `${years}+`,
            countPrefix: '',
            countStart: 0,
            countTarget: years,
            countSuffix: '+',
            label: `${seniority} · Desde May 2023 (código y prod)`,
            catQuip: `¡${years}+ años (${seniority}) desde May 2023!`
          },
          {
            id: 'systems',
            value: `${projectCount}`,
            countPrefix: '',
            countStart: 0,
            countTarget: projectCount,
            countSuffix: '',
            label: 'Sistemas SaaS, Hardware & Real-Time',
            catQuip: `¡${projectCount} sistemas SaaS, Hardware & Real-Time!`
          },
          {
            id: 'degree',
            value: `${graduationYear}`,
            countPrefix: '',
            countStart: 2010,
            countTarget: graduationYear,
            countSuffix: '',
            label: 'TSU Informática IUJO · Inglés B1',
            catQuip: `¡TSU Informática IUJO ${graduationYear} · Inglés B1!`
          }
        ],
        catQuips: {
          statusCard: `¡Nasri Zerbeh (${seniority}) · Backend .NET disponible!`,
          projectsButton: '¡Vamos a ver los proyectos!',
          cvButton: '¡CV listo para imprimir en PDF!',
          copyEmailHover: '¡Copia mi email en 1 clic!',
          copyEmailDone: '¡Email copiado!',
          copyContactHover: '¡Copiar contacto rápido!',
          copyContactDone: '¡Copiado al portapapeles!'
        }
      },
      pipeline: {
        title: 'Pipeline .NET 8+ en Producción',
        subtitle: 'Flujo real de baja latencia',
        clickHint: 'Haz clic en un nodo para inspeccionar métricas',
        mascotHint: 'Nya-Bot activo · pasa sobre nodos o tarjetas',
        terminalQuip: '¡Pipeline .NET 8+ vivo a 60fps!',
        telemetryQuip: '¡Telemetría del nodo en tiempo real!',
        nodes: [
          {
            id: 'client',
            step: '01',
            label: 'Client',
            shortMetric: 'Angular / MudBlazor',
            icon: 'pi pi-desktop',
            tone: 'cyan',
            title: 'Cliente Web & Desktop (.NET / Angular)',
            detail:
              'Interfaces responsivas en Angular 19 / TypeScript y Blazor / MudBlazor para SaaS multi-tenant, además de clientes desktop en C# conectados a hardware.',
            tags: ['Angular', 'Blazor / MudBlazor', 'C# Desktop'],
            catQuip: 'Angular + MudBlazor al frente!'
          },
          {
            id: 'edge',
            step: '02',
            label: 'Cloudflare',
            shortMetric: 'SSL · Edge · VPS',
            icon: 'pi pi-shield',
            tone: 'amber',
            title: 'Edge, DNS & Contenedores VPS',
            detail:
              'Tráfico protegido con Cloudflare (DNS, SSL, caché de borde) enrutado hacia contenedores Docker en servidores Linux VPS (Hetzner / Contabo).',
            tags: ['Cloudflare', 'Docker', 'Hetzner / Contabo'],
            catQuip: 'SSL & Edge en Cloudflare!'
          },
          {
            id: 'api',
            step: '03',
            label: '.NET 8+ API',
            shortMetric: 'Multi-Tenant · i18n',
            icon: 'pi pi-server',
            tone: 'crimson',
            title: 'ASP.NET Core & Aislamiento Multi-Tenant',
            detail:
              'APIs REST modulares en .NET 8+ con resolución por inquilino, localización (i18n), validación estricta y workers en segundo plano con Hangfire / IHostedService.',
            tags: ['ASP.NET Core', 'Multi-Tenant', 'Hangfire', 'IHostedService'],
            catQuip: '.NET 8+ API Multi-Tenant!'
          },
          {
            id: 'redis',
            step: '04',
            label: 'Redis Cache',
            shortMetric: '-60% latencia',
            icon: 'pi pi-bolt',
            tone: 'emerald',
            title: 'Caché Distribuida & Concurrencia',
            detail:
              'Reducción comprobada del 60% en tiempos de respuesta combinando Redis Cache con ejecución paralela controlada mediante Task.WhenAll.',
            tags: ['Redis', 'Task.WhenAll', '-60% API ms'],
            catQuip: '-60% ms con Redis!'
          },
          {
            id: 'data',
            step: '05',
            label: 'PG / SignalR',
            shortMetric: 'LINQ + Real-Time',
            icon: 'pi pi-database',
            tone: 'cyan',
            title: 'PostgreSQL Tuning & Hubs en Tiempo Real',
            detail:
              'Optimización de consultas críticas en PostgreSQL / SQL Server con EF Core & LINQ, más sincronización bidireccional mediante SignalR y WebSockets.',
            tags: ['PostgreSQL', 'SQL Server', 'LINQ', 'SignalR'],
            catQuip: 'SignalR en tiempo real!'
          }
        ]
      },
      about: {
        paragraphs: [
          'Desarrollador Fullstack especializado en el ecosistema .NET 8+ (C#, ASP.NET Core) con fuerte enfoque en backend, arquitectura Multi-Tenant y rendimiento de APIs.',
          'Construyo sistemas desde mayo de 2023 combinando proyectos propios y experiencia formal en producción: optimización PostgreSQL/SQL Server, caché distribuida con Redis, mensajería en tiempo real con SignalR/WebSockets, trabajos en segundo plano con Hangfire/IHostedService y frontends en Angular y Blazor/MudBlazor.'
        ]
      },
      experience: {
        eyebrow: '01 // Trayectoria',
        title: 'Experiencia Profesional',
        subtitle:
          'Código y proyectos continuos desde mayo de 2023, junto a experiencia formal en sistemas SaaS multi-tenant de facturación fiscal y control de hardware en tiempo real.',
        items: experienceItems
      },
      projects: {
        eyebrow: '02 // Producción & Arquitectura',
        pageTitle: 'Proyectos Destacados',
        pageSubtitle:
          'Haz clic en cualquier tarjeta para inspeccionar su arquitectura, rol y decisiones técnicas sin salir de la página, o abre el catálogo filtrable.',
        inspectCta: 'Ver Arquitectura',
        allCatalogCta: 'Abrir catálogo completo',
        filterAll: 'Todos',
        filterSaas: 'SaaS & Multi-Tenant',
        filterHardware: 'Desktop & Hardware',
        filterRealtime: 'Tiempo Real & Web',
        highlightsTitle: 'Arquitectura e Impacto',
        roleLabel: 'Rol y Contexto',
        stackLabel: 'Stack Técnico',
        closeBtn: 'Cerrar',
        heroQuip: '¡Catálogo técnico filtrable!',
        filterQuips: {
          all: `¡Todos los ${projectCount} proyectos!`,
          saas: '¡Filtrando SaaS Multi-Tenant!',
          hardware: '¡Filtrando Desktop & Hardware!',
          realtime: '¡Filtrando Tiempo Real!'
        },
        items: projectItems
      },
      stack: {
        eyebrow: '03 // Capacidades Técnicas',
        badge: `${totalTechCount} tecnologías`,
        title: 'Stack & Ingeniería',
        subtitle: `Cuatro pilares técnicos (${totalTechCount} tecnologías) desde el núcleo de negocio en .NET hasta operación en contenedores VPS y flujos asistidos por IA.`,
        items: stackItems
      },
      education: {
        eyebrow: '04 // Formación & Perfil',
        title: 'Educación e Idiomas',
        profileMeta: `Barquisimeto, Venezuela · ${age} años`,
        ageLabel: `${age} años`,
        cvEducationSummary: `TSU en Informática — Instituto Universitario Jesús Obrero (IUJO), Egresado ${graduationYear}`,
        cards: [
          {
            id: 'iujo',
            icon: 'pi pi-graduation-cap',
            title: 'TSU en Informática',
            badge: `Egresado ${graduationYear}`,
            lines: [
              'Instituto Universitario Jesús Obrero (IUJO)',
              'Base sólida en ingeniería de software, bases de datos y sistemas.'
            ],
            catQuip: `¡Egresado IUJO ${graduationYear} · Bases sólidas!`
          },
          {
            id: 'languages',
            icon: 'pi pi-language',
            title: 'Idiomas',
            badge: 'ES Nativo · EN B1',
            lines: [
              'Español: Nativo — comunicación técnica y documentación.',
              'Inglés: B1 — lectura técnica fluida y colaboración asíncrona.'
            ],
            catQuip: '¡Español Nativo · Inglés técnico B1!'
          }
        ]
      },
      contacts: {
        eyebrow: '05 // Contacto en 1 Clic',
        title: 'Hablemos de tu próximo sistema',
        subtitle: `Barquisimeto, Venezuela · ${age} años · Disponible para roles remotos en LATAM y España.`,
        copyBtn: 'Copiar',
        copiedToast: '¡Copiado al portapapeles!',
        items: [
          {
            id: 'email',
            label: 'Email',
            handle: 'zerbehnasrielias@gmail.com',
            copyValue: 'zerbehnasrielias@gmail.com',
            href: 'mailto:zerbehnasrielias@gmail.com',
            actionLabel: 'Enviar correo',
            icon: 'pi pi-envelope',
            tone: 'amber',
            external: false,
            catQuip: '¡Escríbeme directo por Email!',
            actionQuip: '¡Abrir app de correo!'
          },
          {
            id: 'whatsapp',
            label: 'Teléfono / WhatsApp',
            handle: '+58 424 596 7276',
            copyValue: '+58 424 596 7276',
            href: 'https://wa.me/584245967276',
            actionLabel: 'Abrir WhatsApp',
            icon: 'pi pi-whatsapp',
            tone: 'emerald',
            external: true,
            catQuip: '¡WhatsApp directo en +58 424!',
            actionQuip: '¡Chatear por WhatsApp!'
          },
          {
            id: 'linkedin',
            label: 'LinkedIn',
            handle: 'linkedin.com/in/nasri-elias-zerbeh',
            copyValue: 'https://www.linkedin.com/in/nasri-elias-zerbeh/',
            href: 'https://www.linkedin.com/in/nasri-elias-zerbeh/',
            actionLabel: 'Ver perfil',
            icon: 'pi pi-linkedin',
            tone: 'cyan',
            external: true,
            catQuip: '¡Conectemos en LinkedIn!',
            actionQuip: '¡Abrir perfil de LinkedIn!'
          },
          {
            id: 'github',
            label: 'GitHub',
            handle: 'github.com/NasriZerbeh',
            copyValue: 'https://github.com/NasriZerbeh',
            href: 'https://github.com/NasriZerbeh',
            actionLabel: 'Ver repos',
            icon: 'pi pi-github',
            tone: 'crimson',
            external: true,
            catQuip: '¡Código C# & Angular en GitHub!',
            actionQuip: '¡Explorar repos en GitHub!'
          },
          {
            id: 'tecnogames',
            label: 'TecnoGames (Live)',
            handle: 'tecnocats.com/games',
            copyValue: 'https://www.tecnocats.com/games/',
            href: 'https://www.tecnocats.com/games/',
            actionLabel: 'Visitar',
            icon: 'pi pi-globe',
            tone: 'amber',
            external: true,
            catQuip: '¡Juegos online en TecnoGames!',
            actionQuip: '¡Abrir TecnoGames en vivo!'
          }
        ]
      },
      footer: {
        note: `© ${currentYear} Nasri Zerbeh · Fullstack .NET 8+ Developer`,
        location: `Barquisimeto, Venezuela · ${age} años · Remoto`
      },
      cvModal: {
        title: 'Currículum Vitae — Nasri Elias Zerbeh Mardo',
        subtitle: 'Alineado 100% con el PDF oficial · Descarga directa o impresión',
        downloadPdfBtn: 'Descargar PDF',
        printBtn: 'Imprimir',
        closeBtn: 'Cerrar',
        downloadNote:
          'Descarga el PDF oficial en 1 clic con "Descargar PDF" o imprime esta vista dinámica.',
        levelBadge: `Nivel ${seniority} · Remoto LATAM / España`,
        roleSubtitle: 'Fullstack Developer | Especialista en .NET 8+, C# & Angular / Blazor',
        locationWithAge: `Barquisimeto, Lara, Venezuela · ${age} años`,
        portfolioLabel: 'Portafolio:',
        liveDemoLabel: 'Demo Live:',
        summaryTitle: 'Perfil Profesional',
        summaryText: `Desarrollador Fullstack nivel ${seniority} con fuerte enfoque Backend en el ecosistema .NET 8+ (C#, ASP.NET Core), construyendo sistemas de producción de forma continua desde mayo de 2023. Especializado en diseño de APIs RESTful, arquitecturas Multi-Tenant, sistemas transaccionales e internacionalización (i18n). Experiencia comprobada reduciendo latencia mediante caché distribuida en Redis y concurrencia controlada (Task.WhenAll), optimización en PostgreSQL/SQL Server con Entity Framework Core y LINQ, comunicación en tiempo real con SignalR / WebSockets y jobs resilientes en segundo plano con Hangfire / IHostedService. Desarrollo frontends modernos en Angular y Blazor / MudBlazor, despliegues en VPS Linux con Docker y Cloudflare, y flujos de ingeniería asistidos por IA.`,
        kpis: [
          { value: '-60%', label: 'Latencia API con Redis + Task.WhenAll' },
          { value: `${years}+ · ${seniority}`, label: 'Desde May 2023 · Producción & Sistemas' },
          { value: `${projectCount}`, label: 'SaaS, Tiempo Real & Hardware I/O' },
          { value: `${graduationYear}`, label: 'TSU IUJO Informática · Inglés Técnico B1' }
        ],
        experienceTitle: 'Experiencia Profesional',
        stackLabel: 'Stack:',
        projectsTitle: 'Proyectos Destacados',
        educationTitle: 'Educación',
        educationDegree: 'Técnico Superior Universitario (TSU) en Informática',
        educationInstitution: `Instituto Universitario Jesús Obrero (IUJO) · Egresado ${graduationYear}`,
        educationDetail:
          'Formación sólida en ingeniería de software, estructuras de datos, bases de datos relacionales y arquitectura de sistemas.',
        skillsTitle: 'Competencias Técnicas',
        skillGroups: [
          {
            title: 'Core & Arquitectura',
            skills:
              'C#, .NET 8+, ASP.NET Core, RESTful APIs, Webhooks, Multi-Tenant, i18n, Task.WhenAll, Clean Architecture'
          },
          {
            title: 'Frontend',
            skills:
              'Angular, TypeScript, Blazor, MudBlazor, SignalR, WebSockets, HTML5, CSS3, Diseño Responsive, .NET Windows Desktop (Hardware I/O)'
          },
          {
            title: 'Data, Caché & Background',
            skills:
              'PostgreSQL, SQL Server, Entity Framework Core (EF Core), LINQ, Redis (Distributed Cache), Hangfire, IHostedService, Sistemas Transaccionales'
          },
          {
            title: 'Cloud, Infra, Seguridad & IA',
            skills:
              'Docker, VPS Hetzner / Contabo, Cloudflare (DNS, SSL, Edge), OAuth2, JWT, Git / GitHub, Workflows de Ingeniería Asistidos por IA'
          }
        ],
        languagesTitle: 'Idiomas',
        languagesList: [
          {
            label: 'Español',
            detail: 'Nativo — comunicación técnica, liderazgo y documentación.'
          },
          {
            label: 'Inglés',
            detail:
              'Intermedio B1 — lectura fluida de documentación técnica y comunicación escrita/oral en equipos remotos.'
          }
        ],
        footerRole: 'Nasri Elias Zerbeh Mardo · Fullstack .NET 8+ Developer',
        footerPortfolioLabel: 'Portafolio: tecnocats.com/portafolio-nasrizerbeh'
      }
    };
  }

  return {
    nav: {
      brand: 'NZ // .NET',
      anchors: [
        { id: 'inicio', label: 'Home' },
        { id: 'experiencia', label: 'Experience' },
        { id: 'proyectos', label: 'Projects' },
        { id: 'stack', label: 'Stack' },
        { id: 'contacto', label: 'Contact' }
      ],
      projectsCta: 'Catalog',
      cvCta: 'CV',
      backToPortfolio: 'Back to Portfolio',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      catLabel: 'Nya-Bot',
      catSleepAria: 'Pause or put Nya-Bot to sleep',
      catWakeAria: 'Wake up Nya-Bot'
    },
    home: {
      availabilityBadge: 'Remote · LATAM / Spain · English B1',
      seniorityBadge: `${seniority} · .NET`,
      eyebrow: 'FULLSTACK .NET 8+ · BACKEND-FOCUSED',
      name: 'Nasri Zerbeh',
      role: 'Multi-Tenant Architecture, High-Throughput APIs & Real-Time Systems',
      tagline:
        'C#, ASP.NET Core, PostgreSQL/LINQ, Redis (-60% latency), SignalR, Hangfire, Blazor/MudBlazor & Angular. Production systems engineered from domain architecture to Docker VPS & Cloudflare.',
      primaryCta: 'View Projects',
      cvCta: 'View / Print CV',
      copyEmailCta: 'Copy Email',
      copiedLabel: 'Copied!',
      avatarLabel: 'Retro pixel avatar frame for Nasri Zerbeh',
      avatarCaption: 'Barquisimeto · UTC-4',
      highlights: [
        {
          id: 'latency',
          value: '-60%',
          countPrefix: '-',
          countStart: 0,
          countTarget: 60,
          countSuffix: '%',
          label: 'API Latency via Redis + Task.WhenAll',
          catQuip: '-60% ms via Redis + Task.WhenAll!'
        },
        {
          id: 'years',
          value: `${years}+`,
          countPrefix: '',
          countStart: 0,
          countTarget: years,
          countSuffix: '+',
          label: `${seniority} · Since May 2023 (code & prod)`,
          catQuip: `${years}+ yrs (${seniority}) since May 2023!`
        },
        {
          id: 'systems',
          value: `${projectCount}`,
          countPrefix: '',
          countStart: 0,
          countTarget: projectCount,
          countSuffix: '',
          label: 'SaaS, Hardware & Real-Time Systems',
          catQuip: `${projectCount} SaaS, Hardware & Real-Time systems!`
        },
        {
          id: 'degree',
          value: `${graduationYear}`,
          countPrefix: '',
          countStart: 2010,
          countTarget: graduationYear,
          countSuffix: '',
          label: 'IUJO Computer Science · B1 Tech',
          catQuip: `IUJO CS Grad ${graduationYear} · English B1!`
        }
      ],
      catQuips: {
        statusCard: `Nasri Zerbeh (${seniority}) · .NET Backend ready!`,
        projectsButton: "Let's inspect the real projects!",
        cvButton: 'Print-ready PDF Resume!',
        copyEmailHover: 'Copy my email in 1 click!',
        copyEmailDone: 'Email copied!',
        copyContactHover: 'Quick 1-click copy!',
        copyContactDone: 'Copied to clipboard!'
      }
    },
    pipeline: {
      title: '.NET 8+ Production Pipeline',
      subtitle: 'Live low-latency architecture flow',
      clickHint: 'Click any node to inspect metrics',
      mascotHint: 'Nya-Bot active · hover nodes or cards',
      terminalQuip: 'Live .NET 8+ Pipeline at 60fps!',
      telemetryQuip: 'Live node telemetry & metrics!',
      nodes: [
        {
          id: 'client',
          step: '01',
          label: 'Client',
          shortMetric: 'Angular / MudBlazor',
          icon: 'pi pi-desktop',
          tone: 'cyan',
          title: 'Web & Desktop Clients (.NET / Angular)',
          detail:
            'Responsive web UIs in Angular 19 / TypeScript and Blazor / MudBlazor for multi-tenant SaaS, plus C# desktop clients integrated with physical hardware.',
          tags: ['Angular', 'Blazor / MudBlazor', 'C# Desktop'],
          catQuip: 'Angular + MudBlazor UI!'
        },
        {
          id: 'edge',
          step: '02',
          label: 'Cloudflare',
          shortMetric: 'SSL · Edge · VPS',
          icon: 'pi pi-shield',
          tone: 'amber',
          title: 'Edge Proxy, DNS & Docker VPS',
          detail:
            'Traffic secured via Cloudflare (DNS, SSL, edge caching) routed to Dockerized services running on Linux VPS hosts (Hetzner / Contabo).',
          tags: ['Cloudflare', 'Docker', 'Hetzner / Contabo'],
          catQuip: 'Cloudflare Edge & SSL!'
        },
        {
          id: 'api',
          step: '03',
          label: '.NET 8+ API',
          shortMetric: 'Multi-Tenant · i18n',
          icon: 'pi pi-server',
          tone: 'crimson',
          title: 'ASP.NET Core & Multi-Tenant Isolation',
          detail:
            'Modular REST APIs in .NET 8+ with tenant resolution, localization (i18n), strict validation, and resilient background workers using Hangfire / IHostedService.',
          tags: ['ASP.NET Core', 'Multi-Tenant', 'Hangfire', 'IHostedService'],
          catQuip: '.NET 8+ Multi-Tenant API!'
        },
        {
          id: 'redis',
          step: '04',
          label: 'Redis Cache',
          shortMetric: '-60% latency',
          icon: 'pi pi-bolt',
          tone: 'emerald',
          title: 'Distributed Cache & Concurrency',
          detail:
            'Measured 60% API response time reduction by combining Redis distributed caching with controlled parallel execution via Task.WhenAll.',
          tags: ['Redis', 'Task.WhenAll', '-60% API ms'],
          catQuip: '-60% ms via Redis!'
        },
        {
          id: 'data',
          step: '05',
          label: 'PG / SignalR',
          shortMetric: 'LINQ + Real-Time',
          icon: 'pi pi-database',
          tone: 'cyan',
          title: 'PostgreSQL Tuning & Real-Time Hubs',
          detail:
            'Critical query optimization in PostgreSQL / SQL Server with EF Core & LINQ, paired with bidirectional real-time updates via SignalR and WebSockets.',
          tags: ['PostgreSQL', 'SQL Server', 'LINQ', 'SignalR'],
          catQuip: 'Real-time SignalR hubs!'
        }
      ]
    },
    about: {
      paragraphs: [
        'Fullstack Developer specialized in the .NET 8+ ecosystem (C#, ASP.NET Core) with a strong backend focus, Multi-Tenant architecture, and API performance.',
        'Building software since May 2023 across proprietary products and formal production systems: PostgreSQL/SQL Server optimization, Redis distributed caching, SignalR/WebSockets real-time messaging, Hangfire/IHostedService background jobs, and Angular or Blazor/MudBlazor frontends.'
      ]
    },
    experience: {
      eyebrow: '01 // Track Record',
      title: 'Work Experience',
      subtitle:
        'Continuous coding and projects since May 2023 alongside formal production experience across multi-tenant fiscal invoicing SaaS and real-time hardware control desktop software.',
      items: experienceItems
    },
    projects: {
      eyebrow: '02 // Production & Architecture',
      pageTitle: 'Featured Projects',
      pageSubtitle:
        'Click any project card to inspect its architecture, role, and engineering highlights in place, or open the filterable catalog.',
      inspectCta: 'Architecture',
      allCatalogCta: 'Open catalog',
      filterAll: 'All',
      filterSaas: 'SaaS & Multi-Tenant',
      filterHardware: 'Desktop & Hardware',
      filterRealtime: 'Real-Time & Web',
      highlightsTitle: 'Architecture & Impact',
      roleLabel: 'Role & Context',
      stackLabel: 'Tech Stack',
      closeBtn: 'Close',
      heroQuip: 'Filterable engineering catalog!',
      filterQuips: {
        all: `Showing all ${projectCount} projects!`,
        saas: 'Filtering Multi-Tenant SaaS!',
        hardware: 'Filtering Desktop & Hardware!',
        realtime: 'Filtering Real-Time Web!'
      },
      items: projectItems
    },
    stack: {
      eyebrow: '03 // Engineering Capabilities',
      badge: `${totalTechCount} technologies`,
      title: 'Tech Stack & Architecture',
      subtitle: `Four core engineering pillars (${totalTechCount} technologies) from .NET backend architecture to Docker VPS operations and AI-assisted delivery.`,
      items: stackItems
    },
    education: {
      eyebrow: '04 // Education & Profile',
      title: 'Education & Languages',
      profileMeta: `Barquisimeto, Venezuela · ${age} y/o`,
      ageLabel: `${age} y/o`,
      cvEducationSummary: `TSU in Computer Science — Instituto Universitario Jesús Obrero (IUJO), Graduated ${graduationYear}`,
      cards: [
        {
          id: 'iujo',
          icon: 'pi pi-graduation-cap',
          title: 'TSU in Computer Science',
          badge: `Graduated ${graduationYear}`,
          lines: [
            'Instituto Universitario Jesús Obrero (IUJO)',
            'Solid foundation in software engineering, relational databases, and systems.'
          ],
          catQuip: `IUJO ${graduationYear} Grad · Strong CS core!`
        },
        {
          id: 'languages',
          icon: 'pi pi-language',
          title: 'Languages',
          badge: 'ES Native · EN B1',
          lines: [
            'Spanish: Native — technical communication & documentation.',
            'English: B1 — fluent technical reading and async collaboration.'
          ],
          catQuip: 'Native Spanish · Technical English B1!'
        }
      ]
    },
    contacts: {
      eyebrow: '05 // 1-Click Contact',
      title: "Let's build reliable software",
      subtitle: `Barquisimeto, Venezuela · ${age} y/o · Available for remote engineering roles across LATAM & Spain.`,
      copyBtn: 'Copy',
      copiedToast: 'Copied to clipboard!',
      items: [
        {
          id: 'email',
          label: 'Email',
          handle: 'zerbehnasrielias@gmail.com',
          copyValue: 'zerbehnasrielias@gmail.com',
          href: 'mailto:zerbehnasrielias@gmail.com',
          actionLabel: 'Send email',
          icon: 'pi pi-envelope',
          tone: 'amber',
          external: false,
          catQuip: 'Email me directly in 1 click!',
          actionQuip: 'Launch email client!'
        },
        {
          id: 'whatsapp',
          label: 'Phone / WhatsApp',
          handle: '+58 424 596 7276',
          copyValue: '+58 424 596 7276',
          href: 'https://wa.me/584245967276',
          actionLabel: 'WhatsApp',
          icon: 'pi pi-whatsapp',
          tone: 'emerald',
          external: true,
          catQuip: 'Direct WhatsApp chat!',
          actionQuip: 'Open WhatsApp chat!'
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          handle: 'linkedin.com/in/nasri-elias-zerbeh',
          copyValue: 'https://www.linkedin.com/in/nasri-elias-zerbeh/',
          href: 'https://www.linkedin.com/in/nasri-elias-zerbeh/',
          actionLabel: 'View profile',
          icon: 'pi pi-linkedin',
          tone: 'cyan',
          external: true,
          catQuip: "Let's connect on LinkedIn!",
          actionQuip: 'Open LinkedIn profile!'
        },
        {
          id: 'github',
          label: 'GitHub',
          handle: 'github.com/NasriZerbeh',
          copyValue: 'https://github.com/NasriZerbeh',
          href: 'https://github.com/NasriZerbeh',
          actionLabel: 'View repos',
          icon: 'pi pi-github',
          tone: 'crimson',
          external: true,
          catQuip: 'C# & Angular repos on GitHub!',
          actionQuip: 'Browse GitHub repos!'
        },
        {
          id: 'tecnogames',
          label: 'TecnoGames (Live)',
          handle: 'tecnocats.com/games',
          copyValue: 'https://www.tecnocats.com/games/',
          href: 'https://www.tecnocats.com/games/',
          actionLabel: 'Visit',
          icon: 'pi pi-globe',
          tone: 'amber',
          external: true,
          catQuip: 'Play online at TecnoGames!',
          actionQuip: 'Launch live TecnoGames!'
        }
      ]
    },
    footer: {
      note: `© ${currentYear} Nasri Zerbeh · Fullstack .NET 8+ Developer`,
      location: `Barquisimeto, Venezuela · ${age} y/o · Remote`
    },
    cvModal: {
      title: 'Resume — Nasri Elias Zerbeh Mardo',
      subtitle: '100% aligned with the official PDF · Direct download or print',
      downloadPdfBtn: 'Download PDF',
      printBtn: 'Print',
      closeBtn: 'Close',
      downloadNote:
        'Download the official PDF in 1 click via "Download PDF" or print this live preview.',
      levelBadge: `${seniority}-Level · Remote LATAM / Spain / US`,
      roleSubtitle: 'Fullstack Developer | .NET 8+, C# & Angular / Blazor Specialist',
      locationWithAge: `Barquisimeto, Lara, Venezuela · ${age} y/o`,
      portfolioLabel: 'Portfolio:',
      liveDemoLabel: 'Live Demo:',
      summaryTitle: 'Professional Summary',
      summaryText: `Backend-focused ${seniority}-level Fullstack Developer specializing in the .NET 8+ (C#, ASP.NET Core) ecosystem, continuously building production software since May 2023. Proven expertise designing RESTful APIs, Multi-Tenant architectures, transactional systems, and localization (i18n). Demonstrated track record cutting API response times by 60% with Redis distributed caching and controlled concurrency (Task.WhenAll), tuning PostgreSQL/SQL Server queries via Entity Framework Core and LINQ, engineering real-time hubs with SignalR / WebSockets, and running resilient background jobs with Hangfire / IHostedService. Experienced building modern frontends with Angular and Blazor / MudBlazor, deploying Dockerized workloads on Linux VPS behind Cloudflare, and accelerating delivery with AI-assisted workflows.`,
      kpis: [
        { value: '-60%', label: 'API Latency via Redis + Task.WhenAll' },
        { value: `${years}+ · ${seniority}`, label: 'Since May 2023 · Production Engineering' },
        { value: `${projectCount}`, label: 'SaaS, Real-Time & Hardware I/O' },
        { value: `${graduationYear}`, label: 'IUJO CS Degree · English B1' }
      ],
      experienceTitle: 'Work Experience',
      stackLabel: 'Stack:',
      projectsTitle: 'Key Projects',
      educationTitle: 'Education',
      educationDegree: 'Associate Degree (TSU) in Computer Science',
      educationInstitution: `Instituto Universitario Jesús Obrero (IUJO) · Graduated ${graduationYear}`,
      educationDetail:
        'Solid foundation in software engineering, data structures, relational databases, and systems architecture.',
      skillsTitle: 'Technical Skills',
      skillGroups: [
        {
          title: 'Core & Architecture',
          skills:
            'C#, .NET 8+, ASP.NET Core, RESTful APIs, Webhooks, Multi-Tenant, i18n, Task.WhenAll, Clean Architecture'
        },
        {
          title: 'Frontend',
          skills:
            'Angular, TypeScript, Blazor, MudBlazor, SignalR, WebSockets, HTML5, CSS3, Responsive UI, .NET Windows Desktop (Hardware I/O)'
        },
        {
          title: 'Data, Caching & Background',
          skills:
            'PostgreSQL, SQL Server, Entity Framework Core (EF Core), LINQ, Redis (Distributed Cache), Hangfire, IHostedService, Transactional Systems'
        },
        {
          title: 'Cloud, Infra, Security & AI',
          skills:
            'Docker, VPS Hetzner / Contabo, Cloudflare (DNS, SSL, Edge), OAuth2, JWT, Git / GitHub, AI-Assisted Engineering Workflows'
        }
      ],
      languagesTitle: 'Languages',
      languagesList: [
        {
          label: 'Spanish',
          detail: 'Native — full technical communication and documentation.'
        },
        {
          label: 'English',
          detail: 'Intermediate B1 — fluent technical reading and remote written/verbal collaboration.'
        }
      ],
      footerRole: 'Nasri Elias Zerbeh Mardo · Fullstack .NET 8+ Developer',
      footerPortfolioLabel: 'Portfolio: tecnocats.com/portafolio-nasrizerbeh'
    }
  };
}

@Injectable({ providedIn: 'root' })
export class PortfolioI18nService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'nasri_portfolio_lang';
  private readonly referenceNow = signal<Date>(new Date());

  readonly lang = signal<PortfolioLang>(this.readInitialLang());
  readonly copy = computed<PortfolioCopy>(() => buildPortfolioCopy(this.lang(), this.referenceNow()));
  readonly projects = computed<ProjectItem[]>(() => this.copy().projects.items);
  readonly stackPillars = computed<TechPillar[]>(() => this.copy().stack.items);
  readonly totalTechCount = computed<number>(() => countUniqueTechnologies(this.stackPillars()));
  readonly age = computed<number>(() =>
    calculateAge(PORTFOLIO_ANCHORS.birthDateIso, this.referenceNow())
  );
  readonly years = computed<number>(() =>
    calculateYearsSince(
      PORTFOLIO_ANCHORS.experienceStartYear,
      PORTFOLIO_ANCHORS.experienceStartMonth,
      this.referenceNow()
    )
  );
  readonly seniority = computed<SeniorityLevel>(() => getSeniorityLevel(this.years()));
  readonly currentYear = computed<number>(() => this.referenceNow().getFullYear());

  setLang(next: PortfolioLang): void {
    this.lang.set(next);
    if (isPlatformBrowser(this.platformId)) {
      try {
        window.localStorage.setItem(this.storageKey, next);
        document.documentElement.lang = next;
      } catch {
        // Storage may be unavailable in restricted contexts.
      }
    }
  }

  toggleLang(): void {
    this.setLang(this.lang() === 'es' ? 'en' : 'es');
  }

  /**
   * Allows tests to inject a deterministic reference date without mutating global clocks.
   */
  setReferenceDate(date: Date): void {
    this.referenceNow.set(date);
  }

  private readInitialLang(): PortfolioLang {
    if (!isPlatformBrowser(this.platformId)) {
      return 'es';
    }
    try {
      const saved = window.localStorage.getItem(this.storageKey);
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access failures.
    }
    return 'es';
  }
}
