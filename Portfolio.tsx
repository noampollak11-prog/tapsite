"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Eye, Target, Lightbulb, Trophy, X, Check } from "lucide-react";
import { siteConfig, type ProjectCategory } from "@/data/siteConfig";
import { Reveal, SectionHeader, btnGhost, btnPrimary } from "./ui";

type Project = (typeof siteConfig.projects)[number];
type Filter = "all" | ProjectCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "הכול" },
  { value: "landing", label: "דפי נחיתה" },
  { value: "business", label: "אתרי עסקים" },
  { value: "ecommerce", label: "חנויות והזמנות" },
];

/** CSS-only UI mockup used as a project preview (no external images). */
function ProjectPreview({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
      <div className="absolute inset-4 rounded-lg bg-white/15 p-3 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
        </div>
        <div className="mt-4 h-2.5 w-1/2 rounded-full bg-white/80" />
        <div className="mt-2 h-2 w-3/4 rounded-full bg-white/50" />
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="h-10 rounded-md bg-white/40" />
          <div className="h-10 rounded-md bg-white/30" />
          <div className="h-10 rounded-md bg-white/20" />
        </div>
      </div>
      <span className="absolute end-5 bottom-5 grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-zinc-900 shadow-lg">
        <Icon size={18} />
      </span>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  // Close on Escape and lock background scroll while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const sections = [
    { icon: Target, title: "האתגר", body: project.challenge },
    { icon: Lightbulb, title: "הפתרון", body: project.solution },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 60, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-bg shadow-2xl sm:rounded-3xl"
      >
        <ProjectPreview project={project} />
        <button
          type="button"
          onClick={onClose}
          aria-label="סגירה"
          className="absolute top-4 end-4 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            {project.categoryLabel}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-2 text-muted">{project.description}</p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {sections.map(({ icon: SIcon, title, body }) => (
              <div key={title} className="rounded-2xl border border-line p-5">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <SIcon size={16} className="text-indigo-400" />
                  {title}
                </h4>
                <p className="text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold">מה בנינו</h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted">
                  <Check size={14} className="text-emerald-400" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm">
            <Trophy size={16} className="text-emerald-400" />
            <span className="font-medium">תוצאה:</span> {project.result}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#" onClick={(e) => e.preventDefault()} className={`${btnGhost} flex-1`}>
              <Eye size={16} />
              תצוגה חיה
            </a>
            <a href="#contact" onClick={onClose} className={`${btnPrimary} flex-1`}>
              בנו לי משהו דומה
              <ArrowLeft size={16} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);

  const visible =
    filter === "all"
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="עבודות נבחרות"
        title="אתרים שנראים מעולה ומביאים תוצאות"
        subtitle="כמה פרויקטים אחרונים: דפי נחיתה, אתרי עסקים וחנויות מקוונות."
      />

      <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            aria-pressed={filter === f.value}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/25"
                : "border border-line text-muted hover:text-fg"
            }`}
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.button
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActive(project)}
              className="glass group flex flex-col overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <ProjectPreview project={project} />
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-3 w-fit rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-400">
                  {project.categoryLabel}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <span key={t} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
