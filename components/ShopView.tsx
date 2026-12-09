"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, products, type CollectionSlug, type FilterCategory } from "@/lib/products";
import { collections } from "@/lib/content";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export function ShopView() {
  const [category, setCategory] = useState<FilterCategory>("All");
  const [collection, setCollection] = useState<"all" | CollectionSlug>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [cols, setCols] = useState<3 | 4>(4);

  const list = useMemo(() => {
    let l = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (collection === "all" || collections.find((c) => c.slug === collection)?.products.includes(p.slug)),
    );
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [category, collection, sort]);

  return (
    <>
      <div className="sticky top-16 z-30 border-y hairline bg-[var(--header)] backdrop-blur-xl md:top-[72px]">
        <div className="mx-auto flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 md:px-[4.5vw]">
          <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-1 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`relative min-h-10 shrink-0 px-3 text-sm transition-colors ${category === c ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {category === c && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-10 bg-surface" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                {c}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <label className="flex items-center gap-2">
              <span className="text-muted">Capsule</span>
              <select value={collection} onChange={(e) => setCollection(e.target.value as typeof collection)} className="min-h-10 bg-transparent pr-1 font-medium outline-none">
                <option value="all">All</option>
                {collections.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2">
              <span className="text-muted">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="min-h-10 bg-transparent pr-1 font-medium outline-none">
                <option value="featured">Featured</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
            <div className="hidden items-center gap-1 lg:flex" role="group" aria-label="Grid density">
              {[3, 4].map((n) => (
                <button key={n} type="button" onClick={() => setCols(n as 3 | 4)} aria-pressed={cols === n} className={`grid size-9 place-items-center ${cols === n ? "text-ink" : "text-muted"}`} aria-label={`${n} columns`}>
                  <span className="flex gap-0.5" aria-hidden="true">
                    {Array.from({ length: n }).map((_, i) => (
                      <span key={i} className="block h-3.5 w-1 bg-current" />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-5 py-10 md:px-[4.5vw]">
        <p className="mb-8 text-sm text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? "piece" : "pieces"}
        </p>
        <motion.div layout className={`grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={p} priority={i < 4} sizes={cols === 3 ? "(max-width: 1024px) 50vw, 33vw" : "(max-width: 1024px) 50vw, 25vw"} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-lg">No pieces match these filters.</p>
            <button type="button" onClick={() => { setCategory("All"); setCollection("all"); }} className="mt-4 text-sm underline underline-offset-4">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
