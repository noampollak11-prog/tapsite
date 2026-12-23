"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/data/siteConfig";

// Current year read on the client only (avoids a prerender-time Date call).
const noop = () => () => {};
const getYear = () => new Date().getFullYear();

export default function Footer() {
  const year = useSyncExternalStore(noop, getYear, () => null);
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
        <div className="text-center md:text-start">
          <p className="font-bold tracking-tight">{siteConfig.brand.name}</p>
          <p className="mt-1 text-sm text-muted">{siteConfig.footer.blurb}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-6 text-sm text-muted">
            {siteConfig.footer.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {siteConfig.footer.socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-all hover:-translate-y-0.5 hover:text-indigo-400"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted">
        © {year ?? ""} {siteConfig.brand.copyrightHolder}. כל הזכויות שמורות.
      </p>
    </footer>
  );
}
