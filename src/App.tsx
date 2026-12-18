import React, { useState, useRef } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import { ResumeModal } from './components/ResumeModal';

interface EditorialProject {
  number: string;
  category: string;
  title: string;
  description: string;
  details: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  bgColor: string;
  textColor: string;
  mutedColor: string;
  borderColor: string;
}

const SELECTED_PROJECTS: EditorialProject[] = [
  {
    number: '01',
    category: 'LIQUID GALAXY • THE SHATTERED BANNERS',
    title: 'LG RPG',
    description:
      'The Shattered Banners — an immersive multi-screen 2D RPG built for Google Liquid Galaxy panoramic video walls using a 60Hz Master/Slave WebSocket topology.',
    details:
      'Published on the official Liquid Galaxy Store. Synchronizes Matter.js rigid-body physics, AI enemy state machines, and camera viewport offsets across 3-to-5 displays.',
    tags: ['TypeScript', 'Node.js', 'Socket.io', 'Phaser 4'],
    githubUrl: 'https://github.com/dev-KartikSharma/RPGgame_for_liquidGalaxy',
    liveUrl: 'https://store.liquidgalaxy.eu/',
    bgColor: 'bg-[#D2FF38]',
    textColor: 'text-[#142000]',
    mutedColor: 'text-[#142000]/75',
    borderColor: 'border-[#142000]/25',
  },
  {
    number: '02',
    category: 'LLM INFERENCE MICROSERVICE',
    title: 'SiloHQ',
    description:
      'A high-performance FastAPI & Groq (Llama 3) classification microservice with SHA-256 in-memory caching and proxy-aware rate limiting.',
    details:
      'Dynamically classifies unstructured text payloads into 6 semantic categories with sub-2ms cached response times and strict Pydantic validation.',
    tags: ['Python', 'FastAPI', 'Groq Llama 3', 'Pydantic'],
    githubUrl: 'https://github.com/dev-KartikSharma/textClassifierAPI',
    liveUrl: 'https://text-classifier-api-sepia.vercel.app/docs',
    bgColor: 'bg-[#C6C7FF]',
    textColor: 'text-[#161538]',
    mutedColor: 'text-[#161538]/75',
    borderColor: 'border-[#161538]/25',
  },
  {
    number: '03',
    category: 'AUTONOMOUS AGENT PIPELINE',
    title: 'Swarm',
    description:
      'A deterministic multi-agent research engine built with CrewAI to automate deep-dive workflows locally using Google Gemma via Ollama.',
    details:
      'Eliminates manual research overhead and external API token costs by orchestrating specialized researcher, verifier, and synthesis agents.',
    tags: ['Python', 'CrewAI', 'Ollama', 'Gemma LLM'],
    githubUrl: 'https://github.com/dev-KartikSharma/AI-Research-Agent',
    bgColor: 'bg-[#FFB79E]',
    textColor: 'text-[#36140A]',
    mutedColor: 'text-[#36140A]/75',
    borderColor: 'border-[#36140A]/25',
  },
  {
    number: '04',
    category: 'SMART INDIA HACKATHON • TEAM LEAD',
    title: 'CrowdFix',
    description:
      'A crowdsourced civic issue platform with community upvoting and Google Gemini AI report formalization. Led a team of 6 engineers.',
    details:
      'Empowers citizens to report and prioritize municipal problems with robust error handling, logging, and automated official complaint drafting.',
    tags: ['React.js', 'Python', 'Firebase', 'Gemini API'],
    githubUrl: 'https://github.com/dev-KartikSharma/CrowdFix',
    bgColor: 'bg-[#A6F0DF]',
    textColor: 'text-[#092922]',
    mutedColor: 'text-[#092922]/75',
    borderColor: 'border-[#092922]/25',
  },
  {
    number: '05',
    category: 'ALGORITHMIC FINTECH CLI',
    title: 'PulseBot',
    description:
      'A strictly typed CLI execution engine automating cryptocurrency futures trading and strategy backtesting on the Binance Testnet.',
    details:
      'Supports MARKET and LIMIT orders with cryptographic request signing, comprehensive request/response audit logging, and fault recovery.',
    tags: ['Python', 'Binance REST API', 'CLI', 'Backtesting'],
    githubUrl: 'https://github.com/dev-KartikSharma/TradingBot',
    bgColor: 'bg-[#FDE08D]',
    textColor: 'text-[#2D2100]',
    mutedColor: 'text-[#2D2100]/75',
    borderColor: 'border-[#2D2100]/25',
  },
  {
    number: '06',
    category: 'SMART INDIA HACKATHON • MINISTRY OF MINES',
    title: 'Kabadiwala Connect',
    description:
      'An offline-first circular economy platform connecting informal e-waste collectors with CPCB recyclers to recover critical minerals.',
    details:
      'Features Hindi voice synthesis, offline sync queues, digital weighbridge calibration, and Lithium/Cobalt recovery yield tracking.',
    tags: ['React 19', 'Tailwind v4', 'Offline Sync', 'Web Speech'],
    githubUrl: 'https://github.com/dev-KartikSharma/Kabadiwala-Connect',
    bgColor: 'bg-[#E5C9FF]',
    textColor: 'text-[#27113B]',
    mutedColor: 'text-[#27113B]/75',
    borderColor: 'border-[#27113B]/25',
  },
];

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scrollPage, setScrollPage] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollProjects = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollAmount = container.clientWidth;
    const targetScroll =
      direction === 'right'
        ? container.scrollLeft + scrollAmount
        : container.scrollLeft - scrollAmount;

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth',
    });
  };

  const handleOnScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 0) return;
    const page = Math.round(container.scrollLeft / container.clientWidth);
    setScrollPage(page);
  };

  return (
    <div className="min-h-screen bg-[#F3F2EE] text-[#111111]">
      {/* =========================================================
          1. WARM STONE EDITORIAL HEADER & HERO SECTION (#F3F2EE)
         ========================================================= */}
      <div className="bg-[#F3F2EE] text-[#111111]">
        {/* Minimal Top Navigation */}
        <header className="max-w-[1380px] mx-auto px-6 sm:px-12 pt-7 pb-4 flex items-center justify-between">
          {/* Left: Monogram Circle + Full Name */}
          <a href="#top" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-full bg-[#111111] text-[#F3F2EE] flex items-center justify-center font-display font-bold text-xs tracking-tight group-hover:scale-105 transition-transform">
              KS
            </div>
            <span className="font-medium text-[15px] tracking-tight text-[#111111]">
              Kartik Sharma
            </span>
          </a>

          {/* Center: Clean Text Links */}
          <nav className="hidden md:flex items-center gap-9 text-[14px] text-[#333333] font-medium">
            <a href="#work" className="hover:text-[#111111] transition-colors">
              Work
            </a>
            <a href="#experience" className="hover:text-[#111111] transition-colors">
              Experience
            </a>
            <a href="#about" className="hover:text-[#111111] transition-colors">
              About
            </a>
            <button
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-[#111111] transition-colors cursor-pointer"
            >
              Resume
            </button>
          </nav>

          {/* Right: Pill Outline Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsResumeOpen(true)}
              className="md:hidden px-4 py-2 rounded-full border border-[#111111]/20 text-xs font-medium text-[#111111] cursor-pointer"
            >
              Resume
            </button>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F3F2EE] text-[13px] font-medium text-[#111111] flex items-center gap-1.5 transition-all duration-200"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <section
          id="top"
          className="max-w-[1380px] mx-auto px-6 sm:px-12 pt-20 sm:pt-28 pb-24 sm:pb-36"
        >
          {/* Availability Indicator */}
          <div className="flex items-center gap-2.5 mb-8">
            <span className="w-2.5 h-2.5 rounded-full bg-[#65A30D]" />
            <span className="font-mono-label text-[11px] uppercase text-[#575652] font-medium">
              AVAILABLE FOR SWE &amp; AI ENGINEERING INTERNSHIPS
            </span>
          </div>

          {/* 12-Column Split: Giant Editorial Display Left, Vertical Divider + Intro Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display font-bold text-[3.4rem] sm:text-[5.5rem] xl:text-[6.8rem] leading-[0.96] tracking-[-0.045em] text-[#111111]">
                Systems for{' '}
                <br className="hidden sm:block" />
                <span className="font-editorial-serif text-[#78766F] font-normal pr-2">
                  scale,
                </span>{' '}
                not hype.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#DCDAD3] lg:pl-10 pb-2 space-y-7">
              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#52514E] max-w-sm">
                I&apos;m Kartik, a backend &amp; AI systems developer crafting low-latency APIs,
                multi-agent pipelines, and distributed open-source software.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#work"
                  className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#111111] group"
                >
                  <span>See selected work</span>
                  <span className="w-8 h-8 rounded-full border border-[#111111]/25 flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#F3F2EE] transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="text-[13px] font-mono-label uppercase text-[#6E6D68] hover:text-[#111111] underline underline-offset-4 cursor-pointer transition-colors"
                >
                  Read Resume ↗
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          2. DEEP CHARCOAL SELECTED WORK SECTION (#121212)
             (3 Cards Visible at a Time + Sideways Horizontal Scroll)
         ========================================================= */}
      <section id="work" className="bg-[#121212] text-[#F3F2EE] py-24 sm:py-32">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-12">
          {/* Section Header + Sideways Carousel Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-7 border-b border-white/15 gap-6">
            <div>
              <span className="font-mono-label text-[11px] uppercase text-[#9A9994] block mb-2">
                SELECTED WORK
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
                Recent projects
              </h2>
            </div>

            {/* Interactive Sideways Scroll Controls */}
            <div className="flex items-center gap-4">
              <span className="font-mono-label text-xs text-[#9A9994] mr-2">
                {scrollPage === 0 ? '01 — 03' : '04 — 06'} / 06
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => scrollProjects('left')}
                  aria-label="Scroll projects left"
                  className="w-11 h-11 rounded-full border border-white/20 hover:border-[#D2FF38] hover:bg-[#D2FF38] hover:text-[#111111] text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollProjects('right')}
                  aria-label="Scroll projects right"
                  className="w-11 h-11 rounded-full border border-white/20 hover:border-[#D2FF38] hover:bg-[#D2FF38] hover:text-[#111111] text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Snap Carousel — Shows Exactly 3 Cards on Desktop, Smooth Sideways Scroll for More */}
          <div
            ref={sliderRef}
            onScroll={handleOnScroll}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth mt-12 py-3"
          >
            {SELECTED_PROJECTS.map((project) => (
              <div
                key={project.number}
                className={`group/card ${project.bgColor} ${project.textColor} snap-start shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)] rounded-[10px] p-7 sm:p-8 flex flex-col justify-between min-h-[470px] sm:min-h-[500px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.985] hover:rounded-[22px]`}
              >
                {/* Top Row: Index Number + Circular Arrow Link */}
                <div className="flex items-center justify-between">
                  <span className={`font-mono-label text-xs ${project.mutedColor}`}>
                    {project.number}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="Live Deployment / Store"
                        className={`px-3 py-1 rounded-full border ${project.borderColor} text-[11px] font-mono-label uppercase hover:bg-[#121212] hover:border-[#121212] hover:text-[#F3F2EE] transition-all duration-200`}
                      >
                        Live
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className={`group/arrow w-10 h-10 rounded-full border ${project.borderColor} flex items-center justify-center hover:bg-[#121212] hover:border-[#121212] hover:text-[#F3F2EE] transition-all duration-200`}
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Bottom Content Block */}
                <div className="mt-16 space-y-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-1">
                  <div>
                    <span
                      className={`font-mono-label text-[11px] uppercase tracking-widest block mb-1.5 ${project.mutedColor}`}
                    >
                      {project.category}
                    </span>
                    <h3 className="font-display font-bold text-3xl sm:text-[2.5rem] leading-[1.05] tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  <p className={`text-[15px] leading-[1.55] ${project.mutedColor}`}>
                    {project.description}
                  </p>

                  <p className={`text-[13px] leading-[1.5] ${project.mutedColor} opacity-90 pt-1`}>
                    {project.details}
                  </p>

                  {/* Outlined Pill Tags at Bottom */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3.5 py-1 rounded-full border ${project.borderColor} text-[12px] font-mono-label tracking-normal transition-colors duration-300 group-hover/card:border-current/40`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Progress Indicator Dots + GitHub Archive Link */}
          <div className="flex items-center justify-between mt-8 pt-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollProjects('left')}
                aria-label="Page 1"
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  scrollPage === 0 ? 'w-10 bg-[#D2FF38]' : 'w-3 bg-white/25 hover:bg-white/40'
                }`}
              />
              <button
                onClick={() => scrollProjects('right')}
                aria-label="Page 2"
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  scrollPage >= 1 ? 'w-10 bg-[#D2FF38]' : 'w-3 bg-white/25 hover:bg-white/40'
                }`}
              />
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono-label uppercase text-[#9A9994] hover:text-[#D2FF38] transition-colors flex items-center gap-1.5"
            >
              <span>View all 30+ repositories on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. WARM STONE EDITORIAL ABOUT, EXPERIENCE & TOOLKIT (#F3F2EE)
         ========================================================= */}
      <section id="about" className="bg-[#F3F2EE] text-[#111111] py-24 sm:py-36">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-12 space-y-24">
          {/* Top Hairline & Editorial Statement */}
          <div className="border-t border-[#DCDAD3] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="font-mono-label text-[12px] font-bold uppercase text-[#111111]">
                A LITTLE ABOUT ME
              </span>
            </div>

            <div className="lg:col-span-8 space-y-14">
              <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] tracking-[-0.035em] text-[#111111]">
                I bridge backend architecture and applied AI to build systems that feel{' '}
                <span className="font-editorial-serif font-normal text-[#78766F] pr-1">
                  simple, fast,
                </span>{' '}
                and genuinely reliable.
              </h2>

              {/* Secondary Hairline + 3-Column Breakdown (Bio / Focus / Toolkit) */}
              <div className="border-t border-[#DCDAD3] pt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-6">
                  <p className="text-[15px] leading-[1.7] text-[#52514E]">
                    I&apos;m a Computer Science Engineering undergraduate at Inderprastha Engineering
                    College (2024–2028) and an Open Source Contributor for the{' '}
                    <strong className="text-[#111111] font-medium">
                      Liquid Galaxy Project
                    </strong>
                    . I care deeply about deterministic pipelines, clean data schemas, and backend
                    services that hold up under real production load.
                  </p>
                </div>

                <div className="md:col-span-3 space-y-2.5">
                  <span className="font-mono-label text-[11px] font-semibold uppercase text-[#78766F] block mb-3">
                    FOCUS
                  </span>
                  <div className="text-[14px] text-[#111111] font-medium space-y-2">
                    <p>Backend Engineering</p>
                    <p>AI Agent Pipelines</p>
                    <p>Production REST APIs</p>
                  </div>
                </div>

                <div className="md:col-span-3 space-y-2.5">
                  <span className="font-mono-label text-[11px] font-semibold uppercase text-[#78766F] block mb-3">
                    TOOLKIT
                  </span>
                  <div className="text-[14px] text-[#111111] font-medium space-y-2">
                    <p>Python / C++</p>
                    <p>FastAPI / Pydantic</p>
                    <p>CrewAI / LangChain</p>
                    <p>PostgreSQL / MySQL</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Editorial Ledger (Bolder Headings, Completed GESOC Timeline, Removed Last Item & SIH Years) */}
          <div
            id="experience"
            className="border-t border-[#DCDAD3] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <span className="font-mono-label text-[12px] font-bold uppercase text-[#111111]">
                EXPERIENCE &amp; CREDENTIALS
              </span>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCDAD3]">
              {/* Experience Row 1: Liquid Galaxy */}
              <div className="pb-12 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2.5 max-w-xl">
                  <h3 className="font-display font-extrabold text-2xl sm:text-[1.65rem] tracking-tight text-[#111111]">
                    Open Source Contributor — Liquid Galaxy Project
                  </h3>
                  <p className="text-[15px] text-[#52514E] leading-relaxed pt-1">
                    Architected <strong className="text-[#111111]">LG RPG (The Shattered Banners)</strong>, an
                    immersive multi-screen 2D RPG inspired by Zelda optimized for panoramic video
                    walls using a Master/Slave network topology. Implemented execution tracing and
                    sequential process flows for transparent agent decision-making pipelines.
                  </p>
                </div>
                <span className="font-mono-label text-xs font-medium text-[#52514E] shrink-0">
                  MAY 2026 — AUG 2026
                </span>
              </div>

              {/* Experience Row 2: Smart India Hackathon (No SIH number or 2025-2026 year) */}
              <div className="pt-12 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2.5 max-w-xl">
                  <h3 className="font-display font-extrabold text-2xl sm:text-[1.65rem] tracking-tight text-[#111111]">
                    Team Lead (6 Engineers) — Smart India Hackathon
                  </h3>
                  <p className="text-xs font-mono-label font-semibold uppercase text-[#6E6D68]">
                    CROWDFIX &amp; KABADIWALA CONNECT
                  </p>
                  <p className="text-[15px] text-[#52514E] leading-relaxed pt-1">
                    Led a 6-person engineering team to build crowdsourced civic issue prioritization
                    and Ministry of Mines critical mineral recovery platforms with offline sync,
                    Firebase persistence, and Gemini AI automation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. ACID LIME FULL-BLEED FOOTER CTA (#D2FF38)
         ========================================================= */}
      <footer id="contact" className="bg-[#D2FF38] text-[#111111] pt-24 sm:pt-32 pb-12">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-12">
          <span className="font-mono-label text-[11px] uppercase text-[#111111]/70 block mb-5">
            HIRING FOR INTERNSHIPS OR HAVE A PROJECT IN MIND?
          </span>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-20 border-b border-[#111111]/20">
            <h2 className="font-display font-bold text-[3.5rem] sm:text-[5.5rem] lg:text-[6.6rem] leading-[0.95] tracking-[-0.045em] text-[#111111]">
              Let&apos;s make
              <br />
              it happen.
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleCopyEmail}
                className="px-7 py-4 rounded-full bg-[#111111] hover:bg-[#222222] text-[#F3F2EE] text-[14px] font-medium flex items-center gap-2.5 transition-transform active:scale-95 cursor-pointer shadow-sm"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#D2FF38]" />
                    <span>Copied: {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <span>Copy my email</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="px-6 py-4 rounded-full border border-[#111111]/30 hover:border-[#111111] text-[#111111] text-[14px] font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>View resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Bar: Copyright Left + Uppercase Monospace Links Right */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-label text-[11px] uppercase text-[#111111]/80">
            <div>
              © 2026 KARTIK SHARMA • DELHI, INDIA ({PROFILE.phone})
            </div>

            <div className="flex flex-wrap items-center gap-7">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#111111] hover:underline"
              >
                LINKEDIN
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#111111] hover:underline"
              >
                GITHUB
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#111111] hover:underline"
              >
                EMAIL
              </a>
              <button
                onClick={() => setIsResumeOpen(true)}
                className="hover:text-[#111111] hover:underline uppercase cursor-pointer"
              >
                RESUME
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Printable Resume Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default App;
