"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { currency, type Product } from "@/lib/products";
import { useStore } from "./StoreProvider";

export function ProductCard({ product, priority = false, sizes = "(max-width: 768px) 50vw, 25vw" }: { product: Product; priority?: boolean; sizes?: string }) {
  const { wishlist, toggleWish } = useStore();
  const saved = wishlist.includes(product.slug);
  const second = product.gallery.find((g) => g !== product.image);

  return (
    <article className="group relative">
      <Link href={`/product/${product.slug}`} className="block" aria-label={`${product.name}, ${currency(product.price)}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
          {second && (
            <Image
              src={second}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          {product.label && (
            <span className="absolute left-3 top-3 bg-bg/80 px-2 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur">
              {product.label}
            </span>
          )}
          <span className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between bg-bg/85 px-3 py-2.5 text-xs font-medium opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View piece <span aria-hidden="true">→</span>
          </span>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{product.descriptor}</p>
            <h3 className="mt-1 text-[0.95rem] font-medium">{product.name}</h3>
          </div>
          <p className="text-sm tabular-nums">{currency(product.price)}</p>
        </div>
      </Link>
      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={() => toggleWish(product.slug)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        className="absolute right-2 top-2 grid size-10 place-items-center text-ink"
      >
        <svg viewBox="0 0 24 24" className="size-5 drop-shadow" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill={saved ? "var(--accent)" : "none"} stroke={saved ? "var(--accent)" : "currentColor"} strokeWidth="1.5" />
        </svg>
      </motion.button>
    </article>
  );
}
