import { createFileRoute } from "@tanstack/react-router";
import raedPhoto from "@/assets/raed.jpg";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Bot,
  Brain,
  Cloud,
  Database,
  Download,
  Eye,
  Sparkles,
  GraduationCap,
  Briefcase,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const projects = [
  {
    title: "Music Architect AI — Agentic Generative Music Platform",
    tag: "Agentic AI · Cloud · GenAI",
    description:
      "Multi-step AI workflow orchestrated by AWS Step Functions (prompt planning, retrieval, music generation, cover art, finalization), each step a Lambda with retries and error handling. Fine-tuned Qwen 2.5 7B with LoRA (Unsloth) to plan song structure, published on Hugging Face with an automatic fallback path. A RAG step (ChromaDB) grounds generation in music theory and cultural metadata, behind a Next.js app with credits and sign-in.",
    stack: [
      "AWS Step Functions",
      "Lambda",
      "SageMaker",
      "S3",
      "Qwen 2.5 + LoRA",
      "ACE-Step 1.5",
      "SDXL Turbo",
      "ChromaDB",
      "FastAPI",
      "Next.js",
      "Docker",
    ],
  },
  {
    title: "AI Debugging Agent",
    tag: "Agentic AI · In progress",
    description:
      "LangGraph agent (ReAct loop) that takes a bug report, plans an investigation, reads logs and code, and proposes a root cause with evidence. Tool calling through MCP (log search, Git history, issue tracker) with a command allowlist and human approval before risky actions, plus an evaluation set (retrieval metrics, LLM-as-judge) and guardrails against prompt injection.",
    stack: ["Python", "LangGraph", "Ollama", "MCP", "FastAPI", "ChromaDB", "pytest"],
  },
  {
    title: "Computer Vision Systems",
    tag: "Computer Vision · Security",
    description:
      "Face recognition access control that matches a face against a database to open an automated door, and intrusion detection in a user-defined video zone (MOG2 background subtraction, contour detection) with live alerts.",
    stack: ["Python", "OpenCV", "Tkinter"],
  },
  {
    title: "Spam Detection Web Application",
    tag: "ML · NLP",
    description:
      "Trained and evaluated a text classification model and served it in a web app that analyses emails in real time.",
    stack: ["Python", "scikit-learn", "Flask"],
  },
  {
    title: "Bank Marketing Campaign Analysis",
    tag: "Big Data",
    description:
      "Analysed a bank's marketing campaign data on a Spark + HDFS cluster running in Docker to find what drives customer subscription.",
    stack: ["Apache Spark", "HDFS", "Docker"],
  },
];

