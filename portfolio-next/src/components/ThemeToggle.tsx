"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Activer le mode jour" : "Activer le mode nuit"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`group relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line/15 bg-surface/60 backdrop-blur transition-colors hover:border-violet/50 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle at center, rgb(var(--glow) / 0.25), transparent 70%)" }}
      />
      {mounted && (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ y: 14, opacity: 0, rotate: -30 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -14, opacity: 0, rotate: 30 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {isDark ? (
              <Moon className="h-[18px] w-[18px] text-violet" strokeWidth={2} />
            ) : (
              <Sun className="h-[18px] w-[18px] text-gold" strokeWidth={2} />
            )}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  );
}
