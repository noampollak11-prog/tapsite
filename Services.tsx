import { Check } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal, SectionHeader } from "./ui";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="שירותים"
        title="כל מה שצריך כדי להיראות מקצועי ולהמיר"
        subtitle="מדף נחיתה בודד ועד חנות מקוונת מלאה, כל בנייה מותאמת ליעדים שלכם."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {siteConfig.services.map((service, i) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.title} delay={i * 0.08}>
              <article className="glass group h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-500/10">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-indigo-500/15 text-indigo-400 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-muted"
                    >
                      <Check size={12} className="text-emerald-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
