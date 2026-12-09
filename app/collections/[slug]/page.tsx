import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { MaskText, Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/Mark";
import { collectionBySlug, collections, looks } from "@/lib/content";
import { productBySlug, type Product } from "@/lib/products";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  return c ? { title: `${c.name} · ${c.season}`, description: c.intro, openGraph: { images: [c.hero] } } : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  if (!c) notFound();
  const items = c.products.map(productBySlug).filter(Boolean) as Product[];
  const other = collections.find((x) => x.slug !== c.slug)!;
  const capsuleLooks = looks.filter((l) => l.products.some((p) => c.products.includes(p))).slice(0, 3);

  return (
    <>
      <section className="relative h-[92svh] min-h-[600px] overflow-hidden bg-graphite text-bone">
        <Image src={c.hero} alt={`${c.name} campaign`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" aria-hidden="true" />
        <div className="absolute inset-x-5 bottom-10 md:inset-x-[4.5vw] md:bottom-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone/70">
            Capsule {c.number} · {c.season}
          </p>
          <h1 className="display mt-3 text-[clamp(3.5rem,11vw,12rem)]">
            <MaskText text={c.name} />
          </h1>
          <p className="mt-4 max-w-lg text-lg text-bone/85">{c.tagline}</p>
        </div>
      </section>

      <section className="mx-auto grid gap-12 px-5 py-24 md:grid-cols-12 md:px-[4.5vw] md:py-32">
        <div className="md:col-span-4">
          <p className="eyebrow">The capsule</p>
          <ul className="mt-6 flex gap-2" aria-label="Palette">
            {c.palette.map((sw) => (
              <li key={sw.hex} className="text-center">
                <span className="block size-12 border hairline" style={{ background: sw.hex }} />
                <span className="mt-2 block w-14 text-[10px] leading-tight text-muted">{sw.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-8">
          <p className="text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-snug tracking-[-0.03em]">{c.intro}</p>
          <div className="mt-10 grid gap-6 text-[0.95rem] leading-relaxed text-muted md:grid-cols-2">
            {c.story.map((para, i) => (
              <Reveal key={i} delay={i * 0.08} as="p">{para}</Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto px-5 pb-24 md:px-[4.5vw]" aria-labelledby="pieces-title">
        <div className="mb-10 flex items-end justify-between border-t hairline pt-8">
          <h2 id="pieces-title" className="text-3xl font-semibold tracking-tight">
            The pieces <span className="text-muted">({items.length})</span>
          </h2>
          <Link href="/shop" className="text-sm font-semibold underline underline-offset-4">Shop all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.06}>
              <ProductCard product={p} priority={i < 4} />
            </Reveal>
          ))}
        </div>
      </section>

      {capsuleLooks.length > 0 && (
        <section className="border-t hairline bg-surface py-24" aria-labelledby="looks-title">
          <div className="mx-auto px-5 md:px-[4.5vw]">
            <div className="mb-10 flex items-end justify-between">
              <h2 id="looks-title" className="text-3xl font-semibold tracking-tight">Seen in the lookbook</h2>
              <Link href="/lookbook" className="text-sm font-semibold underline underline-offset-4">All looks</Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {capsuleLooks.map((l) => (
                <Link key={l.number} href="/lookbook" className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={l.image} alt={`Look ${l.number}, ${l.title}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-3 flex gap-3 text-sm">
                    <span className="font-mono text-accent">{l.number}</span> {l.title} <span className="ml-auto text-muted">{l.place}</span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Link href={`/collections/${other.slug}`} className="group relative block h-[60vh] overflow-hidden bg-graphite text-bone">
        <Image src={other.hero} alt="" fill sizes="100vw" className="object-cover opacity-60 transition-all duration-1000 group-hover:scale-105 group-hover:opacity-80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em]">Next capsule · {other.number}</p>
          <p className="display mt-3 text-[clamp(3.5rem,10vw,10rem)]">{other.name}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm">Continue <Arrow /></span>
        </div>
      </Link>
    </>
  );
}
