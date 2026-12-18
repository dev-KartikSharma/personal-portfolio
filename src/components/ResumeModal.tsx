import React from 'react';
import { X, Printer, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-xl border border-[#111111]/15 bg-[#F3F2EE] text-[#111111] shadow-2xl overflow-hidden my-8">
        {/* Top Modal Controls */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCDAD3] bg-[#EAE8E1] print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#65A30D]" />
            <span className="font-mono-label text-[11px] uppercase text-[#52514E]">
              KARTIK_SHARMA_RESUME.PDF
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-full bg-[#111111] hover:bg-[#272727] text-[#F3F2EE] font-medium text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-[#111111]/20 hover:bg-[#111111] hover:text-[#F3F2EE] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-8 sm:p-12 space-y-6 max-h-[82vh] overflow-y-auto bg-white text-[#111111]">
          {/* Header */}
          <div className="text-center border-b border-[#E5E4DF] pb-6">
            <h2 className="text-3xl font-display font-bold tracking-tight text-[#111111]">
              KARTIK SHARMA
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#52514E] mt-2.5">
              <span>Delhi, India</span>
              <span>|</span>
              <a href={`tel:${PROFILE.phone}`} className="hover:text-[#111111]">
                {PROFILE.phone}
              </a>
              <span>|</span>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#111111]">
                {PROFILE.email}
              </a>
              <span>|</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-black"
              >
                LinkedIn
              </a>
              <span>|</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-black"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-mono-label uppercase text-[#111111] font-semibold border-b border-[#111111] pb-1.5 mb-2.5">
              SUMMARY
            </h3>
            <p className="text-sm text-[#333333] leading-relaxed">
              Backend Engineering and AI Systems developer seeking to leverage model deployment, data
              pipelines, and Generative AI skills to build and scale production-grade systems.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-mono-label uppercase text-[#111111] font-semibold border-b border-[#111111] pb-1.5 mb-2.5">
              TECHNICAL SKILLS
            </h3>
            <div className="space-y-1.5 text-sm text-[#333333]">
              <div>
                <strong className="text-[#111111]">Programming Languages:</strong> Python, C++, HTML,
                CSS, JavaScript, TypeScript
              </div>
              <div>
                <strong className="text-[#111111]">Databases:</strong> MySQL, MongoDB, PostgreSQL,
                Firebase
              </div>
              <div>
                <strong className="text-[#111111]">Data &amp; Analytics:</strong> NumPy, Pandas,
                Matplotlib, Scikit-Learn, Pydantic
              </div>
              <div>
                <strong className="text-[#111111]">Frameworks &amp; Tools:</strong> FastAPI, CrewAI,
                LangChain, Data Pipelines
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-mono-label uppercase text-[#111111] font-semibold border-b border-[#111111] pb-1.5 mb-2.5">
              EDUCATION
            </h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex flex-wrap justify-between">
                <div>
                  <strong className="text-[#111111]">
                    B.Tech in Computer Science Engineering
                  </strong>
                  <div className="text-[#52514E]">
                    Inderprastha Engineering College, Ghaziabad, India
                  </div>
                </div>
                <span className="text-xs font-mono-label text-[#52514E]">2024 – 2028</span>
              </div>
              <div className="flex flex-wrap justify-between">
                <div>
                  <strong className="text-[#111111]">Secondary Education</strong>
                  <div className="text-[#52514E]">Greenfields Public School, Delhi</div>
                </div>
                <span className="text-xs font-mono-label text-[#52514E]">
                  12th: 75% | 10th: 79%
                </span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-xs font-mono-label uppercase text-[#111111] font-semibold border-b border-[#111111] pb-1.5 mb-2.5">
              EXPERIENCE
            </h3>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <strong className="text-[#111111]">
                  Open Source Contributor | Liquid Galaxy Project
                </strong>
                <span className="text-xs font-mono-label text-[#52514E]">May 2026 – Aug 2026</span>
              </div>
              <ul className="list-disc list-inside text-sm text-[#333333] mt-2 space-y-1 leading-relaxed">
                <li>
                  Architected LG RPG (The Shattered Banners), an immersive multi-screen 2D RPG inspired by Zelda,
                  optimized for panoramic video walls using a Master/Slave network configuration.
                </li>
                <li>
                  Implemented execution tracing and sequential process flows to ensure transparency in
                  agent reasoning and decision-making pipelines.
                </li>
              </ul>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-mono-label uppercase text-[#111111] font-semibold border-b border-[#111111] pb-1.5 mb-2.5">
              PROJECTS
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex flex-wrap items-center justify-between">
                  <span>
                    <strong className="text-[#111111]">Multi-Agent AI Research Swarm</strong>{' '}
                    <span className="text-[#52514E]">| Python, CrewAI, Ollama, Gemma</span>
                  </span>
                  <a
                    href="https://github.com/dev-KartikSharma/AI-Research-Agent"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs underline flex items-center gap-1"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside text-[#333333] mt-1 space-y-1">
                  <li>
                    Built a multi-agent system using CrewAI to automate deep-dive research workflows,
                    significantly reducing manual overhead by running the Gemma model locally via
                    Ollama.
                  </li>
                  <li>
                    Engineered a deterministic pipeline to orchestrate AI agents, ensuring robust data
                    aggregation and highly accurate localized research outputs.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between">
                  <span>
                    <strong className="text-[#111111]">Text Classification API</strong>{' '}
                    <span className="text-[#52514E]">
                      | Python, FastAPI, Groq (Llama 3), Pydantic, Vercel
                    </span>
                  </span>
                  <a
                    href="https://github.com/dev-KartikSharma/textClassifierAPI"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs underline flex items-center gap-1"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside text-[#333333] mt-1 space-y-1">
                  <li>
                    Architected a high-performance REST API using FastAPI and Groq&apos;s Llama 3 to
                    dynamically classify text payloads into 6 distinct semantic categories.
                  </li>
                  <li>
                    Optimized API latency and reduced LLM inference costs by implementing SHA-256
                    in-memory caching, alongside strict Pydantic payload validation and slowapi
                    rate-limiting.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between">
                  <span>
                    <strong className="text-[#111111]">CrowdFix Web App</strong>{' '}
                    <span className="text-[#52514E]">
                      | ReactJS, Python, Firebase | Smart India Hackathon
                    </span>
                  </span>
                  <a
                    href="https://github.com/dev-KartikSharma/CrowdFix"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs underline flex items-center gap-1"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside text-[#333333] mt-1 space-y-1">
                  <li>
                    Led a team of 6 to develop a crowdsourced platform for reporting and tracking
                    community issues, featuring a built-in upvoting system to prioritize high-impact
                    problems.
                  </li>
                  <li>
                    Implemented robust logging and error handling to ensure system stability against
                    API and network failures.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between">
                  <span>
                    <strong className="text-[#111111]">Crypto Trading Bot</strong>{' '}
                    <span className="text-[#52514E]">| Python, Binance REST API</span>
                  </span>
                  <a
                    href="https://github.com/dev-KartikSharma/TradingBot"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs underline flex items-center gap-1"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside text-[#333333] mt-1 space-y-1">
                  <li>
                    Developed a CLI application to automate cryptocurrency futures trading on the
                    Binance Testnet, enabling strategy backtesting without financial risk.
                  </li>
                  <li>
                    Implemented comprehensive logging for all API requests and responses, along with
                    error handling to prevent crashes from API or user input errors.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
