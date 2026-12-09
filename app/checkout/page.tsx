"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/components/StoreProvider";
import { currency, productBySlug } from "@/lib/products";

const deliveries = [
  { id: "standard", name: "Standard", note: "3 to 5 working days", price: 0 },
  { id: "express", name: "Express", note: "Next working day", price: 25 },
  { id: "basecamp", name: "Basecamp pickup", note: "Collect from the Rebelle store", price: 0 },
];
const payments = ["Card", "Digital wallet", "Pay in three"];
const steps = ["Delivery", "Payment", "Review"];

export default function CheckoutPage() {
  const { bag, subtotal, clear } = useStore();
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState(deliveries[0].id);
  const [payment, setPayment] = useState(payments[0]);
  const [done, setDone] = useState<string | null>(null);
  const ship = deliveries.find((d) => d.id === delivery)!.price;

  if (done) {
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center px-5 pt-24 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.4 }} className="grid size-20 place-items-center rounded-full bg-accent text-3xl text-accent-ink">
          ✓
        </motion.div>
        <p className="eyebrow mt-8">Concept order {done}</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-[-0.05em]">Thank you.</h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          This is where a real order confirmation would appear. Rebelle is a portfolio concept, so nothing was charged, nothing will ship and no personal data was collected.
        </p>
        <Link href="/" className="mt-10 inline-flex min-h-13 items-center bg-accent px-7 text-sm font-semibold text-accent-ink">Back to Rebelle</Link>
      </section>
    );
  }

  if (bag.length === 0) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">Your bag is empty.</h1>
        <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center bg-accent px-6 text-sm font-semibold text-accent-ink">Browse the wardrobe</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto grid gap-12 px-5 pb-28 pt-28 md:grid-cols-[1.3fr_1fr] md:px-[4.5vw] md:pt-36">
      <div>
        <p className="eyebrow">Demo checkout</p>
        <h1 className="mt-2 text-5xl font-semibold tracking-[-0.05em]">Checkout</h1>
        <p className="mt-3 max-w-lg border-l-2 border-accent pl-4 text-sm text-muted">
          Portfolio demonstration. There are no payment or address fields and no order is placed.
        </p>

        <ol className="mt-10 flex gap-2" aria-label="Checkout steps">
          {steps.map((s, i) => (
            <li key={s} className="flex-1">
              <button type="button" disabled={i > step} onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined} className="w-full text-left">
                <span className="block h-[3px] bg-line">
                  <motion.span className="block h-full bg-accent" animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
                </span>
                <span className={`mt-2 block text-xs ${i === step ? "text-ink" : "text-muted"}`}>0{i + 1} {s}</span>
              </button>
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }} className="mt-10">
            {step === 0 && (
              <fieldset>
                <legend className="mb-4 text-xl font-semibold">How should it reach you?</legend>
                <div className="grid gap-2">
                  {deliveries.map((d) => (
                    <label key={d.id} className={`flex min-h-16 cursor-pointer items-center gap-4 border px-5 transition-colors ${delivery === d.id ? "border-accent" : "hairline hover:border-ink"}`}>
                      <input type="radio" name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} className="accent-[var(--accent)]" />
                      <span className="flex-1">
                        <span className="block font-medium">{d.name}</span>
                        <span className="block text-sm text-muted">{d.note}</span>
                      </span>
                      <span className="text-sm tabular-nums">{d.price ? currency(d.price) : "Free"}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {step === 1 && (
              <fieldset>
                <legend className="mb-4 text-xl font-semibold">Payment method</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {payments.map((p) => (
                    <label key={p} className={`flex min-h-20 cursor-pointer flex-col justify-center gap-1 border px-5 transition-colors ${payment === p ? "border-accent" : "hairline hover:border-ink"}`}>
                      <input type="radio" name="payment" value={p} checked={payment === p} onChange={() => setPayment(p)} className="sr-only" />
                      <span className="font-medium">{p}</span>
                      <span className="text-xs text-muted">Preview only</span>
                    </label>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted">In a live store the payment provider&apos;s secure form would appear here. This concept never asks for card details.</p>
              </fieldset>
            )}
            {step === 2 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold">Review</h2>
                <dl className="border-t hairline text-sm">
                  <div className="flex justify-between border-b hairline py-4"><dt className="text-muted">Delivery</dt><dd>{deliveries.find((d) => d.id === delivery)!.name}</dd></div>
                  <div className="flex justify-between border-b hairline py-4"><dt className="text-muted">Payment</dt><dd>{payment} (preview)</dd></div>
                </dl>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex gap-3">
          {step > 0 && (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="min-h-13 border hairline px-6 text-sm font-semibold hover:border-ink">Back</button>
          )}
          <button
            type="button"
            onClick={() => {
              if (step < 2) setStep((s) => s + 1);
              else {
                setDone(`RB-${Math.floor(100000 + Math.random() * 900000)}`);
                clear();
              }
            }}
            className="min-h-13 flex-1 bg-accent px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
          >
            {step < 2 ? `Continue to ${steps[step + 1].toLowerCase()}` : "Place concept order"}
          </button>
        </div>
      </div>

      <aside className="h-fit bg-surface p-6 md:sticky md:top-28">
        <h2 className="text-lg font-semibold">Summary</h2>
        <ul className="mt-4">
          {bag.map((l) => {
            const p = productBySlug(l.slug)!;
            return (
              <li key={`${l.slug}-${l.size}`} className="flex gap-4 border-b hairline py-4">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-muted">Size {l.size} · Qty {l.qty}</p>
                </div>
                <p className="text-sm tabular-nums">{currency(p.price * l.qty)}</p>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{currency(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd className="tabular-nums">{ship ? currency(ship) : "Free"}</dd></div>
          <div className="flex justify-between border-t hairline pt-3 text-base font-semibold"><dt>Concept total</dt><dd className="tabular-nums">{currency(subtotal + ship)}</dd></div>
        </dl>
      </aside>
    </section>
  );
}
