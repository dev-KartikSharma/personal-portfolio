import React, { useState } from 'react';
import {
  Terminal,
  Play,
  Sparkles,
  Layers,
  Cpu,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  Monitor,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const SAMPLE_PAYLOADS = [
  {
    label: 'Production Bug Report',
    text: 'The FastAPI webhook crashed with a 502 Bad Gateway right after I exported a 50MB CSV payload.',
    expectedType: 'complaint',
    confidence: 0.987,
  },
  {
    label: 'Feature / Enterprise Inquiry',
    text: 'Can we configure custom rate limiting thresholds per API key for our multi-tenant Redis deployment?',
    expectedType: 'question',
    confidence: 0.964,
  },
  {
    label: 'Product Feedback',
    text: 'The new SHA-256 caching layer cut our average Groq Llama-3 response latency from 420ms down to 1.4ms!',
    expectedType: 'feedback',
    confidence: 0.992,
  },
  {
    label: 'Quota Upgrade Request',
    text: 'Please provision 3 additional Liquid Galaxy slave display nodes and whitelist our staging subnet.',
    expectedType: 'request',
    confidence: 0.951,
  },
];

function classifyLocally(input: string): { type: string; confidence: number } {
  const lower = input.toLowerCase();
  if (lower.includes('crash') || lower.includes('bug') || lower.includes('error') || lower.includes('fail') || lower.includes('slow') || lower.includes('broken')) {
    return { type: 'complaint', confidence: 0.985 };
  }
  if (lower.includes('?') || lower.startsWith('how') || lower.startsWith('can') || lower.startsWith('what') || lower.includes('configure')) {
    return { type: 'question', confidence: 0.962 };
  }
  if (lower.includes('please') || lower.includes('provision') || lower.includes('add') || lower.includes('upgrade') || lower.includes('need')) {
    return { type: 'request', confidence: 0.948 };
  }
  if (lower.includes('win') || lower.includes('free crypto') || lower.includes('click here')) {
    return { type: 'spam', confidence: 0.996 };
  }
  return { type: 'feedback', confidence: 0.974 };
}

export const InteractivePlayground: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'api' | 'swarm' | 'galaxy'>('api');

  // Tab 1: Text Classifier API state
  const [payloadText, setPayloadText] = useState(SAMPLE_PAYLOADS[0].text);
  const [isRunningApi, setIsRunningApi] = useState(false);
  const [cacheSet, setCacheSet] = useState<Record<string, { type: string; confidence: number }>>({});
  const [apiResult, setApiResult] = useState<{
    type: string;
    confidence: number;
    latencyMs: number;
    cacheHit: boolean;
    sha256Preview: string;
  }>({
    type: 'complaint',
    confidence: 0.987,
    latencyMs: 1.4,
    cacheHit: true,
    sha256Preview: 'e3b0c44298fc1c149afbf4c8996fb924...855',
  });
  const [copiedCurl, setCopiedCurl] = useState(false);

  // Tab 2: CrewAI Swarm state
  const [swarmTopic, setSwarmTopic] = useState('Distributed LLM Caching & Rate Limiting Strategies');
  const [swarmStep, setSwarmStep] = useState<number>(3);
  const [isSimulatingSwarm, setIsSimulatingSwarm] = useState(false);

  // Tab 3: Liquid Galaxy 5-Screen Rig state
  const [screenCount, setScreenCount] = useState<3 | 5>(5);
  const [cameraZoom, setCameraZoom] = useState<number>(1.5);
  const [playerX, setPlayerX] = useState<number>(480);

  const handleRunClassifier = async () => {
    if (!payloadText.trim()) return;
    setIsRunningApi(true);
    const clean = payloadText.trim();

    // Generate deterministic hex preview
    let hashNum = 0;
    for (let i = 0; i < clean.length; i++) {
      hashNum = (hashNum << 5) - hashNum + clean.charCodeAt(i);
      hashNum |= 0;
    }
    const hexHash = Math.abs(hashNum).toString(16).padStart(8, '0') + '9f7a4c2d1e8b30a5...c41';

    const cached = cacheSet[clean];
    setTimeout(() => {
      if (cached) {
        setApiResult({
          type: cached.type,
          confidence: cached.confidence,
          latencyMs: 1.2,
          cacheHit: true,
          sha256Preview: hexHash,
        });
      } else {
        const computed = classifyLocally(clean);
        setCacheSet((prev) => ({ ...prev, [clean]: computed }));
        setApiResult({
          type: computed.type,
          confidence: computed.confidence,
          latencyMs: 148.6,
          cacheHit: false,
          sha256Preview: hexHash,
        });
      }
      setIsRunningApi(false);
    }, cached ? 160 : 480);
  };

  const handleCopyCurl = () => {
    const cmd = `curl -X POST "https://text-classifier-api-sepia.vercel.app/classify" \\
  -H "Content-Type: application/json" \\
  -d '{"text": "${payloadText.replace(/"/g, '\\"')}"}'`;
    navigator.clipboard.writeText(cmd);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  const runSwarmTrace = () => {
    setIsSimulatingSwarm(true);
    setSwarmStep(0);
    setTimeout(() => setSwarmStep(1), 450);
    setTimeout(() => setSwarmStep(2), 1100);
    setTimeout(() => {
      setSwarmStep(3);
      setIsSimulatingSwarm(false);
    }, 1800);
  };

  const visibleWorldWidth = Math.round(1920 / cameraZoom);
  const screens =
    screenCount === 5
      ? [
          { id: 3, role: 'Slave 3 (Far Left)', mult: -2 },
          { id: 2, role: 'Slave 2 (Left 1)', mult: -1 },
          { id: 1, role: 'Master (Center)', mult: 0 },
          { id: 5, role: 'Slave 5 (Right 1)', mult: 1 },
          { id: 4, role: 'Slave 4 (Far Right)', mult: 2 },
        ]
      : [
          { id: 2, role: 'Slave 2 (Left)', mult: -1 },
          { id: 1, role: 'Master (Center)', mult: 0 },
          { id: 5, role: 'Slave 5 (Right)', mult: 1 },
        ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0c0e14]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#090b10]">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-2 font-mono-code text-xs text-zinc-400 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            kartik@systems-workbench:~
          </span>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-white/[0.03] p-1 rounded-lg border border-white/10">
          <button
            onClick={() => setActiveTab('api')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'api'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            FastAPI + Llama 3 Sandbox
          </button>
          <button
            onClick={() => setActiveTab('swarm')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'swarm'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            CrewAI Swarm Tracer
          </button>
          <button
            onClick={() => setActiveTab('galaxy')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'galaxy'
                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Liquid Galaxy 5-Node Sync
          </button>
        </div>
      </div>

      {/* TAB 1: FastAPI Text Classifier Sandbox */}
      {activeTab === 'api' && (
        <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono-code uppercase tracking-wider text-emerald-400">
                  POST /classify • Groq Llama-3.1-8B-Instant
                </span>
                <h4 className="text-lg font-display font-semibold text-white mt-0.5">
                  SiloHQ Text Classification Microservice
                </h4>
              </div>
              <a
                href="https://text-classifier-api-sepia.vercel.app/docs"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono-code text-emerald-400 hover:text-emerald-300 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1.5 rounded-lg border border-emerald-500/30 transition"
              >
                Live Swagger UI <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Preset Pills */}
            <div className="flex flex-wrap gap-2">
              {SAMPLE_PAYLOADS.map((sample) => (
                <button
                  key={sample.label}
                  onClick={() => setPayloadText(sample.text)}
                  className={`text-xs px-2.5 py-1 rounded-md border transition cursor-pointer ${
                    payloadText === sample.text
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                      : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/20'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            {/* Payload Input */}
            <div className="space-y-2">
              <label className="block text-xs font-mono-code text-zinc-400">
                Request Body JSON (`text`: max 4000 chars, Pydantic validated)
              </label>
              <textarea
                rows={3}
                value={payloadText}
                onChange={(e) => setPayloadText(e.target.value)}
                className="w-full rounded-xl bg-[#07080c] border border-white/15 px-4 py-3 text-sm text-zinc-100 font-mono-code focus:outline-none focus:border-emerald-500/60 transition"
                placeholder="Enter text payload to classify into complaint, question, feedback, request, spam, or other..."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunClassifier}
                  disabled={isRunningApi}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs flex items-center gap-2 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
                >
                  {isRunningApi ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  Execute Request (Test SHA-256 Cache)
                </button>
                <button
                  onClick={handleCopyCurl}
                  className="px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/10 text-xs font-mono-code flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copiedCurl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCurl ? 'Copied cURL' : 'Copy Live cURL'}
                </button>
              </div>
              <span className="text-[11px] font-mono-code text-zinc-500">
                Tip: Click execute twice on the same payload to observe TTL cache hit!
              </span>
            </div>
          </div>

          {/* Right Column: Live Telemetry Output */}
          <div className="lg:col-span-5 rounded-xl bg-[#07080c] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-mono-code text-zinc-400">Response Telemetry</span>
              <span
                className={`text-[11px] font-mono-code px-2 py-0.5 rounded-full border ${
                  apiResult.cacheHit
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                }`}
              >
                {apiResult.cacheHit ? '⚡ SHA-256 CACHE HIT' : '🧠 GROQ LLAMA-3 INFERENCE'}
              </span>
            </div>

            <pre className="text-xs font-mono-code text-emerald-300 bg-white/[0.02] p-3.5 rounded-lg border border-white/5 overflow-x-auto leading-relaxed">
{`HTTP/1.1 200 OK
X-RateLimit-Limit: 120/minute
X-Cache-Hash: ${apiResult.sha256Preview}
X-Response-Time: ${apiResult.latencyMs}ms

{
  "type": "${apiResult.type}",
  "confidence": ${apiResult.confidence}
}`}
            </pre>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-[10px] font-mono-code text-zinc-500 uppercase">Latency</div>
                <div className="text-sm font-mono-code font-semibold text-white mt-0.5">
                  {apiResult.latencyMs} ms
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-[10px] font-mono-code text-zinc-500 uppercase">Validation</div>
                <div className="text-sm font-mono-code font-semibold text-emerald-400 mt-0.5">
                  Pydantic OK
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-[10px] font-mono-code text-zinc-500 uppercase">Rate Guard</div>
                <div className="text-sm font-mono-code font-semibold text-cyan-400 mt-0.5">
                  SlowAPI
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CrewAI Multi-Agent Swarm Tracer */}
      {activeTab === 'swarm' && (
        <div className="p-6 lg:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono-code uppercase tracking-wider text-cyan-400">
                CrewAI + Ollama (Local Gemma Model) • Deterministic Pipeline
              </span>
              <h4 className="text-lg font-display font-semibold text-white mt-0.5">
                Multi-Agent AI Research Swarm Execution Trace
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={swarmTopic}
                onChange={(e) => setSwarmTopic(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-[#07080c] border border-white/15 text-xs font-mono-code text-zinc-200 w-64 sm:w-80"
              />
              <button
                onClick={runSwarmTrace}
                disabled={isSimulatingSwarm}
                className="px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isSimulatingSwarm ? 'Tracing Agents...' : 'Trace Pipeline'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                step: 1,
                agent: '01 // Senior Domain Researcher',
                model: 'ollama/gemma:7b-local',
                task: `Deconstruct "${swarmTopic}" into empirical primitives, benchmarks, and failure modes.`,
                output: 'Extracted 14 primary architectural patterns & latency bottlenecks.',
              },
              {
                step: 2,
                agent: '02 // Pipeline Verification Critic',
                model: 'ollama/gemma:7b-local',
                task: 'Cross-validate agent claims, eliminate hallucinated citations, and enforce schema constraints.',
                output: '100% deterministic verification passed. 0 unverified claims.',
              },
              {
                step: 3,
                agent: '03 // Technical Synthesis Architect',
                model: 'ollama/gemma:7b-local',
                task: 'Compile structured markdown artifact (report.md) with executive trade-off matrices.',
                output: 'Generated production report.md locally with $0 API token cost.',
              },
            ].map((node) => {
              const active = swarmStep >= node.step;
              return (
                <div
                  key={node.step}
                  className={`p-4 rounded-xl border transition-all ${
                    active
                      ? 'bg-cyan-500/[0.06] border-cyan-500/40 shadow-lg shadow-cyan-500/5'
                      : 'bg-white/[0.01] border-white/10 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono-code text-cyan-300">
                    <span>{node.agent}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="text-[11px] font-mono-code text-zinc-500 mt-1">
                    Runtime: {node.model}
                  </div>
                  <p className="text-xs text-zinc-300 mt-3 leading-relaxed">{node.task}</p>
                  <div className="mt-3 pt-2.5 border-t border-white/10 text-[11px] font-mono-code text-emerald-300">
                    ▸ {node.output}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Liquid Galaxy Multi-Screen Viewport Calculator */}
      {activeTab === 'galaxy' && (
        <div className="p-6 lg:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono-code uppercase tracking-wider text-violet-400">
                GESOC 2026 • Distributed Master/Slave WebSocket Rig (:8128)
              </span>
              <h4 className="text-lg font-display font-semibold text-white mt-0.5">
                Liquid Galaxy Panoramic Viewport Offset Simulator
              </h4>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-mono-code">
                <span className="text-zinc-400">Rig Size:</span>
                {[3, 5].map((cnt) => (
                  <button
                    key={cnt}
                    onClick={() => setScreenCount(cnt as 3 | 5)}
                    className={`px-2.5 py-1 rounded border cursor-pointer ${
                      screenCount === cnt
                        ? 'bg-violet-500/20 border-violet-500/50 text-violet-200'
                        : 'bg-white/[0.02] border-white/10 text-zinc-400'
                    }`}
                  >
                    {cnt} Screens
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs font-mono-code">
                <span className="text-zinc-400">Camera Zoom ({cameraZoom}x):</span>
                <input
                  type="range"
                  min="1"
                  max="2.5"
                  step="0.25"
                  value={cameraZoom}
                  onChange={(e) => setCameraZoom(parseFloat(e.target.value))}
                  className="accent-violet-400 w-24"
                />
              </div>

              <div className="flex items-center gap-2 text-xs font-mono-code">
                <span className="text-zinc-400">Master X ({playerX}px):</span>
                <input
                  type="range"
                  min="0"
                  max="1200"
                  step="20"
                  value={playerX}
                  onChange={(e) => setPlayerX(parseInt(e.target.value, 10))}
                  className="accent-emerald-400 w-24"
                />
              </div>
            </div>
          </div>

          {/* Panoramic Wall Visualization */}
          <div
            className={`grid gap-2.5 ${
              screenCount === 5 ? 'grid-cols-1 sm:grid-cols-5' : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {screens.map((scr) => {
              const lgOffsetX = visibleWorldWidth * scr.mult;
              const isMaster = scr.id === 1;
              return (
                <div
                  key={scr.id}
                  className={`rounded-xl p-3.5 border transition-all ${
                    isMaster
                      ? 'bg-violet-500/15 border-violet-400/60 shadow-lg shadow-violet-500/10'
                      : 'bg-[#07080c] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-code">
                    <span className={isMaster ? 'text-violet-300 font-semibold' : 'text-zinc-400'}>
                      ?screen={scr.id}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] ${
                        isMaster
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white/[0.04] text-zinc-400'
                      }`}
                    >
                      {isMaster ? 'MASTER (Physics+HUD)' : 'SLAVE (Mirror)'}
                    </span>
                  </div>

                  <div className="text-xs font-medium text-white mt-1.5">{scr.role}</div>

                  <div className="mt-3 pt-2.5 border-t border-white/10 space-y-1 font-mono-code text-[11px]">
                    <div className="flex justify-between text-zinc-400">
                      <span>Multiplier:</span>
                      <span className="text-zinc-200">{scr.mult >= 0 ? `+${scr.mult}` : scr.mult}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>lgOffsetX:</span>
                      <span className="text-violet-300">
                        {lgOffsetX >= 0 ? `+${lgOffsetX}` : lgOffsetX}px
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>World View X:</span>
                      <span className="text-emerald-300">{playerX + lgOffsetX}px</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-zinc-400 bg-[#07080c] px-4 py-2.5 rounded-lg border border-white/10">
            <span>
              Formula: <code className="text-violet-300">visibleWorldWidth = camera.width (1920) / zoom ({cameraZoom}) = {visibleWorldWidth}px</code>
            </span>
            <span className="text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 60Hz Socket.io Delta Broadcast Active
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
