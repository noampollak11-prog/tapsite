"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, LoaderCircle, Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal, btnPrimary } from "./ui";

type Props = {
  /** Package chosen from the pricing cards (pre-selects the dropdown). */
  selectedPackage: string;
  onPackageChange: (value: string) => void;
};

type Errors = Partial<Record<"name" | "email" | "details", string>>;

const NOT_SURE = "עדיין לא בטוח";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: { name: string; email: string; details: string }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "נא להזין שם.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "נא להזין כתובת אימייל תקינה.";
  if (v.details.trim().length < 10) e.details = "ספרו לי קצת יותר (לפחות 10 תווים).";
  return e;
}

export default function Contact({ selectedPackage, onPackageChange }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", details: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const packageOptions = [...siteConfig.pricing.map((p) => p.name), NOT_SURE];
  const waLink = `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.brand.whatsappMessage
  )}`;

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("loading");
    // Placeholder submission: swap this timeout for a real endpoint
    // (e.g. a Next.js route handler, Formspree, or your CRM) when ready.
    setTimeout(() => setStatus("success"), 1600);
  };

  const reset = () => {
    setForm({ name: "", email: "", phone: "", details: "" });
    setStatus("idle");
    onPackageChange(NOT_SURE);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted/60 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/20 ${
      hasError ? "border-rose-400" : "border-line"
    }`;

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Start: invitation + contact info */}
        <Reveal>
          <p className="mb-3 text-sm font-semibold text-violet-400">צרו קשר</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            בואו נבנה אתר שעובד בשבילכם כמו שאתם עובדים.
          </h2>
          <p className="mt-4 text-muted">
            ספרו לי על העסק והמטרות שלכם. אחזור אליכם עם המלצה כנה והצעת מחיר ברורה, בלי לחץ ובלי התחייבות.
          </p>

          <div className="mt-8 space-y-4">
            <a href={`mailto:${siteConfig.brand.email}`} className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-violet-400/60">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/20 text-violet-300">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-xs text-muted">אימייל</p>
                <p className="font-medium" dir="ltr">{siteConfig.brand.email}</p>
              </div>
            </a>

            <a href={waLink} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-emerald-400/60">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <MessageCircle size={18} />
              </span>
              <div>
                <p className="text-xs text-muted">וואטסאפ</p>
                <p className="font-medium">דברו איתי ישירות</p>
              </div>
            </a>

            <div className="glass flex items-center gap-4 rounded-2xl p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-500/20 text-cyan-300">
                <Clock size={18} />
              </span>
              <div>
                <p className="text-xs text-muted">זמן תגובה מוערך</p>
                <p className="font-medium">{siteConfig.brand.responseTime}</p>
              </div>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted">{siteConfig.brand.location}</p>
        </Reveal>

        {/* End: form */}
        <Reveal delay={0.1}>
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <CheckCircle2 size={36} />
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight">תודה, {form.name.split(" ")[0] || "חבר"}!</h3>
                  <p className="mt-2 max-w-sm text-muted">
                    הבקשה שלכם התקבלה. אחזור אליכם {siteConfig.brand.responseTime}.
                  </p>
                  <button type="button" onClick={reset} className="mt-8 text-sm font-medium text-violet-400 hover:underline">
                    שליחת בקשה נוספת
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="שם *" error={errors.name}>
                      <input value={form.name} onChange={update("name")} placeholder="ישראל ישראלי" className={inputClass(!!errors.name)} />
                    </Field>
                    <Field label="אימייל *" error={errors.email}>
                      <input type="email" dir="ltr" value={form.email} onChange={update("email")} placeholder="you@company.co.il" className={inputClass(!!errors.email)} />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="טלפון / וואטסאפ (לא חובה)">
                      <input type="tel" dir="ltr" value={form.phone} onChange={update("phone")} placeholder="050-123-4567" className={inputClass()} />
                    </Field>
                    <Field label="חבילה מעניינת">
                      <select
                        value={selectedPackage}
                        onChange={(e) => onPackageChange(e.target.value)}
                        className={`${inputClass()} appearance-none`}
                      >
                        {packageOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-bg">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="פרטי הפרויקט *" error={errors.details}>
                    <textarea
                      rows={5}
                      value={form.details}
                      onChange={update("details")}
                      placeholder="מה העסק שלכם? מה האתר צריך להשיג?"
                      className={`${inputClass(!!errors.details)} resize-none`}
                    />
                  </Field>

                  <button type="submit" disabled={status === "loading"} className={`${btnPrimary} w-full`}>
                    {status === "loading" ? (
                      <>
                        <LoaderCircle size={16} className="animate-spin" />
                        שולחים…
                      </>
                    ) : (
                      <>
                        שליחת בקשה
                        <Send size={16} className="-scale-x-100" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted">בלי ספאם, לעולם. הפרטים שלכם נשארים פרטיים.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-rose-400">{error}</span>}
    </label>
  );
}
