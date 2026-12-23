"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { btnGhost, btnPrimary } from "./ui";

/** Layered browser-window UI preview built from pure CSS/SVG — no external images. */
function BrowserMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl [perspective:1200px]"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass overflow-hidden rounded-2xl shadow-2xl shadow-indigo-500/10"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <div className="ml-4 flex-1 rounded-md bg-bg/60 px-3 py-1 text-xs text-muted">
            yourbusiness.co.il
          </div>
        </div>

        {/* Page preview */}
        <div className="space-y-5 p-6">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded-full bg-indigo-400/60" />
            <div className="flex gap-2">
              <div className="h-2 w-10 rounded-full bg-muted/40" />
              <div className="h-2 w-10 rounded-full bg-muted/40" />
              <div className="h-2 w-10 rounded-full bg-muted/40" />
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 p-6 text-white">
            <div className="mb-3 h-2.5 w-16 rounded-full bg-white/60" />
            <div className="mb-2 h-4 w-4/5 rounded-full bg-white/90" />
            <div className="mb-5 h-4 w-3/5 rounded-full bg-white/90" />
            <div className="flex gap-2">
              <div className="h-8 w-28 rounded-lg bg-white" />
              <div className="h-8 w-20 rounded-lg border border-white/50" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-line p-3">
                <div className="mb-2 h-6 w-6 rounded-md bg-indigo-400/30" />
                <div className="mb-1.5 h-2 w-full rounded-full bg-muted/30" />
                <div className="h-2 w-2/3 rounded-full bg-muted/20" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating conversion badge */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glass absolute -bottom-6 -start-4 flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl sm:-start-10"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
          <Check size={18} />
        </span>
        <div className="text-start">
          <p className="text-xs text-muted">ליד חדש</p>
          <p className="text-sm font-semibold">+3.2× המרות</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section id="top" className="hero-glow relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div className="text-center lg:text-start">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted"
          >
            <Sparkles size={14} className="text-indigo-400" />
            {hero.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl"
          >
            {hero.headlineStart}{" "}
            <span className="gradient-text">{hero.headlineHighlight}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg lg:mx-0"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <a href={hero.primaryCta.href} className={`${btnPrimary} w-full sm:w-auto`}>
              {hero.primaryCta.label}
              <ArrowLeft size={16} />
            </a>
            <a href={hero.secondaryCta.href} className={`${btnGhost} w-full sm:w-auto`}>
              {hero.secondaryCta.label}
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted lg:justify-start"
          >
            {hero.trust.map((item, i) => (
              <li key={item} className="flex items-center gap-2">
                {i > 0 && <span className="hidden text-indigo-400 sm:inline">•</span>}
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        <BrowserMockup />
      </div>
    </section>
  );
}
