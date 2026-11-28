"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, Bike, Check, Info, ShoppingBag, Store } from "lucide-react";
import { useState } from "react";
import { SIZES, getProduct } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { unitPrice, useStore } from "@/context/StoreContext";
import { TLink } from "@/components/ui/TransitionLink";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

/** Sample delivery fee for the Colombo demo. Edit to match real pricing. */
const DELIVERY_FEE = 350;

type Form = { name: string; phone: string; address: string; notes: string; method: "delivery" | "pickup" };
type Errors = Partial<Record<keyof Form, string>>;

const PHONE_RE = /^(?:\+94|0)?7\d{8}$/;

export function CheckoutView() {
  const { lines, subtotal, clearCart, hydrated, setQty } = useStore();
  const [form, setForm] = useState<Form>({ name: "", phone: "", address: "", notes: "", method: "delivery" });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<null | { ref: string; total: number; name: string }>(null);

  const fee = form.method === "delivery" && lines.length ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!PHONE_RE.test(form.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a Sri Lankan mobile number, e.g. 077 123 4567.";
    if (form.method === "delivery" && form.address.trim().length < 8) e.address = "Please enter your delivery address.";
    return e;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    setDone({ ref: `FS-${Date.now().toString(36).slice(-6).toUpperCase()}`, total, name: form.name.trim().split(" ")[0] });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const input =
    "mt-1.5 w-full rounded-2xl border-[1.5px] bg-white px-4 py-3 text-base outline-none transition-colors placeholder:text-char/35 focus:border-char";

  return (
    <>
      <PageHeader compact kicker="Secure your order" lines={done ? ["ORDER", "RECEIVED."] : ["CHECKOUT"]} accentLast={!!done} />
      <section className="bg-cream pb-16 lg:pb-24">
        <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12 xl:px-16 3xl:px-20">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto flex max-w-2xl flex-col items-center rounded-[2rem] bg-white px-6 py-14 text-center sm:px-12 sm:py-20"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
              className="grid h-20 w-20 place-items-center rounded-full bg-ember text-cream"
            >
              <Check className="h-10 w-10" aria-hidden />
            </motion.span>
            <h2 className="font-display t-block mt-8 uppercase">Thanks, {done.name}!</h2>
            <p className="mt-3 text-lg">
              Demo order <span className="font-semibold">{done.ref}</span> · {formatLKR(done.total)}
            </p>
            <p className="mt-6 flex max-w-md items-start gap-3 rounded-2xl bg-sand/60 p-4 text-left text-sm leading-relaxed text-char/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              This checkout is a demonstration. No order has been sent and no payment was taken. Online ordering will be enabled
              once payments and order handling are connected.
            </p>
            <TLink
              href="/"
              className="mt-10 inline-flex h-12 items-center rounded-full bg-char px-8 text-sm font-semibold text-cream transition-colors hover:bg-ember"
            >
              Back to FIRESTRAW
            </TLink>
          </motion.div>
        ) : !hydrated ? (
          <div key="loading" className="h-[28rem] animate-pulse rounded-[2rem] bg-ash/60" aria-label="Loading your bag" />
        ) : lines.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto flex max-w-2xl flex-col items-center rounded-[2rem] bg-white px-6 py-16 text-center"
          >
            <span className="grid h-20 w-20 place-items-center rounded-full bg-ash">
              <ShoppingBag className="h-8 w-8 text-smoke" aria-hidden />
            </span>
            <p className="font-display mt-6 text-5xl uppercase">Your bag is empty</p>
            <p className="mt-3 max-w-xs text-smoke">Pick a flavour first — we&apos;ll keep it ice cold.</p>
            <TLink
              href="/drinks"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-ember px-7 text-sm font-semibold text-cream transition-colors hover:bg-ember-deep"
            >
              Browse drinks
            </TLink>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8"
          >
            <Reveal y={30} className="rounded-[2rem] bg-white p-6 sm:p-8 lg:p-10">
              <TLink href="/drinks" className="inline-flex items-center gap-2 text-sm font-semibold text-smoke transition-colors hover:text-char">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Keep shopping
              </TLink>
              <h2 className="font-display t-block mt-5 uppercase">Your details</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-smoke">
                <Info className="h-4 w-4" aria-hidden /> Demo checkout — no payment is taken.
              </p>

              <fieldset className="mt-8">
                <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-smoke">How would you like it?</legend>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {(
                    [
                      ["delivery", "Delivery", Bike, `+${formatLKR(DELIVERY_FEE)}`],
                      ["pickup", "Pick up", Store, "Free"],
                    ] as const
                  ).map(([id, label, Icon, note]) => (
                    <label
                      key={id}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] p-4 transition-colors ${
                        form.method === id ? "border-char bg-white" : "border-char/15 hover:border-char/40"
                      }`}
                    >
                      <input type="radio" name="method" className="sr-only" checked={form.method === id} onChange={() => set("method", id)} />
                      <Icon className="h-5 w-5" aria-hidden />
                      <span>
                        <span className="block font-semibold">{label}</span>
                        <span className="text-xs text-smoke">{note}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Full name" error={errors.name}>
                  <input
                    id="co-name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "co-name-err" : undefined}
                    className={`${input} ${errors.name ? "border-ember" : "border-char/15"}`}
                    placeholder="Your name"
                  />
                </Field>
                <Field id="phone" label="Mobile number" error={errors.phone}>
                  <input
                    id="co-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "co-phone-err" : undefined}
                    className={`${input} ${errors.phone ? "border-ember" : "border-char/15"}`}
                    placeholder="077 123 4567"
                  />
                </Field>
                {form.method === "delivery" && (
                  <div className="sm:col-span-2">
                    <Field id="address" label="Delivery address" error={errors.address}>
                      <input
                        id="co-address"
                        autoComplete="street-address"
                        value={form.address}
                        onChange={(e) => set("address", e.target.value)}
                        aria-invalid={!!errors.address}
                        aria-describedby={errors.address ? "co-address-err" : undefined}
                        className={`${input} ${errors.address ? "border-ember" : "border-char/15"}`}
                        placeholder="Street, area, Colombo"
                      />
                    </Field>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <Field id="notes" label="Notes (optional)">
                    <textarea
                      id="co-notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      className={`${input} resize-none border-char/15`}
                      placeholder="Less ice, extra sweet…"
                    />
                  </Field>
                </div>
              </div>
            </Reveal>

            <Reveal y={30} delay={0.12} className="lg:sticky lg:top-28">
            <aside className="flex flex-col rounded-[2rem] bg-char p-6 text-cream sm:p-8 lg:p-10" aria-label="Order summary">
              <h3 className="font-display text-4xl uppercase">Your order</h3>
              {lines.length === 0 ? (
                <p className="mt-4 text-smoke">Your bag is empty.</p>
              ) : (
                <ul className="mt-6 space-y-3">
                  {lines.map((l) => {
                    const p = getProduct(l.productId)!;
                    const s = SIZES.find((x) => x.id === l.size)!;
                    return (
                      <li key={l.key} className="flex items-center gap-4 rounded-2xl bg-cream/[.06] p-3">
                        <span
                          className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl"
                          style={{ background: `radial-gradient(circle at 50% 35%, ${p.theme.glow}, ${p.theme.bg})` }}
                        >
                          <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">{p.name}</span>
                          <span className="text-xs text-cream/60">
                            {s.label} · {l.qty} × {formatLKR(unitPrice(l.productId, l.size))}
                          </span>
                        </span>
                        <span className="flex flex-col items-end gap-1">
                          <span className="font-semibold tabular-nums">{formatLKR(unitPrice(l.productId, l.size) * l.qty)}</span>
                          <span className="flex gap-1">
                            <button type="button" aria-label={`Remove one ${p.name}`} onClick={() => setQty(l.key, l.qty - 1)} className="grid h-6 w-6 place-items-center rounded-full bg-cream/10 text-xs hover:bg-cream/20">
                              −
                            </button>
                            <button type="button" aria-label={`Add one ${p.name}`} onClick={() => setQty(l.key, l.qty + 1)} className="grid h-6 w-6 place-items-center rounded-full bg-cream/10 text-xs hover:bg-cream/20">
                              +
                            </button>
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              <dl className="mt-6 space-y-2 border-t border-cream/15 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-cream/60">Subtotal</dt>
                  <dd className="tabular-nums">{formatLKR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-cream/60">{form.method === "delivery" ? "Delivery (Colombo)" : "Pick up"}</dt>
                  <dd className="tabular-nums">{fee ? formatLKR(fee) : "Free"}</dd>
                </div>
                <div className="flex items-end justify-between pt-2">
                  <dt className="font-semibold">Total</dt>
                  <dd className="font-display display-wide text-3xl tabular-nums tracking-tight">{formatLKR(total)}</dd>
                </div>
              </dl>
              <button
                type="submit"
                disabled={lines.length === 0}
                className="mt-8 h-14 w-full rounded-full bg-ember text-base font-semibold text-cream transition-colors hover:bg-ember-deep disabled:cursor-not-allowed disabled:opacity-50"
              >
                Place demo order
              </button>
            </aside>
            </Reveal>
          </motion.form>
        )}
      </AnimatePresence>
        </div>
      </section>
    </>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`co-${id}`} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`co-${id}-err`} className="mt-1.5 text-sm font-medium text-ember-deep">
          {error}
        </p>
      )}
    </div>
  );
}
