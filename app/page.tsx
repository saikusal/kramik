import Link from "next/link";
import { useId } from "react";
import { ArrowRight, Play, ShieldCheck, Captions, Server, Globe, Mic, Eye, Brain, Sparkles, Tv, Film, MonitorPlay } from "lucide-react";

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <ProductCensorship />
      <ProductSubtitle />
      <HowItWorks />
      <Stats />
      <Architecture />
      <UseCases />
      <CTA />
      <Footer />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Nav
// ---------------------------------------------------------------------------
function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/85 backdrop-blur-xl">
      <div className="container-wide flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <KramikIcon size={36} />
          <div className="flex items-center gap-3">
            <div className="h-6 w-px bg-ink/15" />
            <span className="text-xl font-black text-ink" style={{ letterSpacing: "-0.5px" }}>kramik</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          <a href="#censorship" className="nav-link">Live Censorship</a>
          <a href="#subtitle" className="nav-link">Subtitle Studio</a>
          <a href="#how" className="nav-link">How it works</a>
          <a href="#architecture" className="nav-link">Architecture</a>
        </nav>
      </div>
    </header>
  );
}

function KramikIcon({ size = 40 }: { size?: number }) {
  const uid = useId();
  const gradId = `kGrad-${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg" aria-label="Kramik">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#c2410c" />
          <stop offset="55%"  stopColor="#ea580c" />
          <stop offset="100%" stopColor="#fb923c" />
        </linearGradient>
      </defs>
      <line x1="13" y1="7"  x2="13" y2="49" stroke={`url(#${gradId})`} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 13 28 C 21 28 31 17 44 8"  stroke={`url(#${gradId})`} strokeWidth="6.5" fill="none" strokeLinecap="round" />
      <path d="M 13 28 C 21 28 31 39 44 50" stroke={`url(#${gradId})`} strokeWidth="6.5" fill="none" strokeLinecap="round" />
      <circle cx="26" cy="21" r="4"   fill="#ea580c" />
      <circle cx="26" cy="35" r="4"   fill="#ea580c" />
      <circle cx="44" cy="8"  r="5.5" fill="#fb923c" />
      <circle cx="44" cy="50" r="5.5" fill="#fb923c" />
      <circle cx="13" cy="28" r="3.5" fill="#c2410c" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-sunset-radial pb-32 pt-20 sm:pb-40 sm:pt-28">
      <div className="glow-orb left-[-10%] top-[-15%] h-[36rem] w-[36rem] bg-sunrise/20" />
      <div className="glow-orb right-[-15%] top-[10%] h-[30rem] w-[30rem] bg-coral/10" />
      <div className="container-wide relative">
        <div className="flex items-center gap-2 text-xs">
          <span className="pill"><span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-sunrise" /> Now in production with regional broadcasters</span>
        </div>

        <h1 className="display-1 mt-8 max-w-5xl text-ink">
          Nothing gets through<br />
          <span className="italic text-sunrise-deep">that shouldn&apos;t.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-muted sm:text-xl">
          Real-time live censorship and multilingual subtitle automation for broadcasters who can&apos;t afford a single missed frame. Three independent AI layers — audio, context, and visual — running on your own hardware, never on someone else&apos;s cloud.
        </p>


        {/* Hero product mock */}
        <div className="mt-20 grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
          <HeroPlayer />
          <HeroEvents />
        </div>
      </div>
    </section>
  );
}