const skills = [
  {
    icon: Bot,
    title: "Agentic AI",
    items: [
      "AI agents",
      "LangGraph",
      "LangChain",
      "Tool / function calling",
      "Workflow orchestration (Step Functions, n8n)",
      "Prompt engineering",
      "Fallback & retry logic",
    ],
  },
  {
    icon: Brain,
    title: "LLMs & RAG",
    items: [
      "Local LLMs (Ollama, Llama, Qwen)",
      "LoRA fine-tuning (Unsloth, Hugging Face)",
      "RAG & embeddings",
      "Vector search (ChromaDB)",
      "LLM APIs",
    ],
  },
  {
    icon: Sparkles,
    title: "Generative AI",
    items: ["Qwen 2.5", "ACE-Step 1.5", "SDXL Turbo", "Stable Diffusion", "GANs", "VAEs"],
  },
  {
    icon: Eye,
    title: "Machine Learning & Vision",
    items: [
      "scikit-learn",
      "TensorFlow",
      "NLP & text classification",
      "OpenCV",
      "Segmentation (U-Net, DeepLabV3+)",
      "CNNs",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud, Backend & DevOps",
    items: [
      "Python",
      "FastAPI",
      "REST APIs & WebSocket",
      "Spring Boot",
      "Docker",
      "AWS (Lambda, Step Functions, SageMaker, S3, Boto3)",
      "Git, GitLab, Jira",
    ],
  },
  {
    icon: Database,
    title: "Frontend & Data",
    items: [
      "React",
      "TypeScript",
      "Next.js",
      "Angular",
      "PostgreSQL, MySQL",
      "Spark, HDFS",
      "Power BI, Grafana",
    ],
  },
];

const learning = [
  "MCP",
  "LLM evaluation (RAGAS)",
  "Guardrails",
  "Multi-agent orchestration (LangGraph supervisor)",
  "Redis",
  "Elasticsearch",
];

const timeline = [
  {
    kind: "experience",
    date: "08/2026 — 09/2026",
    title: "Machine Learning Intern",
    org: "TELNET Group · Tunis",
    details:
      "Device-free presence detection from Wi-Fi RSSI on ESP32-C6: auto-calibration, feature extraction and a Random Forest classifier with vote smoothing, with real-time telemetry streamed to Grafana Cloud.",
  },
  {
    kind: "experience",
    date: "07/2026",
    title: "AI & Full-Stack Engineering Intern",
    org: "Leoni Group · Sousse",
    details:
      "On-premise AI assistant for incident diagnosis (RAG, Ollama, FastAPI) that reads live server monitoring data and proposes fixes, plus a server room monitoring platform (Angular 18, WebSocket/STOMP, Spring Boot, JWT).",
  },
  {
    kind: "education",
    date: "2024 — 2027",
    title: "Engineering Degree in Computer Science, AI specialisation (5th year)",
    org: "EPI International Multidisciplinary School",
  },
  {
    kind: "education",
    date: "2023 — 2024",
    title: "Research Master's (1st year), Embedded Electronic Systems",
    org: "ISSAT Sousse",
  },
  {
    kind: "experience",
    date: "02/2023 — 05/2023",
    title: "Computer Vision Intern",
    org: "Techno-Soft Solution · Monastir",
    details:
      "Speed-limit sign detection and lane tracking for an autonomous car prototype (Python, OpenCV, TensorFlow).",
  },
  {
    kind: "education",
    date: "2022 — 2023",
    title: "Bachelor's Degree in Industrial Computing and Automation",
    org: "ISSAT Mahdia",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-bold tracking-tight">
            <span className="text-primary">raed</span>
            <span className="text-muted-foreground">.dev</span>
          </a>
          <div className="hidden gap-8 md:flex">
            {[
              ["About", "#about"],
              ["Projects", "#projects"],
              ["Skills", "#skills"],
              ["Journey", "#journey"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Let's talk
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        {/* HERO */}
        <section className="relative grid gap-12 py-24 md:grid-cols-[1.4fr_1fr] md:py-32">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-70"
            style={{ background: "var(--gradient-radial)" }}
          />
          <div className="flex flex-col justify-center">
            <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-primary" />
              Available for opportunities
            </p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Building <span className="text-primary">intelligent</span> systems
              <br />
              with code & AI.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              I'm{" "}
              <span className="text-foreground font-medium">Raed Belkacem</span>, a final-year AI
              engineering student. I build LLM applications and multi-step agentic workflows end to
              end — from on-premise RAG assistants to orchestrated generative AI pipelines on AWS.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
              >
                View projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary/40"
              >
                <Mail className="h-4 w-4" /> Contact me
              </a>
              <a
                href="/raed-belkacem-cv.pdf"
                download="Raed-Belkacem-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 font-mono text-sm text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>
            <div className="mt-10 flex gap-5 text-muted-foreground">
              <a href="https://github.com/raedbelkacem" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/belkacem-raed/" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:raedbelkacem.ia@gmail.com" className="transition-colors hover:text-primary" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              className="absolute inset-8 rounded-full opacity-40 blur-3xl"
              style={{ background: "var(--gradient-primary)" }}
            />
            <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-[var(--shadow-card)]">
              <div className="h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-muted">
                <img
                  src={raedPhoto}
                  alt="Portrait of Raed Belkacem"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card px-4 py-3 font-mono text-xs shadow-[var(--shadow-card)]">
                <div className="text-muted-foreground">status</div>
                <div className="flex items-center gap-2 text-primary">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                  online & coding
                </div>
              </div>
              <div className="absolute -top-4 -right-4 rounded-2xl border border-border bg-card px-4 py-3 font-mono text-xs shadow-[var(--shadow-card)]">
                <div className="text-muted-foreground">focus</div>
                <div className="text-foreground">Agentic AI · RAG · GenAI</div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE STATS */}
        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {[
            ["5", "Featured projects"],
            ["3", "Industry internships"],
            ["3", "Languages"],
            ["∞", "Curiosity"],
          ].map(([k, v]) => (
            <div key={v} className="bg-card px-6 py-8">
              <div className="font-mono text-3xl font-bold text-primary">{k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-24 py-28">
          <SectionHeader index="01" title="About" subtitle="Who I am" />
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            <div className="md:col-span-2 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Final-year AI engineering student who builds LLM applications and multi-step AI
                workflows end to end: an on-premise RAG assistant for incident diagnosis at Leoni,
                an orchestrated generative AI pipeline on AWS (Step Functions, SageMaker, Lambda),
                and a real-time ML system at TELNET.
              </p>
              <p>
                I work with LangGraph, LangChain and n8n for agent workflows and tool calling, and
                I'm currently looking for a 2027 PFE internship in agentic AI.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 font-mono text-sm">
              <div className="mb-4 flex items-center gap-2 text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-chart-4/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                <span className="ml-2 text-xs">~/raed/profile.json</span>
              </div>
              <pre className="whitespace-pre-wrap text-xs leading-6 text-foreground/90">
{`{
  "role": "AI Engineer",
  "location": "Tunis, Tunisia",
  "focus": ["Agentic AI", "LLMs & RAG", "GenAI"],
  "learning": ["MCP", "RAGAS", "multi-agent"],
  "languages": ["Arabic", "French", "English"],
  "open_to": "2027 PFE internship"
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-24 py-16">
          <SectionHeader index="02" title="Projects" subtitle="Selected work" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)] ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">
                    {p.tag}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-primary group-hover:rotate-45" />
                </div>
                <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24 py-28">
          <SectionHeader index="03" title="Skills" subtitle="Tools of the trade" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ icon: Icon, title, items }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="inline-flex rounded-xl border border-primary/30 bg-primary/10 p-2.5 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-primary">
              Currently learning
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {learning.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="scroll-mt-24 py-16">
          <SectionHeader index="04" title="Journey" subtitle="Education & experience" />
          <ol className="mt-10 space-y-4">
            {timeline.map((t) => (
              <li
                key={t.title}
                className="group relative grid gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 md:grid-cols-[180px_1fr_auto] md:items-center"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-primary">
                  {t.date}
                </div>
                <div>
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.org}</p>
                  {t.details && (
                    <p className="mt-2 text-sm text-muted-foreground/90">{t.details}</p>
                  )}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground md:justify-self-end">
                  {t.kind === "education" ? (
                    <GraduationCap className="h-3.5 w-3.5" />
                  ) : (
                    <Briefcase className="h-3.5 w-3.5" />
                  )}
                  {t.kind}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Involvement
            </div>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
              <p>· IEEE CIS (Computational Intelligence Society) — Webmaster & Media Manager</p>
              <p>· IEEE RAS (Robotics and Automation Society) — Member</p>
              <p>· JCI – Junior Chamber International — Media Manager · 2025</p>
              <p>
                · AI content creator — short videos explaining AI in Tunisian Arabic (Instagram,
                TikTok, YouTube Shorts, LinkedIn)
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 py-28">
          <div
            className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-16"
            style={{ backgroundImage: "var(--gradient-radial)" }}
          >
            <SectionHeader index="05" title="Contact" subtitle="Let's build something" />
            <h2 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
              Have a project in mind? <span className="text-primary">Let's talk.</span>
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              I'm open to internships, freelance collaborations and full-time opportunities in AI
              and software engineering.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <ContactCard icon={Mail} label="Email" value="raedbelkacem.ia@gmail.com" href="mailto:raedbelkacem.ia@gmail.com" />
              <ContactCard icon={Phone} label="Phone" value="+216 54 423 691" href="tel:+21654423691" />
              <ContactCard icon={MapPin} label="Based in" value="Tunis, Tunisia" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 md:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Raed Belkacem — Crafted with care.
          </p>
          <div className="flex gap-4 text-muted-foreground">
            <a href="https://github.com/raedbelkacem" target="_blank" rel="noreferrer" className="hover:text-primary" aria-label="GitHub"><Github className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/in/belkacem-raed/" target="_blank" rel="noreferrer" className="hover:text-primary" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
            <a href="mailto:raedbelkacem.ia@gmail.com" className="hover:text-primary" aria-label="Email"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-border pb-4">
      <div>
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {index} — {subtitle}
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      </div>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-background/50 p-5 transition-colors hover:border-primary/40">
      <div className="rounded-xl border border-primary/30 bg-primary/10 p-2.5 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}
