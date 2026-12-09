"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "./StoreProvider";
import { lockScroll } from "./SmoothScroll";
import { currency, productBySlug, products } from "@/lib/products";

const FREE_SHIP = 900;

export function BagDrawer() {
  const { bag, bagOpen, closeBag, setQty, remove, subtotal, count, add, toast } = useStore();

  useEffect(() => {
    lockScroll(bagOpen);
    if (!bagOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bagOpen, closeBag]);

  const progress = Math.min(1, subtotal / FREE_SHIP);
  const suggestion = products.find((p) => !bag.some((l) => l.slug === p.slug) && p.category === "Accessories");

  return (
    <>
      <AnimatePresence>
        {bagOpen && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBag}
              aria-hidden="true"
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Your bag"
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-[460px] flex-col bg-bg text-ink shadow-2xl"
            >
              <div className="flex items-center justify-between border-b hairline px-6 py-5">
                <div>
                  <p className="eyebrow">Rebelle</p>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Bag <span className="text-muted tabular-nums">({count})</span>
                  </h2>
                </div>
                <button type="button" onClick={closeBag} className="grid size-11 place-items-center text-2xl" aria-label="Close bag" autoFocus>
                  ×
                </button>
              </div>

              <div className="border-b hairline px-6 py-4">
                <p className="text-xs text-muted">
                  {progress >= 1 ? "You have unlocked complimentary concept shipping." : `${currency(FREE_SHIP - subtotal)} away from complimentary concept shipping.`}
                </p>
                <div className="mt-2 h-[3px] w-full bg-surface">
                  <motion.div className="h-full bg-accent" animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.6 }} />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6">
                {bag.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="text-lg font-medium">Your bag is empty.</p>
                    <p className="mt-2 text-sm text-muted">Start with the capsule signature.</p>
                    <Link href="/product/aether-puffer" onClick={closeBag} className="mt-6 inline-flex min-h-12 items-center bg-accent px-6 text-sm font-semibold text-accent-ink">
                      View the Aether Puffer
                    </Link>
                  </div>
                ) : (
                  <ul>
                    <AnimatePresence initial={false}>
                      {bag.map((line) => {
                        const p = productBySlug(line.slug);
                        if (!p) return null;
                        return (
                          <motion.li
                            key={`${line.slug}-${line.size}`}
                            layout
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden border-b hairline"
                          >
                            <div className="grid grid-cols-[88px_1fr] gap-4 py-5">
                              <Link href={`/product/${p.slug}`} onClick={closeBag} className="relative aspect-[3/4] overflow-hidden bg-surface">
                                <Image src={p.image} alt={p.alt} fill sizes="88px" className="object-cover" />
                              </Link>
                              <div className="flex flex-col">
                                <div className="flex justify-between gap-3">
                                  <p className="font-medium">{p.name}</p>
                                  <p className="tabular-nums">{currency(p.price * line.qty)}</p>
                                </div>
                                <p className="mt-1 text-sm text-muted">
                                  {p.color} · Size {line.size}
                                </p>
                                <div className="mt-auto flex items-center justify-between pt-3">
                                  <div className="flex items-center border hairline">
                                    <button type="button" className="grid size-9 place-items-center" onClick={() => setQty(line.slug, line.size, line.qty - 1)} aria-label={`Decrease quantity of ${p.name}`}>
                                      −
                                    </button>
                                    <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">{line.qty}</span>
                                    <button type="button" className="grid size-9 place-items-center" onClick={() => setQty(line.slug, line.size, line.qty + 1)} aria-label={`Increase quantity of ${p.name}`}>
                                      +
                                    </button>
                                  </div>
                                  <button type="button" onClick={() => remove(line.slug, line.size)} className="text-xs text-muted underline underline-offset-4 hover:text-ink">
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                )}

                {suggestion && bag.length > 0 && (
                  <div className="my-6 flex items-center gap-4 bg-surface p-4">
                    <div className="relative size-16 shrink-0 overflow-hidden">
                      <Image src={suggestion.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="eyebrow">Complete the look</p>
                      <p className="text-sm font-medium">{suggestion.name}</p>
                    </div>
                    <button type="button" onClick={() => add(suggestion.slug, suggestion.sizes[Math.floor(suggestion.sizes.length / 2)])} className="min-h-10 border hairline px-3 text-xs font-semibold hover:border-ink">
                      Add {currency(suggestion.price)}
                    </button>
                  </div>
                )}
              </div>

              <div className="border-t hairline px-6 py-5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Concept subtotal</span>
                  <span className="text-lg font-semibold tabular-nums">{currency(subtotal)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeBag}
                  aria-disabled={bag.length === 0}
                  className={`mt-4 flex min-h-13 items-center justify-center bg-accent text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 ${bag.length === 0 ? "pointer-events-none opacity-40" : ""}`}
                >
                  Continue to demo checkout
                </Link>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">Portfolio demonstration. No payment is taken and no order is placed.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && !bagOpen && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 bg-ink px-5 py-3 text-sm text-bg shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
