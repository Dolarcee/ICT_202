import React, { useEffect, useRef, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const SKILL_GROUPS = [
  {
    tag: "FE",
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS", "Redux"],
  },
  {
    tag: "BE",
    category: "Backend",
    items: ["Node.js", "Express", "Python", "Django", "REST APIs", "GraphQL"],
  },
  {
    tag: "DB",
    category: "Database",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma ORM"],
  },
  {
    tag: "OPS",
    category: "DevOps & Infra",
    items: ["Docker", "AWS", "CI / CD", "Kubernetes", "Nginx", "Git"],
  },
  {
    tag: "QA",
    category: "Testing & QA",
    items: ["Jest", "Cypress", "Testing Library", "Postman"],
  },
];

const PROJECTS = [
  {
    id: "ASM-001",
    title: "NexusCart",
    subtitle: "E-commerce platform",
    status: "DEPLOYED",
    description:
      "Full-featured online storefront with cart, checkout, and order tracking — built to hold up under concurrent inventory updates and live payment processing.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Stripe", "Redis"],
    repo: "#",
    live: "#",
  },
  {
    id: "ASM-002",
    title: "PulseChat",
    subtitle: "Real-time messaging app",
    status: "DEPLOYED",
    description:
      "Socket-based chat with group rooms, typing indicators and read receipts, with WebRTC voice calling layered on top of the messaging core.",
    stack: ["React", "Socket.io", "Node.js", "MongoDB", "WebRTC"],
    repo: "#",
    live: "#",
  },
  {
    id: "ASM-003",
    title: "TaskForge",
    subtitle: "Project management SaaS",
    status: "IN DEV",
    description:
      "Kanban-style task manager with team workspaces and role-based permissions, connected end-to-end by a fully type-safe API layer.",
    stack: ["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL"],
    repo: "#",
    live: "#",
  },
  {
    id: "ASM-004",
    title: "MetricsHub",
    subtitle: "Analytics dashboard",
    status: "DEPLOYED",
    description:
      "Self-hosted dashboard ingesting time-series events and rendering live charts for product and infrastructure metrics.",
    stack: ["React", "D3.js", "Express", "InfluxDB", "Docker"],
    repo: "#",
    live: "#",
  },
  {
    id: "ASM-005",
    title: "FitTrack API",
    subtitle: "Fitness tracking service",
    status: "DEPLOYED",
    description:
      "REST API powering a fitness app — workout logging, progress analytics, and JWT-secured accounts, containerized for one-command deploys.",
    stack: ["Python", "Django", "PostgreSQL", "JWT", "AWS"],
    repo: "#",
    live: "#",
  },
  {
    id: "ASM-006",
    title: "DevBlog CMS",
    subtitle: "Headless blog engine",
    status: "ARCHIVED",
    description:
      "Open-source headless CMS with a GraphQL API, markdown editor and a media pipeline backed by cloud object storage.",
    stack: ["Next.js", "GraphQL", "MongoDB", "AWS S3"],
    repo: "#",
    live: "#",
  },
];

