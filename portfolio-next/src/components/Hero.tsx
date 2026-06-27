"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, FolderGit2, MapPin } from "lucide-react";
import { profile } from "@/data/site";

const SkyCanvas = dynamic(() => import("./SkyCanvas"), { ssr: false });

function RotatingRole({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length, reduce]);

  return (
    <span className="relative inline-flex h-[1.15em] items-center align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: "0.5em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-0.5em", opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="aurora-text animate-shimmer whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="accueil" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* atmosphere — cross-fades between day and night */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-100 transition-opacity duration-700 dark:opacity-0"
        style={{
          background:
            "radial-gradient(1200px 600px at 50% -12%, rgba(246,196,83,0.45), transparent 60%), radial-gradient(900px 520px at 82% 8%, rgba(109,76,240,0.16), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 dark:opacity-100"
        style={{
          background:
            "radial-gradient(1000px 600px at 50% -10%, rgba(139,124,255,0.30), transparent 60%), radial-gradient(820px 520px at 14% 22%, rgba(52,224,192,0.16), transparent 60%), radial-gradient(760px 520px at 86% 30%, rgba(139,124,255,0.14), transparent 65%)",
        }}
      />

      {/* three.js sky (skipped when reduced motion → atmosphere alone) */}
      {!reduce && (
        <div className="absolute inset-0 -z-10">
          <SkyCanvas />
        </div>
      )}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-content px-5 sm:px-8"
      >
        {profile.available && (
          <motion.div variants={item} className="mb-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface/50 px-3.5 py-1.5 text-xs backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              <span className="font-mono tracking-wide text-ink-soft">Disponible pour projets</span>
            </span>
          </motion.div>
        )}

        <motion.h1
          variants={item}
          className="font-display text-[clamp(2.6rem,9vw,6.2rem)] font-semibold leading-[0.95] tracking-tight"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-3 font-display text-[clamp(1.6rem,5.5vw,3.4rem)] font-semibold leading-tight"
        >
          <RotatingRole words={profile.roles} />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft"
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projets"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.03]"
          >
            <FolderGit2 className="h-4 w-4" />
            Voir mes projets
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line/20 px-6 py-3 text-sm font-medium transition-colors hover:border-violet/60 hover:text-violet"
          >
            <Download className="h-4 w-4" />
            Télécharger le CV
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-8 flex items-center gap-2 text-sm text-ink-soft">
          <MapPin className="h-4 w-4 text-violet" />
          {profile.location}
        </motion.div>
      </motion.div>

      <motion.a
        href="#profil"
        aria-label="Défiler"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce text-ink-soft" />
      </motion.a>
    </section>
  );
}
