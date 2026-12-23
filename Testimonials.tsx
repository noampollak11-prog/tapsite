import { Quote, Star } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal, SectionHeader } from "./ui";

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="המלצות"
        title="לקוחות שמספרים על העבודה"
        subtitle="משוב אמיתי מלקוחות שרצו יותר מהאתר שלהם."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {siteConfig.testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <figure className="glass flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40">
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <Quote size={28} className="mb-3 text-indigo-400/50" />
              <blockquote className="flex-1 text-sm leading-relaxed text-muted">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-5">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
