export type ProjectCategory =
  | 'Enterprise & Trade'
  | 'Systems & Native'
  | 'Data & Automation'
  | 'Full-Stack';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  status: 'Production' | 'Live Demo' | 'Open Source';
  featured?: boolean;
  screenshot?: string;
  stack: string[];
  summary: string;
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface Capability {
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  icon: 'cpu' | 'globe' | 'layers';
}

export interface StackGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface OrganizationHighlight {
  name: string;
  role: string;
  focus: string;
  deliverables: string[];
  link?: { label: string; url: string };
}

export const PROFILE = {
  name: 'Muhammad Zaharan',
  handle: 'muhzahjr07',
  initials: 'MZ',
  location: 'Colombo, Sri Lanka',
  headline: 'Engineering practical systems from metal to browser.',
  roleLine: 'ITOps & Systems Engineer · Full-Stack & Android Developer · Automation & Brand Designer',
  bio: 'Systems-minded engineer and builder designing and shipping production software across Risk Technologies and Spillburg Holdings. I work end-to-end—bridging IT infrastructure, native desktop & Android utilities, zero-bloat enterprise web platforms, and automated data & media pipelines.',
  email: 'frm.zaharan.jr@gmail.com',
  portrait: '/portrait.jpg',
  socials: {
    github: 'https://github.com/muhzahjr07',
    youtube: 'https://www.youtube.com/@risktechnologies',
    linkedin: 'https://www.linkedin.com/in/muhzahjr/',
  },
  stats: [
    { value: '24+', label: 'Public Repositories' },
    { value: '10+', label: 'Live Deployments' },
    { value: '9+', label: 'Languages & Runtimes' },
    { value: '360°', label: 'Infra → Native → Web' },
  ],
};

