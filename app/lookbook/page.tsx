import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LookRail } from "@/components/LookRail";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { looks } from "@/lib/content";
import { currency, productBySlug } from "@/lib/products";

export const metadata: Metadata = { title: "Lookbook", description: "Five looks across Shift / 01 and Whiteout, every piece shoppable." };

export default function LookbookPage() {
  return (
    <>
      <PageIntro eyebrow="Lookbook · Shift / 01 + 02" title="Five temperatures" intro="From minus two on a subway platform to minus fifteen in an ice cave. Scroll sideways, then shop every piece below." />
      <LookRail intro={false} shoppable />

      <section className="mx-auto px-5 py-24 md:px-[4.5vw]" aria-labelledby="index-title">
        <h2 id="index-title" className="eyebrow mb-8">Look index</h2>
        <div className="grid gap-16">
          {looks.map((look, i) => (
            <Reveal key={look.number}>
              <article className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image src={look.image} alt={`Look ${look.number}, ${look.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <div>
                  <p className="font-mono text-sm text-accent">Look {look.number} · {look.time}</p>
                  <h3 className="display mt-3 text-[clamp(3rem,6vw,6rem)]">{look.title}</h3>
                  <p className="mt-2 text-muted">{look.place}</p>
                  <ul className="mt-8 border-t hairline">
                    {look.products.map((slug) => {
                      const p = productBySlug(slug);
                      if (!p) return null;
                      return (
                        <li key={slug} className="border-b hairline">
                          <Link href={`/product/${slug}`} className="group grid grid-cols-[56px_1fr_auto] items-center gap-4 py-3">
                            <span className="relative block aspect-[4/5] overflow-hidden bg-surface">
                              <Image src={p.image} alt="" fill sizes="56px" className="object-cover" />
                            </span>
                            <span>
                              <span className="block font-medium group-hover:underline">{p.name}</span>
                              <span className="block text-xs text-muted">{p.color}</span>
                            </span>
                            <span className="tabular-nums">{currency(p.price)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
