import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Download,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  ORGANIZATIONS,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  type Project,
  type ProjectCategory,
} from './data/profile';
import { HeroTerminal } from './components/HeroTerminal';
import { ProjectModal } from './components/ProjectModal';
import {
  GitHubIcon,
  GooglePlayIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './components/SocialIcons';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Enterprise & Trade',
  'Systems & Native',
  'Data & Automation',
  'Full-Stack',
];

const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('mz-theme');
    return saved ? saved === 'dark' : true;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem('mz-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('mz-theme', 'light');
    }
  }, [darkMode]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const visibleExperience = useMemo(
    () => (showEarlierRoles ? EXPERIENCE : EXPERIENCE.filter((e) => !e.earlier)),
    [showEarlierRoles]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      window.location.href = PROFILE.phoneHref;
    }
  };

  const renderCapabilityIcon = (icon: 'cpu' | 'globe' | 'layers') => {
    const cls = 'w-5 h-5 text-sky-600 dark:text-sky-400';
    if (icon === 'cpu') return <Cpu className={cls} />;
    if (icon === 'globe') return <Globe className={cls} />;
    return <Layers className={cls} />;
  };

  return (
    <div className="min-h-screen relative overflow-x-clip bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100">
      {/* Subtle atmospheric background */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70 dark:opacity-100" />
      <div className="pointer-events-none fixed -top-40 right-[-10%] w-[620px] h-[620px] rounded-full bg-sky-500/10 dark:bg-sky-500/12 blur-3xl" />
      <div className="pointer-events-none fixed top-[35%] left-[-12%] w-[520px] h-[520px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/10 blur-3xl" />

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#070B14]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            {PROFILE.portrait ? (
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="w-9 h-9 rounded-xl object-cover object-[50%_16%] border border-sky-500/40 shadow-sm group-hover:border-sky-400 transition-colors"
              />
            ) : (
              <span className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-slate-900 border border-sky-500/40 flex items-center justify-center font-display font-extrabold text-sm tracking-tight text-white shadow-sm group-hover:border-sky-400 transition-colors">
                {PROFILE.initials}
              </span>
            )}
            <div className="leading-tight">
              <span className="block font-display font-bold text-sm text-slate-900 dark:text-white">
                {PROFILE.name}
              </span>
              <span className="block text-[11px] font-mono text-slate-500 dark:text-slate-400">
                @{PROFILE.handle}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href={PROFILE.cvUrl}
              download="Muhammad-Zaharan-CV.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 hover:border-sky-500/50 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-sky-500" />
              CV
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 dark:bg-sky-500 hover:bg-slate-800 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.cvUrl}
              download="Muhammad-Zaharan-CV.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-sky-600 dark:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Download className="w-4 h-4" />
              Download CV (PDF)
            </a>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-14">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6 pt-1">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-xs font-mono text-slate-600 dark:text-slate-300 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <MapPin className="w-3.5 h-3.5 text-sky-500" />
                <span>{PROFILE.location}</span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <span>Spillburg Holdings &amp; Risk Tech</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-slate-950 dark:text-white">
                {PROFILE.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all"
                >
                  Explore Selected Work
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download="Muhammad-Zaharan-CV.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </a>
                <a
                  href={PROFILE.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>

              {/* Social & direct strip */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/40 transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {PROFILE.phone}
                </a>
                <a
                  href={PROFILE.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/40 transition-colors"
                >
                  <YouTubeIcon className="w-3.5 h-3.5" />
                  YouTube
                </a>
                <a
                  href={PROFILE.socials.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-500/40 transition-colors"
                >
                  <GooglePlayIcon className="w-3.5 h-3.5" />
                  Google Play
                </a>
              </div>
            </div>

            {/* Right column: Larger Executive Portrait Card + Interactive Terminal */}
            <div className="lg:col-span-5 space-y-4">
              {PROFILE.portrait && (
                <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#0D1424]/90 backdrop-blur-xl shadow-xl shadow-slate-900/10 dark:shadow-black/40">
                  <div className="relative shrink-0 self-start">
                    <div className="p-[2.5px] rounded-2xl bg-gradient-to-tr from-sky-500 via-cyan-400 to-indigo-500 shadow-lg shadow-sky-500/15">
                      <img
                        src={PROFILE.portrait}
                        alt={`${PROFILE.name} portrait`}
                        className="w-40 h-52 sm:w-44 sm:h-56 rounded-[14px] object-cover object-[50%_15%] bg-slate-900 block"
                      />
                    </div>
                    <span
                      title="Available for Collaboration · Colombo, Sri Lanka"
                      className="absolute -bottom-1.5 -right-1.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0D1424]"
                    />
                  </div>
                  <div className="flex flex-col justify-between text-center sm:text-left min-w-0 flex-1 py-0.5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                        ITOps &amp; Software Engineer
                      </span>
                      <div className="font-display font-extrabold text-xl text-slate-950 dark:text-white mt-2 leading-tight">
                        {PROFILE.name}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {PROFILE.degreeLine}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-2">
                        Spillburg Holdings · Risk Technologies
                      </p>
                    </div>
                    <div className="pt-3 mt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-center sm:justify-start gap-2">
                      <a
                        href={PROFILE.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold whitespace-nowrap bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        CV PDF
                      </a>
                      <a
                        href="#career"
                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                      >
                        Career →
                      </a>
                    </div>
                  </div>
                </div>
              )}
              <HeroTerminal />
            </div>
          </div>

          {/* Proof metrics strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0D1424]/70 backdrop-blur-sm px-5 py-4"
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          id="capabilities"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold">
              Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Full-spectrum engineering, zero hand-offs.
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Combining infrastructure pragmatism with product craft across native code, enterprise web systems, and automated media workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="group rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0D1424]/80 p-6 hover:border-sky-500/40 transition-all shadow-xs"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-mono tracking-wider text-slate-400 dark:text-slate-500">
                    {cap.eyebrow}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                    {renderCapabilityIcon(cap.icon)}
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cap.description}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section
          id="projects"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold">
                Selected Work
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Production deployments &amp; open-source systems.
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                All {PROJECTS.length} public software projects across enterprise web, native Android/desktop, and automation. Select any card for architecture highlights.
              </p>
            </div>

            {/* Search box */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by tech or name..."
                aria-label="Filter projects"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1424] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500"
              />
            </div>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold shadow-sm'
                      : 'border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0D1424]/70 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {category} <span className="opacity-65 ml-1">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Project Grid */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-slate-500 dark:text-slate-400">
              No projects matched &ldquo;{searchQuery}&rdquo;. Try clearing your search filter.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0D1424]/85 overflow-hidden hover:border-sky-500/50 hover:-translate-y-0.5 transition-all cursor-pointer shadow-xs"
                >
                  <div>
                    {/* Visual Preview Header */}
                    <div className="relative aspect-16/10 w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-950">
                      {project.screenshot ? (
                        <img
                          src={project.screenshot}
                          alt={`${project.name} preview`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-900 via-[#0E172A] to-sky-950/80 p-5 flex flex-col justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                          </div>
                          <div>
                            <div className="text-[11px] font-mono text-sky-400 uppercase tracking-wider">
                              {project.category}
                            </div>
                            <div className="font-display font-bold text-lg text-white mt-1">
                              {project.name}
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">{project.tagline}</div>
                          </div>
                        </div>
                      )}
                      <span
                        className={`absolute top-3 right-3 text-[10px] font-mono px-2.5 py-0.5 rounded-full backdrop-blur-md border shadow-sm ${
                          project.status === 'Production'
                            ? 'bg-slate-950/75 text-emerald-300 border-emerald-400/30'
                            : project.status === 'Live Demo'
                            ? 'bg-slate-950/75 text-sky-300 border-sky-400/30'
                            : 'bg-slate-950/75 text-slate-200 border-slate-400/30'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="p-5 pb-0">
                      <span className="text-[11px] font-mono text-sky-700 dark:text-sky-400">
                        {project.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mt-1">
                        {project.name}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                        {project.tagline}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        Architecture details →
                      </span>
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                        >
                          <GitHubIcon className="w-4 h-4" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline"
                          >
                            {project.liveLabel ?? 'Live'}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Career, Education & Certifications */}
        <section
          id="career"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold">
                Career &amp; Education
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Experience, academic track &amp; credentials.
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Spanning enterprise ITOps across 300+ users and 13+ corporate clients, remote Canadian operations, Qatar data analytics, and Computer Science &amp; AI honours study.
              </p>
            </div>
            <a
              href={PROFILE.cvUrl}
              download="Muhammad-Zaharan-CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors shrink-0 self-start sm:self-auto"
            >
              <Download className="w-4 h-4" />
              Download Full CV (PDF)
            </a>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Work Experience Timeline */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                <Briefcase className="w-4 h-4 text-sky-500" />
                <span>Work Experience</span>
              </div>

              <div className="relative pl-6 border-l border-slate-200 dark:border-slate-800 space-y-5">
                {visibleExperience.map((item) => (
                  <div
                    key={`${item.company}-${item.period}`}
                    className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0D1424]/85 p-5 shadow-xs"
                  >
                    <span
                      className={`absolute -left-[31px] top-6 w-3 h-3 rounded-full border-2 border-slate-50 dark:border-[#070B14] ${
                        item.current ? 'bg-emerald-500 ring-4 ring-emerald-500/20' : 'bg-sky-500'
                      }`}
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mt-0.5">
                          {item.company}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1.5">
                      {item.location} · {item.type}
                    </p>
                    <ul className="mt-3.5 space-y-1.5">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="text-sky-500 font-mono mt-0.5">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowEarlierRoles((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0D1424]/70 text-slate-600 dark:text-slate-300 hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
              >
                {showEarlierRoles ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Hide earlier roles (2015–2019)
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show earlier roles (Qatar &amp; Kandy, 2015–2019)
                  </>
                )}
              </button>
            </div>

            {/* Right: Education, Certifications & Languages */}
            <div className="lg:col-span-5 space-y-6">
              {/* Education */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  <GraduationCap className="w-4 h-4 text-sky-500" />
                  <span>Education</span>
                </div>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={`${edu.degree}-${edu.period}`}
                      className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0D1424]/85 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-sm text-slate-950 dark:text-white leading-snug">
                          {edu.degree}
                        </h3>
                        {edu.grade && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shrink-0">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-sky-600 dark:text-sky-400 mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        {edu.period}
                      </p>
                      {edu.details && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  <Award className="w-4 h-4 text-sky-500" />
                  <span>Licenses &amp; Certifications</span>
                </div>
                <div className="space-y-2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.credentialId}
                      className="rounded-xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0D1424]/80 px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">
                          {cert.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {cert.issuer} · {cert.issued}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 shrink-0">
                        ID: {cert.credentialId}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0D1424]/80 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  <Languages className="w-4 h-4 text-sky-500" />
                  <span>Languages</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Stack Matrix */}
        <section
          id="stack"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold">
              Technical Stack
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Pragmatic tools chosen for the problem.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0D1424]/80 p-6"
              >
                <div className="mb-4">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {group.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {group.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-100/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Organizations & Active Ventures */}
        <section
          id="organizations"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold">
              Active Ventures
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Where I build today.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ORGANIZATIONS.map((org) => (
              <div
                key={org.name}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0D1424]/85 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                        {org.name}
                      </h3>
                      <p className="text-xs font-mono text-sky-600 dark:text-sky-400 mt-1">
                        {org.role}
                      </p>
                    </div>
                    {org.link && (
                      <a
                        href={org.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 transition-colors"
                      >
                        {org.link.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {org.focus}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {org.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span className="text-sky-500 font-mono mt-0.5">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20">
          <div className="relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-[#0E172A] to-slate-950 text-white p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Let&apos;s Connect
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Have a system, portal, or automation challenge?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  Reach out directly via WhatsApp, phone, or email for enterprise platforms, native Android or desktop utilities, IT infrastructure, or collaborative technical builds.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                  <a
                    href={PROFILE.cvUrl}
                    download="Muhammad-Zaharan-CV.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download CV
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm text-sky-300 hover:text-sky-200 truncate"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-sky-400" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-sm text-emerald-300 hover:text-emerald-200 truncate"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span className="truncate">{PROFILE.phone} (Call / WhatsApp)</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono bg-white/5 hover:bg-white/15 border border-white/10 text-slate-100 transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono bg-white/5 hover:bg-white/15 border border-white/10 text-slate-100 transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4 text-sky-400" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono bg-white/5 hover:bg-white/15 border border-white/10 text-slate-100 transition-colors"
                  >
                    <YouTubeIcon className="w-4 h-4 text-rose-400" />
                    YouTube
                  </a>
                  <a
                    href={PROFILE.socials.googlePlay}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono bg-white/5 hover:bg-white/15 border border-white/10 text-slate-100 transition-colors"
                  >
                    <GooglePlayIcon className="w-4 h-4 text-teal-400" />
                    Play Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#070B14]/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · Built in {PROFILE.location}
          </span>
          <span>React · TypeScript · Tailwind · Deployed on Render</span>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