export const CAPABILITIES: Capability[] = [
  {
    eyebrow: '01 / SYSTEMS & NATIVE',
    title: 'Systems, Security & Native Utilities',
    description:
      'Low-overhead desktop and Android software engineered close to the OS—spanning Rust/Flutter content filters, Kotlin Jetpack Compose apps, Windows telemetry HUDs, and Linux/Windows NetOps.',
    tags: ['Rust', 'Kotlin / Compose', 'Python / PySide6', 'SysAdmin & NetOps'],
    icon: 'cpu',
  },
  {
    eyebrow: '02 / ENTERPRISE WEB',
    title: 'Enterprise & Bilateral Trade Platforms',
    description:
      'Production-hardened business systems with zero unnecessary bloat: corporate operations hubs, bilateral chamber portals, multimodal freight & RFQ platforms, and AI-assisted storefronts.',
    tags: ['TypeScript & React', 'PHP 8 MVC', 'ASP.NET Core', 'SQLite / MySQL'],
    icon: 'globe',
  },
  {
    eyebrow: '03 / PIPELINES & DESIGN',
    title: 'Geospatial, LegalTech & Media Automation',
    description:
      'Specialized data and creative pipelines—from Copernicus Sentinel-2 mineral exploration viewers and direct-OOXML statutory document engines to OCR civic audits and FFmpeg/HyperFrames video tooling.',
    tags: ['Copernicus / Python', 'Direct-OOXML', 'FFmpeg & Whisper', 'Figma & Print'],
    icon: 'layers',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'spillburg-portal',
    name: 'Spillburg Portal',
    tagline: 'Unified Zero-Dependency Enterprise Hub',
    category: 'Enterprise & Trade',
    status: 'Production',
    featured: true,
    screenshot: '/screenshots/spillburg-portal.jpg',
    stack: ['JavaScript', 'Python', 'SQLite3', 'PWA', 'RBAC'],
    summary:
      'Unified corporate hub for Spillburg Holdings integrating Operations Tracker, Customer File Register, Digitized Financial Archives, and Payroll into a resilient single-page PWA.',
    highlights: [
      'Zero external frontend runtime dependencies for instant cold loads and high reliability',
      'Automated cloud backup sync and SQLite/JSON persistence deployed live on Render',
      'Role-based access controls across operations, customer registers, and financial records',
    ],
    repoUrl: 'https://github.com/muhzahjr07/spillburg_portal',
    liveUrl: 'https://spillburg-portal.onrender.com',
    liveLabel: 'Live Portal',
  },
  {
    id: 'slfbc',
    name: 'SLFBC Bilateral Trade Portal',
    tagline: 'Sri Lanka–France Business Council Official Platform',
    category: 'Enterprise & Trade',
    status: 'Production',
    featured: true,
    screenshot: '/screenshots/slfbc.jpg',
    stack: ['PHP 8', 'MVC', 'Tailwind CSS', 'cPanel'],
    summary:
      'Official bilateral trade and foreign investment portal for the Sri Lanka–France Business Council, accredited under The Ceylon Chamber of Commerce and supported by the Embassy of France in Colombo.',
    highlights: [
      'Custom lightweight PHP 8 MVC architecture tuned for diplomatic and corporate stakeholders',
      'Clean responsive editorial presentation for bilateral events, trade delegations, and membership',
      'Production deployment with streamlined cPanel operations and fast static asset delivery',
    ],
    repoUrl: 'https://github.com/muhzahjr07/slfbc',
    liveUrl: 'https://slfbc.lk',
    liveLabel: 'Visit slfbc.lk',
  },
  {
    id: 'sp-logistics1',
    name: 'Spillburg Logistics 1',
    tagline: 'Multimodal Freight & RFQ Operations Platform',
    category: 'Enterprise & Trade',
    status: 'Production',
    featured: true,
    screenshot: '/screenshots/sp-logistics1.jpg',
    stack: ['PHP 8.2+', 'SQLite / MySQL PDO', 'RFQ Engine', 'Admin Console'],
    summary:
      'Enterprise multimodal freight forwarding platform, automated RFQ quotation engine, and administrative operations console built for Colombo maritime and air cargo logistics.',
    highlights: [
      'Structured RFQ docket workflow for sea/air freight, customs clearance, and project cargo',
      'Dual SQLite/MySQL PDO abstraction layer with administrative operations console',
      'Live commercial deployment serving international shipping inquiries',
    ],
    repoUrl: 'https://github.com/muhzahjr07/sp_logistics1',
    liveUrl: 'https://spillburglogistics1.com',
    liveLabel: 'Visit Site',
  },
  {
    id: 'sslanka',
    name: 'Smart Solutions Lanka',
    tagline: 'AI-Assisted IT Solutions & Hardware Storefront',
    category: 'Enterprise & Trade',
    status: 'Live Demo',
    featured: true,
    stack: ['TypeScript', 'React', 'Gemini API', 'WhatsApp Integration'],
    summary:
      'Modern IT solutions portal and hardware catalog for Smart Solutions Lanka Pvt Ltd, combining localized inventory browsing, Gemini AI product assistance, and direct WhatsApp ordering.',
    highlights: [
      'Conversational Gemini API hardware advisor tailored to Sri Lankan inventory & specs',
      'Frictionless WhatsApp order handoff built for high-conversion local commerce',
      'Type-safe React + TypeScript storefront optimized for mobile and desktop buyers',
    ],
    repoUrl: 'https://github.com/muhzahjr07/sslanka',
    liveUrl: 'https://muhzahjr07.github.io/sslanka/',
    liveLabel: 'Live Storefront',
  },
  {
    id: 'riskguard',
    name: 'RiskGuard (adultcontrol)',
    tagline: 'Cross-Platform Content Filter & Digital Wellbeing Engine',
    category: 'Systems & Native',
    status: 'Open Source',
    featured: true,
    screenshot: '/screenshots/riskguard.jpg',
    stack: ['Rust', 'Flutter', 'DNS Filter', 'Browser Extension', 'Android'],
    summary:
      'Flagship Risk Technologies desktop and mobile content-control suite featuring DNS/app/keyword filtering, time-based usage schedules, uninstall protection, and anti-bypass Admin Mode.',
    highlights: [
      'Rust core enforcement paired with Flutter UI and browser extension hooks',
      'Anti-cheat 24-hour wait and long-text typing Admin Mode to prevent impulsive bypasses',
      'Granular blocklists, whitelists, and scheduled access windows across devices',
    ],
    repoUrl: 'https://github.com/muhzahjr07/adultcontrol',
    liveUrl: 'https://muhzahjr07.github.io/adultcontrol/',
    liveLabel: 'Project Site',
  },
  {
    id: 'networkoverlap',
    name: 'NetworkOverlap',
    tagline: 'Always-On-Top Windows Network Telemetry HUD',
    category: 'Systems & Native',
    status: 'Open Source',
    featured: true,
    screenshot: '/screenshots/networkoverlap.jpg',
    stack: ['Python', 'PySide6', 'Windows HUD', 'ICMP / Wi-Fi Telemetry'],
    summary:
      'Lightweight always-on-top Windows desktop overlay displaying real-time upload/download throughput, dual sparklines, ICMP latency, Wi-Fi signal strength, and active adapter telemetry.',
    highlights: [
      'Low-footprint PySide6 translucent HUD with system tray controls and click-through ergonomics',
      'Live dual throughput sparklines combined with continuous ICMP ping diagnostics',
      'Instant adapter visibility engineered for network troubleshooting and ITOps monitoring',
    ],
    repoUrl: 'https://github.com/muhzahjr07/networkoverlap',
    liveUrl: 'https://muhzahjr07.github.io/networkoverlap/',
    liveLabel: 'Project Site',
  },
  {
    id: 'calling-bell',
    name: 'Calling Bell',
    tagline: 'Native Multi-Device Local UDP & Cloud Ringing App',
    category: 'Systems & Native',
    status: 'Open Source',
    featured: true,
    screenshot: '/screenshots/calling-bell.jpg',
    stack: ['Kotlin', 'Jetpack Compose', 'UDP Broadcast', 'Firebase FCM'],
    summary:
      'Native Android app built with Kotlin and Jetpack Compose for instant household and office ringing over local Wi-Fi UDP with Firebase Cloud Messaging fallback and delivery confirmations.',
    highlights: [
      'Dual-transport reliability: zero-latency local LAN UDP discovery plus cloud FCM push',
      'Targeted device ringing, custom ring messages, and real-time delivery acknowledgments',
      'Modern glassmorphic Jetpack Compose interface with foreground service reliability',
    ],
    repoUrl: 'https://github.com/muhzahjr07/calling_bell',
    liveUrl: 'https://github.com/muhzahjr07/calling_bell/releases',
    liveLabel: 'APK Releases',
  },
  {
    id: 'volume-buttons-mapper',
    name: 'Volume Buttons Mapper',
    tagline: 'Android Accessibility Hardware Key Remapper',
    category: 'Systems & Native',
    status: 'Open Source',
    screenshot: '/screenshots/volume-buttons-mapper.jpg',
    stack: ['Kotlin', 'Android Accessibility', 'Foreground Services'],
    summary:
      'Precision Android utility that remaps physical volume buttons across single, double, long press, and screen-off gestures to system toggles, media controls, and custom shortcuts.',
    highlights: [
      'Deep Android Accessibility Service interception with screen-off gesture handling',
      'Configurable multi-press state machine without requiring root access',
      'Battery-conscious native Kotlin implementation packaged as standalone APK releases',
    ],
    repoUrl: 'https://github.com/muhzahjr07/VolumeButtonsMapper',
    liveUrl: 'https://github.com/muhzahjr07/VolumeButtonsMapper/releases',
    liveLabel: 'APK Releases',
  },
  {
    id: 'sentinel-2',
    name: 'Sentinel-2 Exploration Toolkit',
    tagline: 'Multi-Sensor Satellite Mineral & Gemstone Modeling',
    category: 'Data & Automation',
    status: 'Live Demo',
    featured: true,
    screenshot: '/screenshots/sentinel-2.jpg',
    stack: ['Python', 'Copernicus', 'Remote Sensing', 'Geospatial Web'],
    summary:
      'Geospatial mineral exploration toolkit for Sri Lanka combining Copernicus Sentinel-2 spectral indices, placer gravel modeling, and interactive high-resolution survey viewers.',
    highlights: [
      'Multi-band spectral mineral index computation tailored to alluvial gemstone terrains',
      'Interactive high-resolution browser survey viewer for field and desktop inspection',
      'Reproducible Python remote-sensing processing workflow',
    ],
    repoUrl: 'https://github.com/muhzahjr07/sentinel-2',
    liveUrl: 'https://muhzahjr07.github.io/sentinel-2/',
    liveLabel: 'Survey Viewer',
  },
  {
    id: 'indemnity-form',
    name: 'Corporate Indemnity Engine',
    tagline: 'Direct-OOXML Statutory Document Automation',
    category: 'Data & Automation',
    status: 'Live Demo',
    screenshot: '/screenshots/indemnity-form.jpg',
    stack: ['Python', 'Direct-OOXML', 'LegalTech', 'DOCX'],
    summary:
      'High-precision corporate legal automation engine that constructs statutory indemnity documents via direct OpenXML manipulation with zero formatting drift.',
    highlights: [
      'Direct OOXML tree assembly preserving exact statutory typography, tables, and margins',
      'Eliminates manual corporate secretarial formatting errors on high-stakes filings',
      'Web documentation and automated generation pipeline',
    ],
    repoUrl: 'https://github.com/muhzahjr07/indemnity_form',
    liveUrl: 'https://muhzahjr07.github.io/indemnity_form/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'digitized-ocr-audit',
    name: 'Digitized Civic OCR Audit',
    tagline: 'Bilingual Waste Management & Circular Economy Dashboard',
    category: 'Data & Automation',
    status: 'Live Demo',
    screenshot: '/screenshots/digitized-ocr-audit.jpg',
    stack: ['OCR Pipeline', 'Data Analytics', 'Bilingual Reporting', 'Web'],
    summary:
      'Digitized OCR extraction pipeline, bilingual analytical reports, and interactive dashboard tracking Attanagalla Pradeshiya Sabha waste, recycling, and compost production (2022–2026).',
    highlights: [
      'Converted multi-year physical municipal ledgers into structured, auditable datasets',
      'Bilingual executive reporting for public-sector circular-economy decision making',
      'Interactive trend visualization deployed statically for public accessibility',
    ],
    repoUrl: 'https://github.com/muhzahjr07/digitized_ocr_audit',
    liveUrl: 'https://muhzahjr07.github.io/digitized_ocr_audit/',
    liveLabel: 'Open Dashboard',
  },
  {
    id: 'typography-ad',
    name: 'Kinetic Typography Engine',
    tagline: 'Parametric Multi-Language 9:16 Video Generator',
    category: 'Data & Automation',
    status: 'Production',
    screenshot: '/screenshots/typography-ad.jpg',
    stack: ['Python', 'Pillow', 'FFmpeg', 'ElevenLabs / TTS'],
    summary:
      'Parametric kinetic-typography motion graphics engine generating broadcast-sharp multi-language vertical reels (9:16) programmatically for Spillburg Holdings.',
    highlights: [
      'Deterministic frame-accurate Pillow + FFmpeg rendering pipeline for Shorts & Reels',
      'Multi-language script and voiceover synchronization for rapid brand campaigns',
      'Zero manual timeline editing required when producing regional ad variants',
    ],
    repoUrl: 'https://github.com/muhzahjr07/typography_ad',
    liveUrl: 'https://www.spillburg.com/',
    liveLabel: 'Spillburg Site',
  },
  {
    id: 'jobsphere',
    name: 'JobSphere',
    tagline: 'Interactive AI Career Assistant MVP',
    category: 'Full-Stack',
    status: 'Live Demo',
    screenshot: '/screenshots/jobsphere.jpg',
    stack: ['React', 'Vite', 'JavaScript', 'Lucide React'],
    summary:
      'Interactive AI career assistant MVP featuring job discovery workflows, application CRM tracking, AI interview coaching, skill roadmaps, and career autopilot simulators.',
    highlights: [
      'Multi-module interactive dashboard simulating end-to-end job search automation',
      'Clean responsive React + Vite architecture deployed on GitHub Pages',
      'Built-in CRM pipeline tracker and structured mock interview coaching flows',
    ],
    repoUrl: 'https://github.com/muhzahjr07/JobSphere',
    liveUrl: 'https://muhzahjr07.github.io/JobSphere/',
    liveLabel: 'Launch App',
  },
  {
    id: 'lpl-auction',
    name: 'LPL Player Auction System',
    tagline: 'Real-Time Live Bidding Mobile & Backend Platform',
    category: 'Full-Stack',
    status: 'Open Source',
    screenshot: '/screenshots/lpl-auction.jpg',
    stack: ['Flutter', 'Dart', 'Node.js', 'Socket.io'],
    summary:
      'Real-time Lanka Premier League player auction platform combining a Socket.io Node.js server with a Flutter mobile client for live franchise bidding and auctioneer orchestration.',
    highlights: [
      'Sub-second bidirectional WebSocket bidding synchronization via Socket.io',
      'Dedicated auctioneer controls, purse tracking, and team roster validation',
      'Cross-platform Flutter interface built for live event operation',
    ],
    repoUrl: 'https://github.com/muhzahjr07/lpl_auction_system',
    liveUrl: 'https://github.com/muhzahjr07/lpl_auction_system/releases',
    liveLabel: 'Releases',
  },
  {
    id: 'spillburg-brand-suite',
    name: 'Spillburg Executive Hub & 2026 Profiles',
    tagline: 'Corporate Directory, vCards & 300 DPI Print Suite',
    category: 'Full-Stack',
    status: 'Production',
    screenshot: '/screenshots/spillburg-brand-suite.jpg',
    stack: ['JavaScript', 'HTML2PDF', 'Figma', 'QR / vCard'],
    summary:
      'Executive digital hub, interactive vCard/QR identity cards, digital pitch decks, and 300 DPI print-ready corporate profiles across the Spillburg Group.',
    highlights: [
      'Unified executive link directory spanning Holdings, Consultancy, Corporate Services & Logistics',
      'Vector-crisp 300 DPI print publications and Figma brand systems built from code',
      'Instant digital business cards with embedded QR codes and downloadable vCards',
    ],
    repoUrl: 'https://github.com/muhzahjr07/spillburg_links',
    liveUrl: 'https://muhzahjr07.github.io/spillburg_links/',
    liveLabel: 'Executive Hub',
  },
  {
    id: 'cozy-comfort-soc',
    name: 'Cozy Comfort & Gadget Hub',
    tagline: 'ASP.NET Core + React Distributed Commerce Systems',
    category: 'Full-Stack',
    status: 'Live Demo',
    screenshot: '/screenshots/cozy-comfort-soc.jpg',
    stack: ['ASP.NET Core', 'C#', 'React', 'TypeScript', 'SOC'],
    summary:
      'Service-Oriented Computing supply-chain management and full-stack electronics commerce platforms coupling secure C# .NET Web APIs with modern React frontends.',
    highlights: [
      'Multi-tier supply chain modeling from Seller → Distributor → Manufacturer → Production',
      'Strongly typed React/TypeScript UIs consuming RESTful ASP.NET Core Web APIs',
      'Clean separation of service boundaries, authentication, and inventory state',
    ],
    repoUrl: 'https://github.com/muhzahjr07/cozy_comfort_v2',
    liveUrl: 'https://muhzahjr07.github.io/cozy_comfort_v2/',
    liveLabel: 'Live Preview',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Languages',
    subtitle: 'Systems, mobile, web & scripting',
    items: ['Kotlin', 'Python', 'Rust', 'TypeScript', 'JavaScript', 'PHP 8', 'C#', 'C++', 'Java', 'Dart', 'SQL'],
  },
  {
    title: 'Mobile & Frontend',
    subtitle: 'Native Android, cross-platform & web UI',
    items: ['Android SDK', 'Jetpack Compose', 'Accessibility & Services', 'Flutter', 'React', 'Vite', 'Tailwind CSS', 'PySide6 / Qt'],
  },
  {
    title: 'Backend, Data & Infrastructure',
    subtitle: 'APIs, persistence, SysAdmin & NetOps',
    items: ['ASP.NET Core', 'Node.js & Socket.io', 'Firebase / FCM', 'SQLite & MySQL', 'Linux SysAdmin', 'Windows ITOps', 'LAN / UDP / DNS Networking', 'Render & cPanel'],
  },
  {
    title: 'AI, Media & Design Systems',
    subtitle: 'Generative workflows, video & print',
    items: ['Gemini API', 'FFmpeg', 'HyperFrames', 'Whisper & Edge TTS', 'Direct-OOXML', 'Figma', '300 DPI Print & Identity'],
  },
];

