"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { BRAND } from "@/data/products";
import { EMAIL_RE } from "@/lib/format";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";

const TOPICS = ["General question", "My order", "Events & catering", "Partnerships", "Careers"];

type Form = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

export function ContactSection() {
  const [form, setForm] = useState<Form>({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Errors = {};
    if (form.name.trim().length < 2) er.name = "Please tell us your name.";
    if (!EMAIL_RE.test(form.email.trim())) er.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) er.message = "Your message should be at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`ct-${Object.keys(er)[0]}`)?.focus();
      return;
    }
    const subject = `[${form.topic}] Message from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `mailto:${BRAND.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const contacts = [
    { icon: Phone, label: "Call us", value: BRAND.contact.phone, href: BRAND.contact.phoneHref },
    { icon: Mail, label: "Email", value: BRAND.contact.email, href: `mailto:${BRAND.contact.email}` },
    { icon: MapPin, label: "Find us", value: BRAND.contact.address },
  ];
  const socials = [
    { href: BRAND.social.instagram, label: "Instagram", handle: "@firestraw", Icon: InstagramIcon },
    { href: BRAND.social.facebook, label: "Facebook", handle: "/firestraw", Icon: FacebookIcon },
    { href: BRAND.social.tiktok, label: "TikTok", handle: "@firestraw", Icon: TikTokIcon },
  ];
  const input =
    "mt-2 w-full rounded-2xl border-[1.5px] bg-cream/60 px-4 py-3.5 text-base outline-none transition-colors placeholder:text-char/35 focus:border-char focus:bg-white";

  return (
    <section aria-label="Contact FIRESTRAW" className="bg-cream pb-16 lg:pb-24">
      <div className="mx-auto grid max-w-[110rem] grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 xl:px-16 3xl:px-20">
        {/* Info */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {contacts.map(({ icon: Icon, label, value, href }, i) => {
            const inner = (
              <>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ember text-cream transition-transform duration-500 group-hover:rotate-12">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-smoke">{label}</span>
                  <span className="font-display mt-1 block truncate text-[1.45rem] sm:text-[1.7rem]">{value}</span>
                </span>
                {href && <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />}
              </>
            );
            return (
              <Reveal key={label} delay={i * 0.08} x={-40} y={0}>
                {href ? (
                  <a href={href} className="group flex items-center gap-5 rounded-[1.75rem] bg-white p-5 transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(23,16,13,.5)] sm:p-6">
                    {inner}
                  </a>
                ) : (
                  <div className="group flex items-center gap-5 rounded-[1.75rem] bg-white p-5 sm:p-6">{inner}</div>
                )}
              </Reveal>
            );
          })}
          <Reveal delay={0.25}>
            <div className="rounded-[1.75rem] bg-char p-6 text-cream sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/55">Follow the flavour</p>
              <ul className="mt-5 space-y-2">
                {socials.map(({ href, label, handle, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl px-3 py-3 transition-colors hover:bg-cream/10"
                    >
                      <span className="flex items-center gap-4">
                        <Icon className="h-5 w-5" />
                        <span className="font-semibold">{label}</span>
                      </span>
                      <span className="flex items-center gap-2 text-sm text-cream/60">
                        {handle}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.12} className="scroll-mt-28 lg:col-span-7" id="message">
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[30rem] flex-col items-start justify-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-ember text-cream">
                    <Check className="h-8 w-8" aria-hidden />
                  </span>
                  <h2 className="font-display t-block mt-8 uppercase">Almost there!</h2>
                  <p className="t-lead mt-4 max-w-md text-char/70">
                    Your email app should have opened with your message ready to go — just hit send. If it didn&apos;t, write to us at{" "}
                    <a className="font-semibold text-ember underline underline-offset-4" href={`mailto:${BRAND.contact.email}`}>
                      {BRAND.contact.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", topic: TOPICS[0], message: "" });
                    }}
                    className="mt-8 h-12 rounded-full border-[1.5px] border-char/20 px-6 text-sm font-semibold transition-colors hover:border-char"
                  >
                    Write another message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h2 className="font-display t-block uppercase">Send a message</h2>
                  <p className="mt-2 text-smoke">Questions, orders, events or collabs — we read everything.</p>

                  <fieldset className="mt-8">
                    <legend className="text-sm font-semibold">What&apos;s it about?</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {TOPICS.map((tp) => (
                        <label
                          key={tp}
                          className={`cursor-pointer rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition-colors ${
                            form.topic === tp ? "border-char bg-char text-cream" : "border-char/15 hover:border-char/50"
                          }`}
                        >
                          <input type="radio" name="topic" className="sr-only" checked={form.topic === tp} onChange={() => set("topic", tp)} />
                          {tp}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {(
                      [
                        ["name", "Your name", "text", "name", "Full name"],
                        ["email", "Email address", "email", "email", "you@example.com"],
                      ] as const
                    ).map(([k, label, type, ac, ph]) => (
                      <div key={k}>
                        <label htmlFor={`ct-${k}`} className="text-sm font-semibold">
                          {label}
                        </label>
                        <input
                          id={`ct-${k}`}
                          type={type}
                          autoComplete={ac}
                          value={form[k]}
                          onChange={(e) => set(k, e.target.value)}
                          placeholder={ph}
                          aria-invalid={!!errors[k]}
                          aria-describedby={errors[k] ? `ct-${k}-err` : undefined}
                          className={`${input} ${errors[k] ? "border-ember" : "border-char/10"}`}
                        />
                        {errors[k] && (
                          <p id={`ct-${k}-err`} className="mt-1.5 text-sm font-medium text-ember-deep">
                            {errors[k]}
                          </p>
                        )}
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label htmlFor="ct-message" className="text-sm font-semibold">
                        Message
                      </label>
                      <textarea
                        id="ct-message"
                        rows={6}
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        placeholder="Tell us what's on your mind…"
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "ct-message-err" : undefined}
                        className={`${input} resize-none ${errors.message ? "border-ember" : "border-char/10"}`}
                      />
                      {errors.message && (
                        <p id="ct-message-err" className="mt-1.5 text-sm font-medium text-ember-deep">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <p className="max-w-xs text-xs leading-relaxed text-smoke">Sending opens your email app with your message ready to go.</p>
                    <button
                      type="submit"
                      className="group inline-flex h-14 items-center gap-3 rounded-full bg-ember pl-7 pr-2 text-base font-semibold text-cream transition-colors hover:bg-ember-deep"
                    >
                      Send message
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-char transition-transform duration-300 group-hover:rotate-[-20deg]">
                        <Send className="h-4 w-4" aria-hidden />
                      </span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