function HeroPlayer() {
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10 shadow-deep" style={{ background: "#09010e" }}>

      {/* ── Scene: studio broadcast environment ── */}
      <div className="absolute inset-0">
        {/* Studio set – cool blue/indigo background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/70 via-slate-900/50 to-indigo-950/60" />
        {/* Warm top-centre stage light */}
        <div className="absolute -top-10 left-1/3 w-1/3 h-2/3 bg-amber-500/10 blur-3xl" />
        {/* Right panel light */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-900/20" />
        {/* Desk / surface line */}
        <div className="absolute bottom-[28%] left-0 right-0 h-px bg-white/5" />
        {/* Presenter silhouette */}
        <div className="absolute bottom-[27%] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-gradient-to-b from-amber-800/50 to-amber-900/30" style={{ filter: "blur(2px)" }} />
          <div className="mt-0.5 h-20 w-28 rounded-t-3xl bg-gradient-to-b from-slate-600/40 to-slate-700/20" style={{ filter: "blur(2px)" }} />
        </div>
        {/* Subtle desk lamp glow on right */}
        <div className="absolute bottom-[26%] right-[18%] h-24 w-24 rounded-full bg-amber-400/8 blur-2xl" />
      </div>

      {/* ── Censored face block (pixelated mosaic) ── */}
      <div className="absolute" style={{ top: "18%", left: "40%", width: "20%", height: "28%", borderRadius: "6px", overflow: "hidden" }}>
        <div className="h-full w-full" style={{
          backgroundImage: "repeating-conic-gradient(#334155 0% 25%, #475569 0% 50%) 0 0 / 8px 8px",
          opacity: 0.9,
        }} />
        <div className="absolute inset-x-0 bottom-1 flex justify-center">
          <span className="rounded bg-black/40 px-1.5 py-0.5 text-[7px] font-black uppercase tracking-widest text-white/60">BLUR</span>
        </div>
      </div>

      {/* ── Scan lines ── */}
      <div className="pointer-events-none absolute inset-0" style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 3px)",
      }} />

      {/* ── LIVE badge ── */}
      <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-red-500 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> LIVE
      </div>

      {/* ── Kramik AI badge ── */}
      <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-sunrise/40 bg-black/50 px-3 py-1 text-[10px] font-bold text-sunrise backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sunrise" /> KRAMIK AI
      </div>

      {/* ── Lower-third chyron ── */}
      <div className="absolute bottom-9 left-0 right-0 px-4">
        <div className="flex overflow-hidden rounded-sm shadow-xl">
          <div className="flex items-center bg-sunrise px-3 py-1.5">
            <span className="whitespace-nowrap text-[9px] font-black uppercase tracking-widest text-white">BREAKING</span>
          </div>
          <div className="flex flex-1 items-center overflow-hidden bg-ink/85 px-3 py-1.5 backdrop-blur">
            <span className="whitespace-nowrap text-[10px] text-cream/90">
              00:17–00:18 · profanity detected · audio muted · face blurred
            </span>
          </div>
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div className="absolute inset-x-4 bottom-2.5 flex items-center gap-3">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-sunrise/70">Censored output</span>
        <div className="h-0.5 flex-1 rounded-full bg-white/10">
          <div className="h-0.5 w-1/3 rounded-full bg-sunrise" />
        </div>
        <span className="font-mono text-[9px] tabular-nums text-white/50">00:17 / 02:29</span>
      </div>
    </div>
  );
}

