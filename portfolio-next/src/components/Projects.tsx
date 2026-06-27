"use client";

import { Github, ArrowUpRight, Lock } from "lucide-react";
import { projects, type Project } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

const accentBar = {
  violet: "from-violet",
  teal: "from-teal",
  gold: "from-gold",
} as const;

const statusStyle = {
  Live: "border-teal/30 text-teal",
  "En cours": "border-gold/30 text-gold",
  Privé: "border-line/20 text-ink-soft",
} as const;

function Card({ project, i }: { project: Project; i: number }) {
  const isPrivate = project.status === "Privé";
  return (
    <Reveal delay={i * 0.06}>
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1.5 ${
          isPrivate ? "border-dashed border-line/25" : "border-line/12 hover:shadow-[0_24px_60px_-30px_rgb(var(--glow)/0.5)]"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent ${accentBar[project.accent]} opacity-60`}
        />

        <div className="mb-4 flex items-center justify-between">
          <span className="eyebrow">
            {project.category} · {project.year}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${statusStyle[project.status]}`}
          >
            {isPrivate && <Lock className="h-3 w-3" />}
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
        {project.context && (
          <p className="mt-1 text-xs font-medium text-violet">{project.context}</p>
        )}

        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{project.blurb}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-md bg-line/8 px-2.5 py-1 font-mono text-[12px] text-ink-soft"
            >
              {t}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 border-t border-line/10 pt-5">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line/15 px-3.5 py-1.5 text-sm transition-colors hover:border-violet/50 hover:text-violet"
              >
                <Github className="h-3.5 w-3.5" />
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            ))}
          </div>
        )}
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projets" className="section-pad relative">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 — Projets"
          title="Ce que j'ai construit"
          intro="Des projets réels, du back-end d'API aux applications full-stack. Le code est sur GitHub."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <Card key={p.title} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