const NAV_LINKS = [
  { id: "components", label: "Components" },
  { id: "assemblies", label: "Assemblies" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* HOOKS                                                               */
/* ------------------------------------------------------------------ */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function scrollToId(id) {
  const node = document.getElementById(id);
  if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ------------------------------------------------------------------ */
/* SMALL PIECES                                                       */
/* ------------------------------------------------------------------ */

function SectionLabel({ index, title }) {
  return (
    <div className="dti-section-label">
      <span className="dti-section-index">SEC. {index}</span>
      <span className="dti-section-rule" />
      <h2 className="dti-section-title">{title}</h2>
    </div>
  );
}

function StatusBadge({ status }) {
  const cls =
    status === "DEPLOYED"
      ? "dti-status dti-status-deployed"
      : status === "IN DEV"
      ? "dti-status dti-status-dev"
      : "dti-status dti-status-archived";
  return (
    <span className={cls}>
      <span className="dti-status-dot" />
      {status}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [heroRef, heroVisible] = useReveal();
  const [compRef, compVisible] = useReveal();
  const [asmRef, asmVisible] = useReveal();
  const [contactRef, contactVisible] = useReveal();

  return (
    <div className="dti-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

        .dti-root {
          --bg: #0c1726;
          --bg-raised: #112035;
          --grid-line: rgba(124, 156, 196, 0.10);
          --border: #25405e;
          --border-soft: #1b3149;
          --ink: #e9f1fb;
          --ink-dim: #8fa9c7;
          --ink-faint: #5c7593;
          --copper: #cf8a45;
          --copper-deep: #a86b30;
          --copper-wash: rgba(207, 138, 69, 0.12);
          --green: #7faa7c;
          --green-wash: rgba(127, 170, 124, 0.12);
          --steel: #7c9cc4;
          --steel-wash: rgba(124, 156, 196, 0.12);

          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--ink);
          width: 100%;
          min-height: 100%;
          position: relative;
          overflow-x: hidden;
        }

        .dti-root * { box-sizing: border-box; }

        .dti-mono { font-family: 'IBM Plex Mono', monospace; }
        .dti-display { font-family: 'Oswald', sans-serif; }

        /* ---------- blueprint grid background ---------- */
        .dti-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
          background-size: 36px 36px;
          pointer-events: none;
          z-index: 0;
        }

        .dti-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          z-index: 1;
          pointer-events: none;
        }
        .dti-corner::before, .dti-corner::after {
          content: "";
          position: absolute;
          background: var(--ink-faint);
        }
        .dti-corner::before { width: 100%; height: 1px; top: 50%; left: 0; }
        .dti-corner::after { width: 1px; height: 100%; left: 50%; top: 0; }
        .dti-corner-tl { top: 18px; left: 18px; }
        .dti-corner-tr { top: 18px; right: 18px; }

        /* ---------- top bar ---------- */
        .dti-topbar {
          position: sticky;
          top: 0;
          z-index: 40;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 28px;
          background: rgba(12, 23, 38, 0.88);
          backdrop-filter: blur(6px);
          border-bottom: 1px solid var(--border-soft);
          flex-wrap: wrap;
        }
        .dti-mark {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
        }
        .dti-mark-box {
          width: 30px;
          height: 30px;
          border: 1px solid var(--copper);
          color: var(--copper);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          letter-spacing: 0.04em;
          font-weight: 600;
          flex-shrink: 0;
        }
        .dti-mark-text {
          font-size: 12px;
          letter-spacing: 0.08em;
          color: var(--ink-dim);
          line-height: 1.3;
          text-align: left;
        }
        .dti-mark-text strong {
          display: block;
          color: var(--ink);
          font-size: 13px;
          letter-spacing: 0.04em;
        }
        .dti-nav {
          display: flex;
          align-items: center;
          gap: 22px;
        }
        .dti-nav button {
          background: none;
          border: none;
          color: var(--ink-dim);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          cursor: pointer;
          padding: 4px 0;
          border-bottom: 1px solid transparent;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .dti-nav button:hover { color: var(--copper); border-color: var(--copper); }

        .dti-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          color: var(--green);
          border: 1px solid rgba(127, 170, 124, 0.4);
          background: var(--green-wash);
          padding: 5px 10px;
          white-space: nowrap;
        }
        .dti-pill-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green);
          box-shadow: 0 0 0 2px rgba(127, 170, 124, 0.25);
        }

        /* ---------- hero ---------- */
        .dti-hero {
          position: relative;
          padding: 96px 28px 80px;
          max-width: 1180px;
          margin: 0 auto;
        }

        .dti-titleblock {
          position: absolute;
          top: 28px;
          right: 28px;
          z-index: 2;
          border: 1px solid var(--border);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          color: var(--ink-dim);
          width: 196px;
          background: rgba(17, 32, 53, 0.6);
        }
        .dti-titleblock-row {
          display: flex;
          border-bottom: 1px solid var(--border);
        }
        .dti-titleblock-row:last-child { border-bottom: none; }
        .dti-titleblock-row span:first-child {
          width: 76px;
          padding: 6px 8px;
          color: var(--ink-faint);
          border-right: 1px solid var(--border);
          letter-spacing: 0.05em;
        }
        .dti-titleblock-row span:last-child {
          padding: 6px 8px;
          color: var(--ink);
          letter-spacing: 0.03em;
        }

        .dti-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.16em;
          color: var(--copper);
          margin-bottom: 22px;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .dti-eyebrow::before {
          content: "";
          width: 26px;
          height: 1px;
          background: var(--copper);
        }

        .dti-h1 {
          font-family: 'Oswald', sans-serif;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.01em;
          font-size: clamp(38px, 6vw, 74px);
          line-height: 1.04;
          margin: 0 0 6px;
          max-width: 760px;
          color: var(--ink);
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s ease 0.05s, transform 0.7s ease 0.05s;
        }
        .dti-h1 em {
          font-style: normal;
          color: var(--copper);
        }

        .dti-h1-sub {
          font-family: 'Oswald', sans-serif;
          font-weight: 400;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          font-size: clamp(13px, 1.6vw, 17px);
          color: var(--ink-dim);
          margin: 0 0 28px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s ease 0.12s, transform 0.7s ease 0.12s;
        }

        .dti-lede {
          font-size: 16px;
          line-height: 1.75;
          color: var(--ink-dim);
          max-width: 560px;
          margin: 0 0 36px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s ease 0.18s, transform 0.7s ease 0.18s;
        }
        .dti-lede strong { color: var(--ink); font-weight: 500; }

        .dti-hero.is-visible .dti-eyebrow,
        .dti-hero.is-visible .dti-h1,
        .dti-hero.is-visible .dti-h1-sub,
        .dti-hero.is-visible .dti-lede,
        .dti-hero.is-visible .dti-hero-actions,
        .dti-hero.is-visible .dti-spec-row {
          opacity: 1;
          transform: translateY(0);
        }

        .dti-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 48px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s ease 0.24s, transform 0.7s ease 0.24s;
        }

        .dti-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          padding: 12px 18px;
          border: 1px solid var(--copper);
          color: var(--bg);
          background: var(--copper);
          cursor: pointer;
          text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
        }
        .dti-btn:hover { background: var(--copper-deep); transform: translateY(-1px); }

        .dti-btn-ghost {
          background: transparent;
          color: var(--ink);
          border: 1px solid var(--border);
        }
        .dti-btn-ghost:hover { border-color: var(--copper); color: var(--copper); background: transparent; }

        .dti-spec-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0;
          border-top: 1px solid var(--border-soft);
          max-width: 720px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s;
        }
        .dti-spec {
          flex: 1 1 160px;
          padding: 16px 18px 0 0;
          border-right: 1px solid var(--border-soft);
        }
        .dti-spec:last-child { border-right: none; }
        .dti-spec-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--ink-faint);
          margin-bottom: 6px;
        }
        .dti-spec-value {
          font-family: 'Oswald', sans-serif;
          font-size: 15px;
          letter-spacing: 0.02em;
          color: var(--ink);
        }

        /* ---------- sections shared ---------- */
        .dti-section {
          position: relative;
          max-width: 1180px;
          margin: 0 auto;
          padding: 64px 28px;
          border-top: 1px solid var(--border-soft);
        }

        .dti-section-label {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 40px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .dti-section.is-visible .dti-section-label,
        .dti-section.is-visible .dti-reveal-item {
          opacity: 1;
          transform: translateY(0);
        }
        .dti-section-index {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          color: var(--copper);
          white-space: nowrap;
        }
        .dti-section-rule {
          height: 1px;
          width: 36px;
          background: var(--border);
          flex-shrink: 0;
        }
        .dti-section-title {
          font-family: 'Oswald', sans-serif;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          font-size: clamp(20px, 2.6vw, 28px);
          color: var(--ink);
          margin: 0;
        }

        /* ---------- components / skills ---------- */
        .dti-comp-list { display: flex; flex-direction: column; }
        .dti-comp-row {
          display: grid;
          grid-template-columns: 110px 150px 1fr;
          gap: 18px;
          align-items: start;
          padding: 18px 0;
          border-top: 1px solid var(--border-soft);
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .dti-comp-row:last-child { border-bottom: 1px solid var(--border-soft); }
        .dti-comp-tag {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--copper);
          border: 1px solid var(--copper-deep);
          background: var(--copper-wash);
          padding: 4px 8px;
          width: fit-content;
          height: fit-content;
        }
        .dti-comp-category {
          font-family: 'Oswald', sans-serif;
          font-size: 14px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--ink-dim);
          padding-top: 5px;
        }
        .dti-comp-items {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .dti-chip {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: var(--ink);
          border: 1px solid var(--border);
          padding: 5px 10px;
          background: var(--bg-raised);
        }

        /* ---------- assemblies / projects ---------- */
        .dti-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
          gap: 1px;
          background: var(--border-soft);
          border: 1px solid var(--border-soft);
        }
        .dti-card {
          background: var(--bg);
          padding: 26px 24px 24px;
          display: flex;
          flex-direction: column;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.6s ease, transform 0.6s ease, background 0.25s ease;
        }
        .dti-card:hover { background: var(--bg-raised); }
        .dti-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .dti-card-id {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          color: var(--ink-faint);
        }
        .dti-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.06em;
          padding: 4px 8px;
          border: 1px solid;
        }
        .dti-status-dot { width: 5px; height: 5px; border-radius: 50%; }
        .dti-status-deployed { color: var(--green); border-color: rgba(127,170,124,0.4); background: var(--green-wash); }
        .dti-status-deployed .dti-status-dot { background: var(--green); }
        .dti-status-dev { color: var(--copper); border-color: var(--copper-deep); background: var(--copper-wash); }
        .dti-status-dev .dti-status-dot { background: var(--copper); }
        .dti-status-archived { color: var(--steel); border-color: rgba(124,156,196,0.4); background: var(--steel-wash); }
        .dti-status-archived .dti-status-dot { background: var(--steel); }

        .dti-card-title {
          font-family: 'Oswald', sans-serif;
          font-size: 22px;
          font-weight: 600;
          letter-spacing: 0.01em;
          color: var(--ink);
          margin: 0 0 2px;
        }
        .dti-card-subtitle {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          color: var(--ink-faint);
          letter-spacing: 0.04em;
          margin: 0 0 16px;
        }
        .dti-card-desc {
          font-size: 14px;
          line-height: 1.65;
          color: var(--ink-dim);
          margin: 0 0 18px;
          flex-grow: 1;
        }
        .dti-card-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--ink-faint);
          margin-bottom: 8px;
        }
        .dti-card-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
        }
        .dti-card-stack span {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          color: var(--ink-dim);
          border: 1px solid var(--border-soft);
          padding: 3px 8px;
        }
        .dti-card-links {
          display: flex;
          gap: 12px;
          border-top: 1px solid var(--border-soft);
          padding-top: 16px;
        }
        .dti-card-links a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.05em;
          color: var(--ink-dim);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .dti-card-links a:hover { color: var(--copper); }

        /* ---------- contact ---------- */
        .dti-contact-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 56px;
          align-items: start;
        }
        @media (max-width: 760px) {
          .dti-contact-grid { grid-template-columns: 1fr; gap: 36px; }
          .dti-comp-row { grid-template-columns: 1fr; gap: 8px; }
          .dti-titleblock { display: none; }
        }

        .dti-contact-copy {
          font-size: 15px;
          line-height: 1.75;
          color: var(--ink-dim);
          margin: 0 0 28px;
          max-width: 440px;
        }
        .dti-contact-links {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .dti-contact-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-top: 1px solid var(--border-soft);
          color: var(--ink);
          text-decoration: none;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.03em;
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .dti-contact-link:last-child { border-bottom: 1px solid var(--border-soft); }
        .dti-contact-link:hover { color: var(--copper); padding-left: 6px; }
        .dti-contact-link svg { flex-shrink: 0; }
        .dti-contact-link span { flex-grow: 1; }

        .dti-signoff {
          border: 1px solid var(--border);
          background: var(--bg-raised);
          padding: 22px 24px;
        }
        .dti-signoff-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid var(--border-soft);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
        }
        .dti-signoff-row:last-child { border-bottom: none; }
        .dti-signoff-row span:first-child { color: var(--ink-faint); letter-spacing: 0.06em; }
        .dti-signoff-row span:last-child { color: var(--ink); }

        /* ---------- footer ---------- */
        .dti-footer {
          max-width: 1180px;
          margin: 0 auto;
          padding: 24px 28px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.06em;
          color: var(--ink-faint);
        }
        .dti-footer-status {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        @media (max-width: 600px) {
          .dti-hero { padding-top: 130px; }
          .dti-topbar { padding: 12px 18px; }
          .dti-nav { gap: 14px; }
          .dti-section { padding: 48px 18px; }
        }
      `}</style>

      <div className="dti-grid-bg" />
      <span className="dti-corner dti-corner-tl" />
      <span className="dti-corner dti-corner-tr" />

      {/* TOP BAR */}
      <div className="dti-topbar">
        <button className="dti-mark" onClick={() => scrollToId("top")}>
          <span className="dti-mark-box">DTI</span>
          <span className="dti-mark-text">
            <strong>Dolarcee&rsquo;s Tech Industries</strong>
            Full&#8209;Stack Engineering
          </span>
        </button>
        <nav className="dti-nav">
          {NAV_LINKS.map((l) => (
            <button key={l.id} onClick={() => scrollToId(l.id)}>
              {l.label.toUpperCase()}
            </button>
          ))}
        </nav>
        <span className="dti-pill">
          <span className="dti-pill-dot" />
          AVAILABLE FOR HIRE
        </span>
      </div>

      <div id="top" />

      {/* HERO */}
      <section
        ref={heroRef}
        className={`dti-hero${heroVisible ? " is-visible" : ""}`}
      >
        <div className="dti-titleblock">
          <div className="dti-titleblock-row"><span>TITLE</span><span>PORTFOLIO SPEC</span></div>
          <div className="dti-titleblock-row"><span>NO.</span><span>DTI&#8209;2026&#8209;001</span></div>
          <div className="dti-titleblock-row"><span>DRAWN BY</span><span>D. DOLARCEE</span></div>
          <div className="dti-titleblock-row"><span>SCALE</span><span>1:1</span></div>
          <div className="dti-titleblock-row"><span>SHEET</span><span>1 OF 1</span></div>
        </div>

        <p className="dti-eyebrow">EST. 2026 &mdash; FULL&#8209;STACK DIVISION</p>
        <h1 className="dti-h1">
          Dolarcee&rsquo;s<br />
          Tech <em>Industries</em>
        </h1>
        <p className="dti-h1-sub">Software, engineered to spec</p>

        <p className="dti-lede">
          A one&#8209;person shop that designs, builds and ships full&#8209;stack
          products end to end &mdash; <strong>from database schema to deployed UI</strong>.
          Every project below shipped through the same line: plan, build, test, deploy.
        </p>

        <div className="dti-hero-actions">
          <button className="dti-btn" onClick={() => scrollToId("assemblies")}>
            VIEW ASSEMBLIES <ChevronRight size={14} />
          </button>
          <button className="dti-btn dti-btn-ghost" onClick={() => scrollToId("contact")}>
            GET IN TOUCH
          </button>
        </div>

        <div className="dti-spec-row">
          <div className="dti-spec">
            <div className="dti-spec-label">PRIMARY STACK</div>
            <div className="dti-spec-value">MERN / Next.js</div>
          </div>
          <div className="dti-spec">
            <div className="dti-spec-label">EXPERIENCE</div>
            <div className="dti-spec-value">4+ Years</div>
          </div>
          <div className="dti-spec">
            <div className="dti-spec-label">SHIPPED</div>
            <div className="dti-spec-value">{PROJECTS.length} Assemblies</div>
          </div>
          <div className="dti-spec">
            <div className="dti-spec-label">STATUS</div>
            <div className="dti-spec-value">Open to Work</div>
          </div>
        </div>
      </section>

      {/* COMPONENTS / SKILLS */}
      <section
        id="components"
        ref={compRef}
        className={`dti-section${compVisible ? " is-visible" : ""}`}
      >
        <SectionLabel index="01" title="Component List" />
        <div className="dti-comp-list">
          {SKILL_GROUPS.map((group, i) => (
            <div
              className="dti-comp-row dti-reveal-item"
              key={group.tag}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="dti-comp-tag dti-mono">{group.tag}&#8209;0{i + 1}</span>
              <span className="dti-comp-category">{group.category}</span>
              <div className="dti-comp-items">
                {group.items.map((item) => (
                  <span className="dti-chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ASSEMBLIES / PROJECTS */}
      <section
        id="assemblies"
        ref={asmRef}
        className={`dti-section${asmVisible ? " is-visible" : ""}`}
      >
        <SectionLabel index="02" title="Assemblies" />
        <div className="dti-grid">
          {PROJECTS.map((p, i) => (
            <article
              className="dti-card dti-reveal-item"
              key={p.id}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="dti-card-top">
                <span className="dti-card-id">{p.id}</span>
                <StatusBadge status={p.status} />
              </div>
              <h3 className="dti-card-title">{p.title}</h3>
              <p className="dti-card-subtitle">{p.subtitle.toUpperCase()}</p>
              <p className="dti-card-desc">{p.description}</p>
              <div>
                <div className="dti-card-label">MATERIALS</div>
                <div className="dti-card-stack">
                  {p.stack.map((s) => <span key={s}>{s}</span>)}
                </div>
              </div>
              <div className="dti-card-links">
                <a href={p.repo}>
                  <Github size={13} /> SOURCE
                </a>
                <a href={p.live}>
                  <ExternalLink size={13} /> LIVE DEMO
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        ref={contactRef}
        className={`dti-section${contactVisible ? " is-visible" : ""}`}
      >
        <SectionLabel index="03" title="Sign-off" />
        <div className="dti-contact-grid">
          <div>
            <p className="dti-contact-copy">
              Have a build in mind? Open a line and describe the spec &mdash;
              stack, scope, timeline &mdash; and I&rsquo;ll get back with a plan.
            </p>
            <div className="dti-contact-links">
              <a className="dti-contact-link" href="mailto:dolarcee@techindustries.dev">
                <Mail size={15} />
                <span>dolarcee@techindustries.dev</span>
                <ArrowUpRight size={13} />
              </a>
              <a className="dti-contact-link" href="#">
                <Github size={15} />
                <span>github.com/dolarcee</span>
                <ArrowUpRight size={13} />
              </a>
              <a className="dti-contact-link" href="#">
                <Linkedin size={15} />
                <span>linkedin.com/in/dolarcee</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <div className="dti-signoff">
            <div className="dti-signoff-row"><span>ENGINEER</span><span>D. Dolarcee</span></div>
            <div className="dti-signoff-row"><span>ROLE</span><span>Full&#8209;Stack Developer</span></div>
            <div className="dti-signoff-row"><span>DIVISION</span><span>Tech Industries</span></div>
            <div className="dti-signoff-row"><span>STATUS</span><span>Approved &mdash; Open to Work</span></div>
            <div className="dti-signoff-row"><span>REV</span><span>A &middot; 06.2026</span></div>
          </div>
        </div>
      </section>

      <footer className="dti-footer">
        <span>&copy; 2026 DOLARCEE&rsquo;S TECH INDUSTRIES &mdash; ALL RIGHTS RESERVED</span>
        <span className="dti-footer-status">
          <span className="dti-pill-dot" /> ALL SYSTEMS OPERATIONAL
        </span>
      </footer>
    </div>
  );
}
