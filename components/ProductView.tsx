"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { currency, productBySlug, type Product } from "@/lib/products";
import { collectionBySlug } from "@/lib/content";
import { useStore } from "./StoreProvider";

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b hairline">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-h-14 w-full items-center justify-between text-left text-sm font-medium">
        {title}
        <span className={`text-lg transition-transform duration-300 ${open ? "rotate-45" : ""}`} aria-hidden="true">+</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="pb-5 text-sm leading-relaxed text-muted">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const sizeChart = [
  ["XS", "86", "72", "44"],
  ["S", "92", "78", "45"],
  ["M", "98", "84", "46"],
  ["L", "104", "90", "47"],
  ["XL", "110", "96", "48"],
];

export function ProductView({ product }: { product: Product }) {
  const { add, wishlist, toggleWish } = useStore();
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(0);
  const [guide, setGuide] = useState(false);
  const saved = wishlist.includes(product.slug);
  const collection = collectionBySlug(product.collection);
  const pairs = product.pairsWith.map(productBySlug).filter(Boolean) as Product[];

  function addToBag() {
    if (!size) {
      setError(true);
      return;
    }
    add(product.slug, size);
  }

  return (
    <>
      <div className="mx-auto grid gap-10 px-0 pt-16 md:grid-cols-[1.25fr_1fr] md:gap-14 md:px-[4.5vw] md:pt-28">
        {/* Gallery */}
        <div>
          <div className="relative md:hidden">
            <div
              className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
              onScroll={(e) => {
                const el = e.currentTarget;
                setActive(Math.round(el.scrollLeft / el.clientWidth));
              }}
            >
              {product.gallery.map((src, i) => (
                <div key={src} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-surface">
                  <Image src={src} alt={i === 0 ? product.alt : `${product.name}, view ${i + 1}`} fill priority={i === 0} sizes="100vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden="true">
              {product.gallery.map((_, i) => (
                <span key={i} className={`h-1 rounded-full bg-bone transition-all ${active === i ? "w-6" : "w-1.5 opacity-50"}`} />
              ))}
            </div>
          </div>
          <div className="hidden gap-4 md:grid">
            {product.gallery.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden bg-surface ${i === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}`}
              >
                <Image src={src} alt={i === 0 ? product.alt : `${product.name}, view ${i + 1}`} fill priority={i === 0} sizes="55vw" className="object-cover" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="px-5 md:px-0">
          <div className="md:sticky md:top-28">
            <nav aria-label="Breadcrumb" className="eyebrow mb-6 flex gap-2">
              <Link href="/shop" className="hover:text-ink">Shop</Link>/
              <Link href={`/collections/${product.collection}`} className="hover:text-ink">{collection?.name}</Link>/
              <span className="text-ink">{product.category}</span>
            </nav>
            <p className="eyebrow">{product.descriptor}</p>
            <h1 className="mt-2 text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]">{product.name}</h1>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xl tabular-nums">{currency(product.price)}</p>
              <p className="text-sm text-muted">{product.color}</p>
            </div>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">{product.description}</p>

            <fieldset className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <legend className="text-sm font-medium">Size</legend>
                {product.sizes.length > 1 && (
                  <button type="button" onClick={() => setGuide(true)} className="text-xs text-muted underline underline-offset-4 hover:text-ink">
                    Size guide
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => {
                      setSize(s);
                      setError(false);
                    }}
                    className={`min-h-12 min-w-14 border px-4 text-sm transition-colors ${size === s ? "border-ink bg-ink text-bg" : "hairline hover:border-ink"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <AnimatePresence>
                {error && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mt-3 text-sm text-accent">
                    Choose a size to continue.
                  </motion.p>
                )}
              </AnimatePresence>
            </fieldset>

            <div className="mt-6 flex gap-2">
              <motion.button whileTap={{ scale: 0.98 }} type="button" onClick={addToBag} className="min-h-14 flex-1 bg-accent text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5">
                Add to bag{size ? `, size ${size}` : ""}
              </motion.button>
              <button
                type="button"
                onClick={() => toggleWish(product.slug)}
                aria-pressed={saved}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                className={`grid size-14 place-items-center border transition-colors ${saved ? "border-accent text-accent" : "hairline hover:border-ink"}`}
              >
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <p className="mt-3 text-xs text-muted">Concept piece. Adding to bag is a portfolio demo; no order is placed.</p>

            <div className="mt-8 border-t hairline">
              <Accordion title="Details" defaultOpen>
                <ul className="list-inside list-[square] space-y-1">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Material & fit">
                <p><strong className="font-medium text-ink">Material.</strong> {product.material}</p>
                <p className="mt-2"><strong className="font-medium text-ink">Fit.</strong> {product.fit}</p>
              </Accordion>
              <Accordion title="Care">
                <ul className="space-y-1">
                  {product.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Delivery & returns">
                In a real launch this would hold delivery times, duties and a returns window. For this concept, nothing ships and nothing is charged.
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {pairs.length > 0 && (
        <section className="mx-auto px-5 py-24 md:px-[4.5vw]" aria-labelledby="pairs-title">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="eyebrow">Complete the look</p>
              <h2 id="pairs-title" className="mt-2 text-3xl font-semibold tracking-tight">Worn with</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {pairs.map((p) => (
              <PairCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile sticky add */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t hairline bg-[var(--header)] px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <p className="text-xs text-muted tabular-nums">{currency(product.price)}{size ? ` · ${size}` : ""}</p>
        </div>
        <button type="button" onClick={addToBag} className="min-h-12 bg-accent px-5 text-sm font-semibold text-accent-ink">
          {size ? "Add to bag" : "Select size"}
        </button>
      </div>

      <AnimatePresence>
        {guide && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGuide(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Size guide"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-bg p-6 text-ink md:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="eyebrow">Size guide</p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight">Body measurements, cm</h2>
                </div>
                <button type="button" onClick={() => setGuide(false)} className="grid size-10 place-items-center text-2xl" aria-label="Close size guide" autoFocus>×</button>
              </div>
              <table className="mt-6 w-full text-left text-sm tabular-nums">
                <thead className="text-muted">
                  <tr className="border-b hairline">
                    <th className="py-2 font-normal">Size</th>
                    <th className="py-2 font-normal">Chest</th>
                    <th className="py-2 font-normal">Waist</th>
                    <th className="py-2 font-normal">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((r) => (
                    <tr key={r[0]} className="border-b hairline">
                      {r.map((c, i) => (
                        <td key={i} className={`py-2.5 ${i === 0 ? "font-medium" : ""}`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs leading-relaxed text-muted">Indicative concept sizing. Outerwear is cut oversized for layering; size down for a closer volume.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PairCard({ product }: { product: Product }) {
  const { add } = useStore();
  return (
    <div className="group">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-surface">
        <Image src={product.image} alt={product.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </Link>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link href={`/product/${product.slug}`} className="text-sm font-medium hover:underline">{product.name}</Link>
          <p className="text-sm text-muted tabular-nums">{currency(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => add(product.slug, product.sizes[Math.floor(product.sizes.length / 2)])}
          className="min-h-9 shrink-0 border hairline px-3 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
          aria-label={`Quick add ${product.name} in size ${product.sizes[Math.floor(product.sizes.length / 2)]}`}
        >
          + {product.sizes[Math.floor(product.sizes.length / 2)]}
        </button>
      </div>
    </div>
  );
}
