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

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  current?: boolean;
  earlier?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  details?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issued: string;
  credentialId: string;
}

export const PROFILE = {
  name: 'Muhammad Zaharan',
  handle: 'muhzahjr07',
  initials: 'MZ',
  location: 'Colombo, Sri Lanka',
  degreeLine: 'BSc (Hons) Computer Science & Artificial Intelligence',
  headline: 'Engineering practical systems from metal to browser.',
  roleLine: 'ITOps & Systems Engineer · Full-Stack & Android Developer · Automation & Brand Designer',
  bio: 'Versatile ITOps Engineer and software builder with 4+ years of production infrastructure, cloud, security, and full-stack delivery experience. Currently pursuing BSc (Hons) Computer Science & AI while driving technology and operations across Spillburg Holdings and Risk Technologies.',
  email: 'frm.zaharan.jr@gmail.com',
  phone: '+94 77 887 2129',
  phoneHref: 'tel:+94778872129',
  portrait: '/portrait.jpg',
  cvUrl: '/Muhammad-Zaharan-CV.pdf',
  socials: {
    github: 'https://github.com/muhzahjr07',
    youtube: 'https://www.youtube.com/@risktechnologies',
    linkedin: 'https://www.linkedin.com/in/muhzahjr/',
    whatsapp: 'https://wa.me/94778872129',
    googlePlay: 'https://play.google.com/store/apps/developer?id=Risk+Technologies',
  },
  languages: ['English', 'Sinhala', 'Tamil'],
  stats: [
    { value: '4+ Yrs', label: 'ITOps & Engineering' },
    { value: '25', label: 'Public Repositories' },
    { value: '23', label: 'Showcased Projects' },
    { value: '13+', label: 'Enterprise Clients Managed' },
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
    liveUrl: 'https://slfbc-portal.onrender.com',
    liveLabel: 'Live Portal',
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
      'Live commercial deployment serving international shipping inquiries on Render',
    ],
    repoUrl: 'https://github.com/muhzahjr07/sp_logistics1',
    liveUrl: 'https://spillburg-logistics1.onrender.com',
    liveLabel: 'Live Site',
  },
  {
    id: 'sslanka',
    name: 'Smart Solutions Lanka',
    tagline: 'AI-Assisted IT Solutions & Hardware Storefront',
    category: 'Enterprise & Trade',
    status: 'Live Demo',
    featured: true,
    screenshot: '/screenshots/sslanka.jpg',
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
    name: 'Spillburg Executive Hub',
    tagline: 'Corporate Digital Directory, QR Codes & vCards',
    category: 'Enterprise & Trade',
    status: 'Production',
    screenshot: '/screenshots/spillburg-brand-suite.jpg',
    stack: ['JavaScript', 'GitHub Pages', 'QR / vCard', 'Executive UI'],
    summary:
      'Official executive portal and digital gateway for the Spillburg Group uniting Holdings, Destination Consultancy, Corporate Services, and Logistics 1 with interactive QR business cards and vCards.',
    highlights: [
      'Unified executive link directory spanning all 4 Spillburg Group verticals',
      'Instant digital business cards with scannable QR codes and downloadable vCards',
      'Central command hub linking board profiles, corporate websites, and kinetic reels',
    ],
    repoUrl: 'https://github.com/muhzahjr07/spillburg_links',
    liveUrl: 'https://muhzahjr07.github.io/spillburg_links/',
    liveLabel: 'Executive Hub',
  },
  {
    id: 'spillburg-profiles',
    name: 'Spillburg 2026 Corporate Profiles',
    tagline: 'Interactive Pitch Decks & 300 DPI Print Publications',
    category: 'Enterprise & Trade',
    status: 'Production',
    screenshot: '/screenshots/spillburg-profiles.jpg',
    stack: ['HTML / CSS', 'HTML2PDF', 'Figma', '300 DPI Print'],
    summary:
      'Official 2026 corporate profile suites, interactive presentation decks, 300 DPI print-ready publications, and Figma vector brand systems for the Spillburg Group.',
    highlights: [
      'Code-driven print layout system exporting press-ready 300 DPI corporate PDFs',
      'Cohesive multi-company visual identity across Holdings, Consultancy, and Corporate Services',
      'Interactive web viewer alongside downloadable master print editions',
    ],
    repoUrl: 'https://github.com/muhzahjr07/spillburg_profiles',
    liveUrl: 'https://muhzahjr07.github.io/spillburg_profiles/',
    liveLabel: 'View Suites',
  },
  {
    id: 'cozy-comfort-soc',
    name: 'Cozy Comfort Supply Chain v2',
    tagline: 'Service-Oriented Computing (SOC) Inventory Platform',
    category: 'Full-Stack',
    status: 'Live Demo',
    screenshot: '/screenshots/cozy-comfort-soc.jpg',
    stack: ['ASP.NET Core', 'PHP', 'React', 'SOC Web API'],
    summary:
      'Service-Oriented Computing (SOC) supply-chain solution integrating a React storefront with an ASP.NET Core Web API backend to orchestrate distributed blanket inventory across tiers.',
    highlights: [
      'Service-oriented integration bridging Seller, Distributor, and Manufacturer inventories',
      'Real-time cross-tier stock availability checks and automated order routing',
      'Clean separation of service contracts and responsive storefront UX',
    ],
    repoUrl: 'https://github.com/muhzahjr07/cozy_comfort_v2',
    liveUrl: 'https://muhzahjr07.github.io/cozy_comfort_v2/',
    liveLabel: 'Live Preview',
  },
  {
    id: 'cozy-comfort-v1',
    name: 'Cozy Comfort Supply Chain v1',
    tagline: 'Multi-Tier ASP.NET Core & React + Vite Application',
    category: 'Full-Stack',
    status: 'Open Source',
    screenshot: '/screenshots/cozy-comfort-v1.jpg',
    stack: ['ASP.NET Core', 'C#', 'React', 'Vite', 'JavaScript'],
    summary:
      'Full-stack supply-chain management application modeling a four-tier manufacturing workflow (Seller → Distributor → Manufacturer → Production) with dedicated role dashboards.',
    highlights: [
      'Role-specific manufacturer, distributor, and seller portals with order history tracking',
      'RESTful C# ASP.NET Core backend paired with a fast React + Vite frontend',
      'End-to-end cart stock verification across upstream production capacity',
    ],
    repoUrl: 'https://github.com/muhzahjr07/cozy_comfort_v1',
  },
  {
    id: 'gadget-hub',
    name: 'Gadget Hub',
    tagline: 'Full-Stack Electronics E-Commerce & Fulfillment Engine',
    category: 'Full-Stack',
    status: 'Live Demo',
    screenshot: '/screenshots/gadget-hub.jpg',
    stack: ['C# .NET Web API', 'React', 'TypeScript', 'E-Commerce'],
    summary:
      'Full-stack electronics e-commerce storefront and service fulfillment engine pairing a React/TypeScript frontend with a secure ASP.NET Core Web API backend.',
    highlights: [
      'Distributor-agnostic gadget procurement powered by real-time API orchestration',
      'Strongly typed React + TypeScript storefront with modern dark catalog UI',
      'Secure backend checkout, authentication, and automated test coverage',
    ],
    repoUrl: 'https://github.com/muhzahjr07/gadget_hub',
    liveUrl: 'https://muhzahjr07.github.io/gadget_hub/',
    liveLabel: 'Live Preview',
  },
  {
    id: 'fitzone-fitness',
    name: 'FitZone Fitness Center',
    tagline: 'PHP Gym Management & Role-Based Class Scheduling',
    category: 'Full-Stack',
    status: 'Open Source',
    screenshot: '/screenshots/fitzone-fitness.jpg',
    stack: ['PHP', 'MySQL', 'RBAC', 'Web Application'],
    summary:
      'Web-based gym and fitness club management platform featuring class scheduling, member bookings, trainer profiles, fitness blog CMS, and role-based access control (RBAC).',
    highlights: [
      'Multi-role RBAC separating members, trainers, and club administrators',
      'Interactive class booking calendar, membership plan management, and trainer directory',
      'Packaged with standalone release archives and complete database schema',
    ],
    repoUrl: 'https://github.com/muhzahjr07/fitzone_fitness',
    liveUrl: 'https://github.com/muhzahjr07/fitzone_fitness/releases',
    liveLabel: 'Releases',
  },
  {
    id: 'luxe-vista-resort',
    name: 'Luxe Vista Resort',
    tagline: 'Native Android Hotel & Resort Booking Application',
    category: 'Systems & Native',
    status: 'Open Source',
    screenshot: '/screenshots/luxe-vista-resort.jpg',
    stack: ['Java', 'Android', 'Material Design', 'SQLite'],
    summary:
      'Native Android hotel and resort management application built in Java with Material Design, enabling guests to browse suites, reserve resort services, and manage bookings.',
    highlights: [
      'Room catalog, spa/dining service reservations, and personalized booking history',
      'Secure guest authentication with clean Material Design navigation flows',
      'Distributed as ready-to-install Android APK releases on GitHub',
    ],
    repoUrl: 'https://github.com/muhzahjr07/luxe_vista_resort',
    liveUrl: 'https://github.com/muhzahjr07/luxe_vista_resort/releases',
    liveLabel: 'APK Releases',
  },
  {
    id: 'paws-shop',
    name: 'Paws Shop POS',
    tagline: 'Java Swing Desktop Pet Store & Inventory System',
    category: 'Systems & Native',
    status: 'Open Source',
    screenshot: '/screenshots/paws-shop.jpg',
    stack: ['Java', 'Java Swing', 'Desktop POS', 'Inventory'],
    summary:
      'Desktop point-of-sale and store management application built with Java Swing, providing role-based cashier/manager authentication, inventory tracking, and checkout workflows.',
    highlights: [
      'Dedicated manager and cashier login roles with full inventory CRUD management',
      'Fast desktop checkout flow and category-filtered pet supply search',
      'Zero-server standalone desktop architecture packaged with release builds',
    ],
    repoUrl: 'https://github.com/muhzahjr07/paws_shop',
    liveUrl: 'https://github.com/muhzahjr07/paws_shop/releases',
    liveLabel: 'Releases',
  },
  {
    id: 'upcountry-warriors',
    name: 'Upcountry Warriors CLI',
    tagline: 'C++ Baseball Club Roster & Stats Management Engine',
    category: 'Systems & Native',
    status: 'Open Source',
    screenshot: '/screenshots/upcountry-warriors.jpg',
    stack: ['C++', 'CLI', 'Flat-File Database', 'Role Auth'],
    summary:
      'Command-line C++ club management application for baseball player rosters, team assignments, and performance statistics backed by dual role-based authentication and flat-file storage.',
    highlights: [
      'Dual Admin and Regular user access levels enforcing read/write permissions',
      'Structured flat-file persistence for multi-team rosters and player metrics',
      'Pure standard C++ console application with compiled release binaries',
    ],
    repoUrl: 'https://github.com/muhzahjr07/upcountry_warriors',
    liveUrl: 'https://github.com/muhzahjr07/upcountry_warriors/releases',
    liveLabel: 'Releases',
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
    title: 'Backend, Cloud & Infrastructure',
    subtitle: 'APIs, observability, security, SysAdmin & NetOps',
    items: [
      'Windows Server & AD',
      'Linux SysAdmin',
      'Palo Alto & GlobalProtect VPN',
      'Cisco Switching & Wi-Fi',
      'AWS & Microsoft Azure',
      'Prometheus & Grafana',
      'VMware & Hyper-V',
      'Synology NAS & Dell iDRAC',
      'Office 365 & Google Workspace',
      'ASP.NET Core & Node.js',
      'Firebase / FCM',
      'SQLite & MySQL',
      'ISO 27001 Practices',
    ],
  },
  {
    title: 'AI, Media & Design Systems',
    subtitle: 'Generative workflows, video & print',
    items: ['Gemini API', 'FFmpeg', 'HyperFrames', 'Whisper & Edge TTS', 'Direct-OOXML', 'Figma', '300 DPI Print & Identity'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Business Development & Operations Executive',
    company: 'Spillburg Holdings (Private) Limited',
    period: 'Sep 2026 – Present',
    location: 'Colombo, Sri Lanka · On-site',
    type: 'Full-time',
    current: true,
    highlights: [
      'Driving group operations, digital systems, and executive client engagement across Spillburg Holdings, Destination Consultancy, Corporate Services, and Logistics 1.',
      'Engineered and deployed zero-dependency corporate hubs, freight RFQ platforms, SLFBC bilateral trade portals, and automated statutory/media workflows.',
    ],
  },
  {
    role: 'Founder & Lead Builder',
    company: 'Risk Technologies (Pvt) Ltd.',
    period: 'Nov 2024 – Present',
    location: 'Colombo, Sri Lanka · Hybrid',
    type: 'Self-employed',
    current: true,
    highlights: [
      'Published native Android utilities on Google Play Store (Risk Technologies) alongside cross-platform Rust/Flutter and Python desktop tools.',
      'Delivering international client projects across web & mobile engineering, IT auditing, workflow automation, graphic design, and infrastructure troubleshooting.',
    ],
  },
  {
    role: 'IT Administrator | System Engineer',
    company: 'Smart Solutions Lanka (Pvt) Ltd.',
    period: 'Apr 2024 – Aug 2026',
    location: 'Maradana / Colombo, Sri Lanka · Hybrid',
    type: 'Full-time',
    highlights: [
      'Managed end-to-end IT Operations, Cloud Operations, and Security Operations across 13+ enterprise clients.',
      'Clients supported include Spillburg Holdings, The College of Surgeons of Sri Lanka, The Manhattan Fish Market, Nara Thai Cuisine, MINIGOOD, Global Dining, Mahinda Vidyalaya, Rigor Consulting, and Transtrade International.',
    ],
  },
  {
    role: 'IT Administrator | Network & System Engineer',
    company: 'Invencis Corporation Ltd.',
    period: 'Apr 2025 – Jun 2025',
    location: 'Colombo, Sri Lanka · Hybrid',
    type: 'Full-time',
    highlights: [
      'Led AI workflow integration into internal company systems and programmed the internal company knowledge panel.',
      'Managed cloud & network infrastructure, IT asset procurement, official brand artworks, and company web development.',
    ],
  },
  {
    role: 'Virtual Operations Assistant',
    company: 'Green Freight Assessments · Ministry of Natural Resources of Canada (NRCan)',
    period: 'Nov 2024 – Feb 2025',
    location: 'Canada · Remote',
    type: 'Contract',
    highlights: [
      'Assessed eligible fleet retrofits, calculated Canadian government grant eligibility, and compiled compliance assessment packages for government review.',
      'Built structured Excel operational dashboards, memos, and daily executive status reports.',
    ],
  },
  {
    role: 'Associate System & Network Engineer',
    company: 'PragICTS (Pvt) Ltd. → The Concept Store (Asian Group of Companies)',
    period: 'Mar 2024 – Jun 2024',
    location: 'Rajagiriya / Kotahena, Colombo',
    type: 'Full-time',
    highlights: [
      'Managed enterprise IT infrastructure supporting 300+ users across 7+ islandwide branches (plus Authencities Sri Lanka & EPIRIC Supply Chain Solutions).',
      'Administered Palo Alto firewalls, GlobalProtect VPN, BitDefender, AWS, Azure, Office 365, Google Workspace, Dynamics NAV ERP, Egnyte, Synology NAS, Dell iDRAC, and Cisco switches/APs.',
      'Built the Sentinel network monitoring platform using customized Prometheus and Grafana dashboards.',
    ],
  },
  {
    role: 'Survey Researcher | Data Analyst',
    company: 'Crown Consult · Ministry of Transport & Communications',
    period: 'Dec 2018 – Apr 2019',
    location: 'Doha, Qatar · On-site',
    type: 'Full-time',
    earlier: true,
    highlights: [
      'Conducted public transport & highway traffic field analytics reporting to Qatar’s Ministry of Transport and Communications.',
      'Collaborated in a multinational team communicating across English, Hindi, and Arabic.',
    ],
  },
  {
    role: 'IT Administrator, Accounts Asst. & Graphics Designer',
    company: 'Mr. Print (Pvt) Ltd. & KatWalk (Pvt) Ltd.',
    period: 'Jan 2015 – Dec 2018',
    location: 'Kandy, Sri Lanka · On-site',
    type: 'Full-time',
    earlier: true,
    highlights: [
      'Managed office networks, server security, IT hardware procurement, POS systems, and daily financial reconciliations.',
      'Produced commercial graphic design, print production layouts, video editing, and web/social media assets.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'BSc (Hons) Computer Science & Artificial Intelligence',
    institution: 'Cardiff Metropolitan University',
    period: 'Nov 2026 – May 2028',
    details: 'Undergraduate honours degree specializing in Computer Science & AI.',
  },
  {
    degree: 'Higher National Diploma in Computing & Software Engineering',
    institution: 'Cardiff Metropolitan University',
    period: 'Feb 2024 – Mar 2026',
    grade: 'Merit',
    details: 'Data Structures & Algorithms, OOP, Mobile & Web Development, Service-Oriented Computing, Computer Networks, Databases & Business Analytics.',
  },
  {
    degree: 'Advanced Certificate in Engineering Technology',
    institution: 'ICBT Campus · Colombo',
    period: 'May 2023 – Mar 2024',
    grade: 'Distinction',
    details: 'Engineering Mathematics, Physics, ICT for Engineers, Innovation & Technical Drawing.',
  },
  {
    degree: 'Diploma in Information Technology & English',
    institution: 'Pearson College London',
    period: 'Jan 2017 – Oct 2018',
    grade: 'Distinction',
    details: 'Programming, Web Design, Graphic Design, Hardware & Networking, and MS Office.',
  },
  {
    degree: 'G.C.E. Advanced Level (Physical Science) & Ordinary Level',
    institution: "St. Sylvester's College & Wesswood College · Kandy",
    period: '2014 – 2018',
    details: 'Combined Mathematics, Physics, and ICT (A/L) · 4A, 3C, 2S (O/L).',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Webflow 101 Certification',
    issuer: 'Webflow',
    issued: 'Feb 2025',
    credentialId: '565010',
  },
  {
    name: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google (Coursera)',
    issued: 'Sep 2024',
    credentialId: 'CETZG9MWRQ0S',
  },
  {
    name: 'Google AI Essentials',
    issuer: 'Google (Coursera)',
    issued: 'Jul 2024',
    credentialId: 'F8NUNPSGN38B',
  },
  {
    name: 'Technical Support Fundamentals',
    issuer: 'Google (Coursera)',
    issued: 'Jul 2024',
    credentialId: 'TRJ4KFGD9CME',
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
