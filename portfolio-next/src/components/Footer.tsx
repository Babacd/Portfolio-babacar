"use client";

import { Github, Linkedin, Twitter, Instagram, ArrowUp } from "lucide-react";
import { profile, socials } from "@/data/site";

const links = [
  { icon: Github, href: socials.github, label: "GitHub" },
  { icon: Linkedin, href: socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: socials.twitter, label: "X" },
  { icon: Instagram, href: socials.instagram, label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="border-t border-line/10">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold">
            {profile.name}
            <span className="text-violet">.</span>
          </p>
          <p className="mt-1 font-mono text-xs text-ink-soft">
            © {new Date().getFullYear()} — Conçu & codé à {profile.location}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className="grid h-10 w-10 place-items-center rounded-full border border-line/12 text-ink-soft transition-colors hover:border-violet/50 hover:text-violet"
            >
              <l.icon className="h-[18px] w-[18px]" strokeWidth={2} />
            </a>
          ))}
          <a
            href="#accueil"
            aria-label="Haut de page"
            className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-ink text-bg transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
