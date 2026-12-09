"use client";

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { PageIntro } from "@/components/PageIntro";
import { useStore } from "@/components/StoreProvider";
import { products } from "@/lib/products";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.slug));
  return (
    <>
      <PageIntro eyebrow="Saved" title="Your wishlist" intro="Pieces you have saved are kept in this browser only." />
      <section className="mx-auto px-5 pb-28 md:px-[4.5vw]">
        {saved.length === 0 ? (
          <div className="border-t hairline py-20 text-center">
            <p className="text-lg">Nothing saved yet.</p>
            <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center bg-accent px-6 text-sm font-semibold text-accent-ink">Browse the wardrobe</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
            {saved.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
