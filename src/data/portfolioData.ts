export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & LLM' | 'Backend & APIs' | 'Distributed Systems' | 'Full-Stack & Civic';
  badge: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  docsUrl?: string;
  featured: boolean;
  accentColor: string;
  architectureSnippet: string;
}

export const PROFILE = {
  name: 'Kartik Sharma',
  handle: 'dev-KartikSharma',
  role: 'Backend Engineering & AI Systems Developer',
  tagline: 'Architecting low-latency LLM APIs, deterministic multi-agent swarms, and distributed multi-node systems.',
  summary:
    'Backend Engineering and AI Systems developer focused on model deployment, data pipelines, and Generative AI orchestration. Experienced in building high-throughput FastAPI microservices, autonomous CrewAI pipelines, and multi-screen distributed engines for the Google Liquid Galaxy Project (GESOC).',
  location: 'Delhi NCR, India',
  email: 'kartiksharma17012007@gmail.com',
  phone: '+91-9599829714',
  github: 'https://github.com/dev-KartikSharma/',
  linkedin: 'https://www.linkedin.com/in/kartik-sharma-b6621b215/',
  avatar: 'https://avatars.githubusercontent.com/u/157350394?v=4',
  status: 'Available for SWE / Backend / AI Engineering Internships',
  graduationYear: '2028',
};

