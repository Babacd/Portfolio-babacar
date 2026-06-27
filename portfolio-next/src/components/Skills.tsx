"use client";

import { Code2, Server, Database, Cloud, ShieldCheck, Wrench } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

const icons = {
  code: Code2,
  server: Server,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
  wrench: Wrench,
} as const;

const accentText = {
  violet: "text-violet",
  teal: "text-teal",
  gold: "text-gold",
} as const;

const accentRing = {
  violet: "group-hover:border-violet/50",
  teal: "group-hover:border-teal/50",
  gold: "group-hover:border-gold/50",
} as const;

function Card({ group, i }: { group: SkillGroup; i: number }) {
  const Icon = icons[group.icon];
  return (
    <Reveal delay={i * 0.05}>
      <div
        className={`group h-full rounded-2xl border border-line/12 bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 ${accentRing[group.accent]}`}
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/12 bg-bg">
            <Icon className={`h-5 w-5 ${accentText[group.accent]}`} strokeWidth={2} />
          </span>
          <h3 className="font-display text-lg font-semibold">{group.title}</h3>
        </div>
        <ul className="flex flex-wrap gap-2">
          {group.items.map((t) => (
            <li
              key={t}
              className="rounded-lg border border-line/10 bg-bg px-3 py-1.5 font-mono text-[13px] text-ink-soft transition-colors group-hover:text-ink"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section id="competences" className="section-pad relative">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 — Compétences"
          title={<>Ma boîte à outils</>}
          intro="Les technologies que j'utilise pour passer de l'idée à un produit déployé."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Card key={g.title} group={g} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
