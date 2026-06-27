"use client";

import { about, profile } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

export function About() {
  return (
    <section id="profil" className="section-pad relative">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading eyebrow="01 — Profil" title="Qui je suis" />

        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <p className="text-xl leading-relaxed">{about.lead}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">{about.body}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line/12 bg-line/5 sm:grid-cols-3">
                {about.facts.map((f) => (
                  <div key={f.k} className="bg-bg p-5">
                    <dt className="eyebrow mb-1.5">{f.k}</dt>
                    <dd className="font-display text-base font-medium">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* code-style identity card */}
          <Reveal delay={0.12}>
            <div className="glass overflow-hidden rounded-2xl">
              <div className="flex items-center gap-1.5 border-b border-line/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-gold/80" />
                <span className="h-3 w-3 rounded-full bg-teal/80" />
                <span className="h-3 w-3 rounded-full bg-violet/80" />
                <span className="ml-2 font-mono text-xs text-ink-soft">developer.ts</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
                <code>
                  <span className="text-violet">const</span>{" "}
                  <span className="text-teal">dev</span> = {"{"}
                  {"\n"} name: <span className="text-gold">&quot;{profile.name}&quot;</span>,
                  {"\n"} stack: [<span className="text-gold">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-gold">&quot;NestJS&quot;</span>,{" "}
                  <span className="text-gold">&quot;Spring&quot;</span>],
                  {"\n"} focus: <span className="text-gold">&quot;API · Sécurité&quot;</span>,
                  {"\n"} location: <span className="text-gold">&quot;{profile.location}&quot;</span>,
                  {"\n"} open: <span className="text-teal">true</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