export const EXPERIENCE = [
  {
    id: 'gesoc-liquid-galaxy',
    role: 'Open Source Contributor',
    organization: 'Liquid Galaxy Project — Gemini Summer of Code (GESOC)',
    period: 'May 2026 – Present',
    location: 'Remote / Open Source',
    badge: 'GESOC 2026 Contributor',
    description:
      'Contributing distributed systems architecture, panoramic multi-screen visualization engines, and real-time synchronization protocols to the Liquid Galaxy ecosystem.',
    achievements: [
      'Architected LiquidGalaxy-RPG (The Shattered Banners), an immersive multi-screen 2D Action RPG inspired by Zelda, optimized for 3-to-5 screen panoramic video walls using a Master/Slave network topology.',
      'Engineered a 60Hz real-time WebSocket delta synchronization protocol (Socket.io on port 8128) and mathematical viewport offset algorithm (lgOffsetX = visibleWorldWidth × screenMultiplier) for zero-bezel panoramic camera tracking.',
      'Implemented execution tracing and sequential process flows to ensure deterministic state synchronization and transparency in AI enemy state machines and multi-node rendering pipelines.',
    ],
    tech: ['TypeScript', 'Node.js', 'Socket.io', 'Phaser 4', 'Matter.js', 'Distributed Systems', 'WebSockets'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/dev-KartikSharma/RPGgame_for_liquidGalaxy' },
      { label: 'LG Controller Repo', url: 'https://github.com/dev-KartikSharma/LgController' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'text-classifier-api',
    title: 'SiloHQ — High-Throughput Text Classification API',
    subtitle: 'Low-Latency LLM Inference Microservice',
    category: 'Backend & APIs',
    badge: 'Live on Vercel',
    description:
      'Production-grade REST API built with FastAPI and Groq (Llama 3.1 8B Instant) that dynamically classifies unstructured text payloads into 6 semantic categories (complaint, question, feedback, request, spam, other) with calibrated confidence scores.',
    highlights: [
      'Architected asynchronous REST endpoints (/classify, /health) with automatic OpenAPI/Swagger documentation.',
      'Eliminated redundant LLM inference latency & token costs by implementing SHA-256 content-hashed in-memory TTL caching (cachetools).',
      'Hardened production reliability using strict Pydantic v2 payload validation (4000-char bounds) and proxy-aware IP rate limiting (120 req/min via slowapi).',
    ],
    metrics: [
      { label: 'Cache Hit Latency', value: '< 2ms' },
      { label: 'Rate Protection', value: '120 req/m' },
      { label: 'Categories', value: '6 Semantic' },
    ],
    tech: ['Python', 'FastAPI', 'Groq (Llama 3)', 'Pydantic', 'SHA-256 Caching', 'SlowAPI', 'Vercel'],
    githubUrl: 'https://github.com/dev-KartikSharma/textClassifierAPI',
    liveUrl: 'https://text-classifier-api-sepia.vercel.app',
    docsUrl: 'https://text-classifier-api-sepia.vercel.app/docs',
    featured: true,
    accentColor: 'emerald',
    architectureSnippet: `Client Request ──► SlowAPI Rate Limiter (120/min)
                       │
                       ▼
              Pydantic Schema Validator
                       │
                       ▼
          SHA-256 Payload Hash Lookup ──(HIT)──► Instant JSON (<2ms)
                       │ (MISS)
                       ▼
             Groq Llama-3.1-8B Inference ──────► Cache Store & Return`,
  },
  {
    id: 'ai-research-swarm',
    title: 'Multi-Agent AI Research Swarm',
    subtitle: 'Autonomous Local LLM Orchestration Pipeline',
    category: 'AI & LLM',
    badge: 'Local-First AI',
    description:
      'Deterministic multi-agent research automation engine powered by CrewAI and local Gemma models running on Ollama. Coordinates specialized autonomous agents to conduct deep-dive domain synthesis without cloud API lock-in.',
    highlights: [
      'Built a multi-agent system using CrewAI to automate deep-dive technical research workflows, significantly reducing manual overhead by running Google Gemma locally via Ollama.',
      'Engineered a deterministic sequential pipeline with YAML-defined agent personas, task handoffs, and structured execution tracing.',
      'Configured reproducible Python environment orchestration using Astral UV for rapid dependency resolution and zero-cost local inference.',
    ],
    metrics: [
      { label: 'Inference Cost', value: '$0 / Local' },
      { label: 'Orchestration', value: 'Deterministic' },
      { label: 'Model Runtime', value: 'Ollama + Gemma' },
    ],
    tech: ['Python', 'CrewAI', 'Ollama', 'Gemma LLM', 'LangChain', 'UV', 'YAML Pipelines'],
    githubUrl: 'https://github.com/dev-KartikSharma/AI-Research-Agent',
    featured: true,
    accentColor: 'cyan',
    architectureSnippet: `Query Input ──► CrewAI Orchestrator (Sequential Process)
                     │
       ┌─────────────┼─────────────┐
       ▼             ▼             ▼
 [Senior Researcher] ──► [Verifier Agent] ──► [Synthesis Writer]
       │             │             │
       └─────────────┴─────────────┘
                     ▼
         Ollama Local Runtime (Gemma) ──► Structured Markdown Report`,
  },
  {
    id: 'liquid-galaxy-rpg',
    title: 'The Shattered Banners — Liquid Galaxy RPG',
    subtitle: 'Distributed 5-Screen Panoramic Engine',
    category: 'Distributed Systems',
    badge: 'GESOC Flagship',
    description:
      'Panoramic, multi-display 2D Action RPG built from the ground up with Phaser 4, TypeScript, and Matter.js rigid-body physics for the Google Liquid Galaxy multi-node display cluster.',
    highlights: [
      'Designed Master/Slave distributed architecture: Master node runs Matter.js physics, player inputs, and 300px aggro AI state machines while broadcasting 60Hz delta packets to slave nodes.',
      'Implemented panoramic camera viewport mathematics (lgOffsetX = (camera.width / zoom) * multiplier) enabling seamless 1, 2, 3, or 5-screen horizontal rendering.',
      'Built custom Node.js + Express 5 + Socket.io relay server on port 8128 handling player sync, parabolic projectile trajectories, and synchronized map transitions.',
    ],
    metrics: [
      { label: 'Cluster Scale', value: '1–5 Displays' },
      { label: 'Sync Frequency', value: '60 Hz WS' },
      { label: 'Physics Engine', value: 'Matter.js' },
    ],
    tech: ['TypeScript', 'Phaser 4', 'Node.js', 'Socket.io', 'Matter.js', 'Express 5', 'Vite'],
    githubUrl: 'https://github.com/dev-KartikSharma/RPGgame_for_liquidGalaxy',
    featured: true,
    accentColor: 'violet',
    architectureSnippet: `[Master Node ?screen=1] (Physics + AI State Machine + HUD)
           │
           ▼  60Hz WebSocket Delta Stream (Express + Socket.io :8128)
   ┌───────┴────────┬─────────────────┬─────────────────┐
   ▼                ▼                 ▼                 ▼
[Slave 3: -2W]   [Slave 2: -1W]   [Slave 5: +1W]   [Slave 4: +2W]`,
  },
  {
    id: 'crowdfix-webapp',
    title: 'CrowdFix — AI Civic Issue Intelligence',
    subtitle: 'Smart India Hackathon Platform (Team Lead)',
    category: 'Full-Stack & Civic',
    badge: 'SIH Team Lead (6 Devs)',
    description:
      'Crowdsourced civic infrastructure reporting and prioritization platform enhanced with Google Gemini AI for automated formal report rewriting, executive summarization, and municipal complaint drafting.',
    highlights: [
      'Led a 6-member engineering team for Smart India Hackathon to deliver a full-stack community issue tracker with real-time upvoting and priority ranking.',
      'Integrated Google Gemini API to transform brief citizen notes into structured municipal reports and one-click official complaint dispatches.',
      'Implemented comprehensive logging, network fallback handling, and Firebase real-time persistence for high resilience.',
    ],
    metrics: [
      { label: 'Team Size', value: 'Led 6 Devs' },
      { label: 'AI Engine', value: 'Gemini API' },
      { label: 'Event', value: 'Smart India Hackathon' },
    ],
    tech: ['React.js', 'Python', 'Firebase', 'Google Gemini API', 'Tailwind CSS', 'REST APIs'],
    githubUrl: 'https://github.com/dev-KartikSharma/CrowdFix',
    featured: true,
    accentColor: 'amber',
    architectureSnippet: `Citizen Report ──► Upvote Priority Queue (Firebase Realtime)
                        │
                        ▼
               Google Gemini AI Pipeline
          ┌─────────────┴─────────────┐
          ▼                           ▼
[Formal Report Rewriter]    [Municipal Complaint Drafter]`,
  },
  {
    id: 'crypto-trading-bot',
    title: 'Binance Futures Automated Trading CLI',
    subtitle: 'Algorithmic Order Execution & Backtesting Engine',
    category: 'Backend & APIs',
    badge: 'FinTech / Quantitative CLI',
    description:
      'Strictly typed Python CLI engine automating cryptocurrency futures trading (MARKET & LIMIT orders) on the Binance USDT Futures Testnet for zero-risk strategy validation.',
    highlights: [
      'Engineered an automated CLI trading client interfacing directly with the Binance Futures REST API (testnet.binancefuture.com) with HMAC-SHA256 request signing.',
      'Implemented strict input schema validation via argparse alongside structured audit logging for every API request, order execution payload, and exception trace.',
      'Built resilient network error recovery to prevent crashes during volatile exchange rate-limit windows or malformed user parameters.',
    ],
    metrics: [
      { label: 'Order Modes', value: 'Market & Limit' },
      { label: 'Target API', value: 'Binance Futures' },
      { label: 'Safety', value: 'Strict Typed CLI' },
    ],
    tech: ['Python', 'Binance REST API', 'Argparse', 'Cryptographic Signing', 'Structured Logging'],
    githubUrl: 'https://github.com/dev-KartikSharma/TradingBot',
    featured: false,
    accentColor: 'emerald',
    architectureSnippet: `CLI Command (--symbol BTCUSDT --side BUY --type LIMIT)
       │
       ▼
Strict Argparse Validator ──► HMAC-SHA256 Auth Signer
                                     │
                                     ▼
                       Binance Futures Testnet REST API
                                     │
                                     ▼
                         Audit Logger & Execution Receipt`,
  },
  {
    id: 'kabadiwala-connect',
    title: 'Kabadiwala Connect — E-Waste Critical Minerals Grid',
    subtitle: 'SIH 26229 | Ministry of Mines & JNARDDC Solution',
    category: 'Full-Stack & Civic',
    badge: 'SIH 26229 • CleanTech',
    description:
      'Multi-portal circular economy platform bridging informal e-waste collectors with CPCB-registered recyclers and the Ministry of Mines to recover critical minerals (Lithium, Cobalt, Copper, Rare Earths).',
    highlights: [
      'Engineered an offline-first vernacular platform (English/Hindi) with Web Speech API voice assistance and local queue auto-sync for dead-zone field collection.',
      'Built 3 integrated modules: Informal Collector App (10% Green Bonus DBT & CPCB Form-6 Passbook), Recycler Weighbridge Hub, and Ministry of Mines GIS Mineral Yield Dashboard.',
      'Modeled critical mineral recovery yields (Li, Co, Cu, Au, Nd) and quantified 94.8% CO2 reduction versus virgin mining.',
    ],
    metrics: [
      { label: 'Problem ID', value: 'SIH 26229' },
      { label: 'Sponsor', value: 'Ministry of Mines' },
      { label: 'Architecture', value: 'Offline-First Sync' },
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS v4', 'Offline Sync Queue', 'Web Speech API'],
    githubUrl: 'https://github.com/dev-KartikSharma/Kabadiwala-Connect',
    featured: false,
    accentColor: 'cyan',
    architectureSnippet: `[Informal Collector App (Offline Queue + Hindi TTS)]
                        │
                        ▼
       [Authorized Recycler Weighbridge & UPI Settlement]
                        │
                        ▼
     [Ministry of Mines Critical Minerals & EPR Audit Ledger]`,
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Backend & Systems Architecture',
    icon: 'Server',
    accent: 'from-emerald-500/20 to-teal-500/5',
    border: 'hover:border-emerald-500/40',
    description: 'High-concurrency APIs, caching layers, rate-limiting, and real-time socket protocols.',
    skills: [
      { name: 'Python', level: 'Core' },
      { name: 'FastAPI', level: 'Core' },
      { name: 'C++', level: 'Proficient' },
      { name: 'Pydantic v2', level: 'Core' },
      { name: 'RESTful Microservices', level: 'Core' },
      { name: 'WebSockets / Socket.io', level: 'Proficient' },
      { name: 'SHA-256 TTL Caching', level: 'Core' },
      { name: 'SlowAPI Rate Limiting', level: 'Core' },
    ],
  },
  {
    title: 'AI Systems & LLM Engineering',
    icon: 'Cpu',
    accent: 'from-cyan-500/20 to-blue-500/5',
    border: 'hover:border-cyan-500/40',
    description: 'Multi-agent orchestration, ultra-low-latency LLM inference, and local model deployment.',
    skills: [
      { name: 'CrewAI (Multi-Agent)', level: 'Core' },
      { name: 'LangChain', level: 'Core' },
      { name: 'Groq (Llama 3 Inference)', level: 'Core' },
      { name: 'Ollama & Local Gemma', level: 'Core' },
      { name: 'Google Gemini API', level: 'Proficient' },
      { name: 'Prompt & Schema Engineering', level: 'Core' },
      { name: 'Agent Execution Tracing', level: 'Core' },
    ],
  },
  {
    title: 'Data Pipelines, Analytics & Databases',
    icon: 'Database',
    accent: 'from-violet-500/20 to-purple-500/5',
    border: 'hover:border-violet-500/40',
    description: 'Relational and document stores paired with Python data science and ML tooling.',
    skills: [
      { name: 'PostgreSQL', level: 'Core' },
      { name: 'MySQL', level: 'Core' },
      { name: 'MongoDB', level: 'Proficient' },
      { name: 'Firebase', level: 'Proficient' },
      { name: 'Data Pipelines', level: 'Core' },
      { name: 'NumPy & Pandas', level: 'Core' },
      { name: 'Scikit-Learn & Matplotlib', level: 'Proficient' },
    ],
  },
  {
    title: 'Frontend, Engines & Developer Tooling',
    icon: 'Code2',
    accent: 'from-amber-500/20 to-orange-500/5',
    border: 'hover:border-amber-500/40',
    description: 'Interactive web interfaces, distributed 2D rendering, and modern build toolchains.',
    skills: [
      { name: 'JavaScript / TypeScript', level: 'Proficient' },
      { name: 'React.js', level: 'Proficient' },
      { name: 'HTML5 & Tailwind CSS', level: 'Proficient' },
      { name: 'Git & GitHub Workflows', level: 'Core' },
      { name: 'Vercel & Render Cloud', level: 'Proficient' },
      { name: 'Astral UV & Vite', level: 'Proficient' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science Engineering',
    institution: 'Inderprastha Engineering College (IPEC)',
    location: 'Ghaziabad, Delhi NCR, India',
    period: '2024 – 2028',
    status: 'Undergraduate • Class of 2028',
    highlights: [
      'Focus Areas: Backend Engineering, Distributed Systems, Data Structures & Algorithms, Operating Systems, and Generative AI Orchestration.',
      'Open Source Contributor for Google Liquid Galaxy Project (Gemini Summer of Code — GESOC 2026).',
      'Team Lead (6 Members) at Smart India Hackathon building AI-assisted civic and clean-tech platforms.',
    ],
  },
  {
    degree: 'Senior Secondary & Secondary Education (CBSE)',
    institution: 'Greenfields Public School',
    location: 'Delhi, India',
    period: 'Completed 2024',
    status: '12th: 75% • 10th: 79%',
    highlights: [
      'Completed Senior Secondary education with Physics, Chemistry, Mathematics, and Computer Science foundation in Delhi.',
    ],
  },
];
