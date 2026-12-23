import { Check, Star } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal, SectionHeader, btnGhost, btnPrimary } from "./ui";

type Props = {
  /** Called with the package id so the contact form can pre-select it. */
  onSelect: (packageName: string) => void;
};

export default function Pricing({ onSelect }: Props) {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="מחירים"
        title="חבילות שקופות, בלי עלויות נסתרות"
        subtitle="בחרו את החבילה שמתאימה להיום. כל פרויקט אפשר להרחיב ככל שהעסק גדל."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {siteConfig.pricing.map((tier, i) => {
          const highlighted = tier.popular;
          return (
            <Reveal key={tier.id} delay={i * 0.08} className="flex">
              <div
                className={`relative flex w-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                  highlighted
                    ? "border border-indigo-400/60 bg-gradient-to-b from-indigo-500/15 to-transparent shadow-2xl shadow-indigo-500/20 lg:scale-[1.04]"
                    : "glass hover:border-indigo-400/40"
                }`}
              >
                {highlighted && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    <Star size={12} fill="currentColor" />
                    הכי פופולרי
                  </span>
                )}

                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted">{tier.description}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                  <span className="text-sm text-muted">{tier.priceNote}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={() => onSelect(tier.name)}
                  className={`mt-8 w-full ${highlighted ? btnPrimary : btnGhost}`}
                >
                  {tier.id === "pro" ? "בואו נדבר על הפרויקט" : `בחרו ב${tier.name}`}
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