function HeroEvents() {
  const events = [
    { word: "hate speech", time: "00:17.40", action: "MUTE", severity: "HIGH", source: "context AI", why: "Context AI flagged hate speech in segment" },
    { word: "profanity", time: "00:15.04", action: "BLEEP", severity: "HIGH", source: "audio AI", why: "Audio AI detected profanity" },
    { word: "weapons", time: "00:22.10", action: "BLUR", severity: "HIGH", source: "visual AI", why: "Visual AI detected weapon in frame" },
  ];
  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
      <div className="flex items-baseline justify-between">
        <h3 className="font-serif text-xl text-ink">Censorship events</h3>
        <span className="text-[10px] uppercase tracking-wider text-ink-soft">live · updates 4s</span>
      </div>
      <div className="mt-4 space-y-2.5">
        {events.map((e) => (
          <div key={e.time} className="rounded-2xl border border-ink/10 bg-cream/40 p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-medium text-ink">{e.word}</span>
              <span className="font-mono text-xs text-ink-soft">{e.time}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Tag tone={e.action === "MUTE" ? "mute" : e.action === "BLEEP" ? "bleep" : "blur"}>{e.action}</Tag>
              <Tag tone="high">{e.severity}</Tag>
              <Tag tone="ghost">{e.source}</Tag>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{e.why}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tag({ tone, children }: { tone: "mute" | "bleep" | "blur" | "high" | "ghost"; children: React.ReactNode }) {
  const styles: Record<typeof tone, string> = {
    mute: "bg-sunrise/10 text-sunrise-deep",
    bleep: "bg-mint/10 text-mint",
    blur: "bg-purple-500/10 text-purple-700",
    high: "bg-amber-500/10 text-amber-700",
    ghost: "bg-ink/10 text-ink-muted",
  };
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${styles[tone]}`}>{children}</span>;
}

// ---------------------------------------------------------------------------
// Censorship product section (dark cinematic)
// ---------------------------------------------------------------------------
function ProductCensorship() {
  return (
    <section id="censorship" className="relative isolate overflow-hidden bg-deep-night py-24 text-cream sm:py-32">
      <div className="glow-orb right-[-10%] top-[20%] h-[32rem] w-[32rem] bg-sunrise/30" />
      <div className="container-wide relative grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="pill-dark"><ShieldCheck className="h-3 w-3" /> Live Censorship</span>
          <h2 className="display-2 mt-6 text-cream">
            Catch what the<br />
            <span className="italic text-sunrise-soft">delay operator</span> misses.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cream/70">
            A multi-modal AI pipeline that listens, reads, and watches every second of your broadcast. Profanity, hate speech, weapons, drugs, nudity — caught in under 60 seconds, end-to-end. Fail-closed by design.
          </p>
          <ul className="mt-8 space-y-4 text-cream/85">
            {[
              ["Audio", "Listens to every word in real time, catches profanity and coded language"],
              ["Context", "Understands meaning and intent, not just keywords — across 14 harm categories"],
              ["Visual", "Scans every frame for nudity, weapons, and sensitive objects"],
              ["Decision", "All signals ranked by severity — mute · bleep · blur · blackout"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sunrise" />
                <div><span className="font-semibold text-cream">{k}.</span> <span className="text-cream/70">{v}</span></div>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link href="#demo" className="inline-flex items-center gap-2 text-sm font-semibold text-sunrise-soft hover:text-sunrise">
              See it on a real broadcast <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* mocked decision log */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-sunset-gradient opacity-30 blur-3xl" />
          <div className="relative rounded-3xl border border-white/10 bg-deep-night/80 p-6 font-mono text-sm shadow-deep backdrop-blur">
            <div className="mb-4 flex items-center gap-2 text-xs text-cream/40">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-mint" />
              <span className="ml-3">worker · docker compose logs</span>
            </div>
            <Code>
              <Line color="text-cream/50">$ kramik monitor --stream live-feed-01</Line>
              <Line color="text-mint mt-3">DECISION 17.40-17.90s → <span className="text-sunrise font-bold">BLEEP</span> (profanity)</Line>
              <Line color="text-cream/60">  source=audio-ai conf=1.00 severity=high</Line>
              <Line color="text-mint mt-3">DECISION 0.00-30.00s → <span className="text-sunrise font-bold">MUTE</span> (hate speech)</Line>
              <Line color="text-cream/60">  source=context-ai category=hate_speech severity=high</Line>
              <Line color="text-mint mt-3">DECISION 22.10-22.60s → <span className="text-sunrise font-bold">BLUR</span> (weapons)</Line>
              <Line color="text-cream/60">  source=visual-ai detected=weapon conf=0.74</Line>
            </Code>
          </div>
        </div>
      </div>
    </section>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return <div className="space-y-0.5 text-[13px] leading-relaxed">{children}</div>;
}
function Line({ children, color }: { children: React.ReactNode; color?: string }) {
  return <div className={color}>{children}</div>;
}

// ---------------------------------------------------------------------------
// Subtitle Studio
// ---------------------------------------------------------------------------
function ProductSubtitle() {
  return (
    <section id="subtitle" className="bg-cream py-24 sm:py-32">
      <div className="container-wide grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <div className="lg:order-2">
          <span className="pill"><Captions className="h-3 w-3" /> Subtitle Studio</span>
          <h2 className="display-2 mt-6 text-ink">
            Your editors save <br />
            <span className="italic text-sunrise-deep">10 minutes</span> per video.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
            Upload your video, get AI-transcribed subtitles in minutes, then review in a keyboard-driven QC editor your team will actually like. Every correction trains the system — it gets faster and more accurate every week.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              ["English", "Accents, proper nouns, dialects handled"],
              ["Spanish", "Latin American & Castilian variants"],
              ["Hindi", "Devanagari script, code-switching support"],
              ["30+ languages", "Auto-detected, no configuration needed"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-ink/10 bg-white p-4">
                <div className="font-semibold text-ink">{k}</div>
                <div className="mt-1 text-xs text-ink-muted">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="#demo" className="inline-flex items-center gap-2 text-sm font-semibold text-sunrise-deep hover:text-sunrise">
              See the QC editor <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* QC editor mock */}
        <div className="relative lg:order-1">
          <div className="absolute -inset-6 rounded-[2rem] bg-sunset-gradient opacity-15 blur-3xl" />
          <div className="relative grid grid-cols-[1.4fr_1fr] gap-3 rounded-3xl border border-ink/10 bg-white p-4 shadow-deep">
            <div className="flex aspect-video flex-col overflow-hidden rounded-2xl bg-deep-night">
              {/* Drama scene */}
              <div className="relative flex-1 overflow-hidden">
                {/* Indoor warm scene */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-orange-950/70 to-slate-900" />
                {/* Window light shaft from top-right */}
                <div className="absolute top-0 right-1/4 h-full w-1/4 bg-gradient-to-b from-amber-400/12 to-transparent" />
                {/* Soft ambient fill */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
                {/* Two figure silhouettes */}
                <div className="absolute bottom-4 left-[28%] h-14 w-7 rounded-t-full bg-amber-900/35" style={{ filter: "blur(1.5px)" }} />
                <div className="absolute bottom-4 right-[28%] h-11 w-6 rounded-t-full bg-slate-700/40" style={{ filter: "blur(1.5px)" }} />
                {/* Subtitle overlay */}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                  <div className="rounded bg-black/75 px-3 py-1 text-[11px] font-medium tracking-wide text-white/95 backdrop-blur-sm">
                    Seminggu.
                  </div>
                </div>
              </div>
              <div className="border-t border-white/5 p-2.5">
                <div className="flex items-center gap-2 text-[10px] text-cream/60">
                  <Play className="h-3 w-3 fill-cream text-cream" strokeWidth={0} />
                  <span className="flex-1 font-mono">00:17 / 14:32</span>
                </div>
                <div className="mt-2 flex h-3 items-center gap-px">
                  {Array.from({ length: 50 }).map((_, i) => (
                    <div key={i} className="flex-1 rounded-full bg-sunrise/70" style={{ height: `${20 + Math.sin(i / 2) * 80}%`, opacity: 0.4 + (i % 3) * 0.2 }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2 overflow-hidden">
              {[
                { t: "00:09.17 → 00:10.43", c: "itu. Tengok janji temu itu." },
                { t: "00:10.55 → 00:11.63", c: "Mama, mustahil." },
                { t: "00:12.98 → 00:13.98", c: "Seminggu.", active: true },
                { t: "00:14.68 → 00:16.46", c: "Takkanlah…" },
                { t: "00:16.58 → 00:18.58", c: "Ya Allah. Farin keluar pagi tadi." },
              ].map((q) => (
                <div key={q.t} className={`rounded-xl border p-2.5 text-[11px] ${q.active ? "border-sunrise bg-sunrise/10" : "border-ink/10 bg-cream/40"}`}>
                  <div className="font-mono text-[9px] text-ink-soft">{q.t}</div>
                  <div className="mt-1 text-ink">{q.c}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// How it works
// ---------------------------------------------------------------------------
function HowItWorks() {
  const steps = [
    { n: "01", t: "Ingest", d: "Live stream or file upload — works with any broadcast source, any format.", icon: Mic },
    { n: "02", t: "Transcribe", d: "Every word captured with precise timestamps, language detected automatically.", icon: Brain },
    { n: "03", t: "Classify", d: "Audio, context, and visual AI run simultaneously on every segment.", icon: Eye },
    { n: "04", t: "Decide", d: "All signals ranked by severity and merged into a precise, auditable action plan.", icon: Sparkles },
    { n: "05", t: "Deliver", d: "Clean stream output with all actions applied — safe and ready for air.", icon: ShieldCheck },
  ];
  return (
    <section id="how" className="bg-white py-24 sm:py-32">
      <div className="container-wide">
        <div className="max-w-3xl">
          <span className="pill">How it works</span>
          <h2 className="display-2 mt-6 text-ink">
            One pipeline. Five stages.<br />
            <span className="italic text-sunrise-deep">Built to fail safe.</span>
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="card-elevated">
              <span className="font-mono text-sm text-sunrise">{s.n}</span>
              <s.icon className="mt-4 h-7 w-7 text-sunrise" />
              <h3 className="mt-3 font-serif text-xl text-ink">{s.t}</h3>
              <p className="mt-2 text-sm text-ink-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-sm text-ink-soft">
          ~30-second segments, ~60-second end-to-end delay. Each stage is observable, each decision is auditable. If any classifier fails, the affected segment is dropped — the broadcaster never gets fined.
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------
function Stats() {
  const stats = [
    { n: "<60s", l: "End-to-end delay" },
    { n: "100%", l: "Fail-closed on classifier crash" },
    { n: "3", l: "Independent safety classifiers" },
    { n: "0", l: "Frames leave your data center" },
  ];
  return (
    <section className="bg-sunset-gradient py-20 text-white sm:py-24 flex items-center">
      <div className="container-wide w-full">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.n} className="flex flex-col items-center text-center">
              <div className="font-serif text-5xl font-medium tracking-tightest sm:text-6xl">{s.n}</div>
              <div className="mt-2 text-sm uppercase tracking-wider text-white/80">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Architecture
// ---------------------------------------------------------------------------
function Architecture() {
  const tiles = [
    ["Ingest", "Live Stream Input", "RTMP / SRT / HLS / file upload"],
    ["Workers", "Task Queue", "Async GPU pipeline"],
    ["ASR", "Speech-to-Text", "Word-level transcription"],
    ["Context AI", "Safety Classifier", "14 harm categories"],
    ["Visual AI", "Frame Classifier", "NSFW + object detection"],
    ["Encoder", "Video Processing", "Hardware-accelerated re-encode"],
    ["Output", "HLS Delivery", "Low-latency stream origin"],
    ["UI", "Operator Portal", "Review, audit, manage"],
    ["DB", "Audit Logs", "Every decision, stored"],
    ["GPU", "Self-hosted", "Your hardware, your data"],
  ];
  return (
    <section id="architecture" className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        <div className="max-w-3xl">
          <span className="pill"><Server className="h-3 w-3" /> For your engineers</span>
          <h2 className="display-2 mt-6 text-ink">
            Self-hosted, modular,<br />
            <span className="italic text-sunrise-deep">production-grade.</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-ink-muted">
            Docker Compose on a single GPU instance. Standard observability hooks. Same open-source models, same protocols you already know — composed into one operations-ready box.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tiles.map(([label, name, sub]) => (
            <div key={label} className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="text-[10px] uppercase tracking-wider text-ink-soft">{label}</div>
              <div className="mt-1 font-semibold text-ink">{name}</div>
              <div className="text-xs text-ink-muted">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Use cases
// ---------------------------------------------------------------------------
function UseCases() {
  const cases = [
    { icon: Tv, title: "News broadcasters", body: "Censor live news in real-time. Compliance log for every decision. Audit-ready at the press of a button." },
    { icon: Film, title: "Drama & VOD producers", body: "Multilingual subtitles at scale. Editors approve faster every week as the glossary grows from their own corrections." },
    { icon: MonitorPlay, title: "OTT platforms", body: "Add multilingual subtitles + safety filters to your catalogue without building infrastructure." },
  ];
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-wide">
        <div className="max-w-3xl">
          <span className="pill">Use cases</span>
          <h2 className="display-2 mt-6 text-ink">
            Used by teams who can&apos;t<br />
            <span className="italic text-sunrise-deep">afford to be wrong on air.</span>
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <div key={c.title} className="card-elevated">
              <c.icon className="h-8 w-8 text-sunrise" />
              <h3 className="mt-5 font-serif text-2xl text-ink">{c.title}</h3>
              <p className="mt-3 text-ink-muted">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// CTA
// ---------------------------------------------------------------------------
function CTA() {
  return (
    <section id="demo" className="relative isolate overflow-hidden bg-deep-night py-24 text-cream sm:py-32">
      <div className="glow-orb left-[10%] top-[10%] h-[28rem] w-[28rem] bg-sunrise/30" />
      <div className="glow-orb right-[5%] bottom-[10%] h-[30rem] w-[30rem] bg-coral/25" />
      <div className="container-wide relative text-center">
        <span className="pill-dark">Next step</span>
        <h2 className="display-1 mt-8 mx-auto max-w-4xl text-cream">
          Let&apos;s run it on<br />
          <span className="italic text-sunrise-soft">your actual content.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-cream/70">
          A 30-minute soak test on one of your live feeds tells you more than any pitch deck. We provision an ingest URL, you point at it, we walk through every decision the AI made.
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream">
      <div className="container-wide flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <KramikIcon size={32} />
          <div>
            <div className="text-base font-black text-ink" style={{ letterSpacing: "-0.4px" }}>kramik</div>
            <div className="text-xs text-ink-soft">Broadcast-grade AI, self-hosted.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
