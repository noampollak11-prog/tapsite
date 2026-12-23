import { siteConfig } from "@/data/siteConfig";
import { Reveal, SectionHeader } from "./ui";

/** Responsive timeline: vertical on mobile, horizontal on desktop. */
export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="איך זה עובד"
        title="דרך פשוטה וללא לחץ להשקה"
        subtitle="ארבעה שלבים ברורים, ואתם מעורבים בכל אחד מהם."
      />

      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
        {/* Connector line (desktop) */}
        <div className="absolute top-6 end-[12%] start-[12%] hidden h-px bg-gradient-to-r from-indigo-500/0 via-indigo-500/50 to-indigo-500/0 lg:block" />

        {siteConfig.process.map((step, i) => (
          <li key={step.title} className="relative">
            <Reveal delay={i * 0.1} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-indigo-400/40 bg-bg text-base font-bold text-indigo-400 shadow-lg shadow-indigo-500/20">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