export const ORGANIZATIONS: OrganizationHighlight[] = [
  {
    name: 'Risk Technologies',
    role: 'Founder & Systems Builder',
    focus: 'Independent engineering lab producing privacy-first desktop/mobile utilities, digital-wellbeing enforcement tools, and technical content.',
    deliverables: [
      'RiskGuard cross-platform Rust/Flutter content & usage control platform',
      'NetworkOverlap Windows HUD & native Android productivity utilities',
      'Technical deep-dives and engineering showcases on YouTube (@risktechnologies)',
    ],
    link: { label: 'YouTube Channel', url: 'https://www.youtube.com/@risktechnologies' },
  },
  {
    name: 'Spillburg Holdings',
    role: 'Systems, Web & Brand Engineering',
    focus: 'End-to-end digital infrastructure, enterprise software, international trade platforms, and corporate brand systems across the Spillburg Group.',
    deliverables: [
      'Unified zero-dependency Spillburg Portal (Operations, CRM, Archives & Payroll)',
      'Spillburg Logistics 1 freight/RFQ platform & SLFBC bilateral trade portal',
      'Executive Hub, 2026 300 DPI corporate profiles & parametric kinetic video reels',
    ],
    link: { label: 'Spillburg Executive Hub', url: 'https://muhzahjr07.github.io/spillburg_links/' },
  },
];
