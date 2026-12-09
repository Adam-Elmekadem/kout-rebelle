import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { LookRail } from "@/components/LookRail";
import { ProductCard } from "@/components/ProductCard";
import { MaskText, Reveal } from "@/components/Reveal";
import { Arrow, Mark } from "@/components/Mark";
import { articles, collections, koutWorlds } from "@/lib/content";
import { products, productBySlug, currency } from "@/lib/products";

const system = [
  { step: "01", name: "Base", slug: "thermal-base", note: "Close to the skin. Moves moisture, keeps warmth." },
  { step: "02", name: "Mid", slug: "pressure-knit", note: "Dense knit or the Strata Vest for volume without sleeves." },
  { step: "03", name: "Shell", slug: "aether-puffer", note: "Oversized insulation, sculpted hood, silver you can see." },
  { step: "04", name: "Finish", slug: "drift-boot", note: "Boots, hood, gloves and a sling for what matters." },
];

export default function Home() {
  const featured = ["aether-puffer", "whiteout-parka", "nightshift-puffer", "glacier-shell", "vector-cargo", "drift-boot", "strata-vest", "orbit-sling"].map((s) => products.find((p) => p.slug === s)!);

  return (
    <>
      <HomeHero />

      <div className="overflow-hidden border-y hairline bg-graphite py-3" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-ice">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex">
              {["Whiteout · Shift / 02 now live", "Move beyond the weather", "From city nights to open altitude", "Silver you can see in the dark", "An independent Kout Project concept"].map((t) => (
                <span key={t} className="flex items-center gap-8 pr-8">
                  {t} <Mark className="size-3" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Manifesto */}
      <section className="relative overflow-hidden">
        <div className="speed-lines absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative mx-auto grid gap-10 px-5 py-28 md:grid-cols-12 md:px-[4.5vw] md:py-40">
          <p className="eyebrow md:col-span-3">Protection with presence</p>
          <h2 className="display text-[clamp(3rem,7vw,7.5rem)] italic md:col-span-9">
            <MaskText text="What if the outer layer felt as expressive as the person inside it?" />
          </h2>
        </div>
      </section>

      {/* Capsules */}
      <section aria-label="Capsules" className="grid md:grid-cols-2">
        {collections.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden md:aspect-[5/6]">
            <Image src={c.slug === "shift-01" ? "/images/look-rooftop.webp" : c.hero} alt={`${c.name} capsule`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent" aria-hidden="true" />
            <div className="absolute inset-0 bg-ice/0 transition-colors duration-500 group-hover:bg-ice/10" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ice">Capsule {c.number} · {c.season}</p>
              <h3 className="display mt-3 text-[clamp(3.5rem,8vw,8rem)] italic transition-transform duration-500 group-hover:translate-x-3">{c.name}</h3>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="max-w-xs text-sm text-bone/80">{c.tagline}</p>
                <span className="slash grid h-12 w-16 shrink-0 place-items-center bg-accent text-accent-ink transition-transform duration-500 group-hover:translate-x-1">
                  <Arrow />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Featured grid */}
      <section className="mx-auto px-5 py-24 md:px-[4.5vw] md:py-32" aria-labelledby="featured-title">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="featured-title" className="display text-[clamp(3rem,7vw,6.5rem)] italic">
            The system
          </h2>
          <Link href="/shop" className="inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-bold uppercase tracking-wider">
            Shop all 12 <Arrow />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.07}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Layering system */}
      <section className="border-y hairline bg-surface" aria-labelledby="layer-title">
        <div className="mx-auto px-5 py-24 md:px-[4.5vw] md:py-32">
          <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] md:items-end">
            <div>
              <p className="eyebrow">How to wear it</p>
              <h2 id="layer-title" className="display mt-4 text-[clamp(3rem,6vw,6rem)] italic">Layer by layer</h2>
            </div>
            <p className="max-w-lg leading-relaxed text-muted">Every Rebelle piece is designed as part of a larger system. Start close to the skin, build volume, finish with what keeps you moving.</p>
          </div>
          <ol className="mt-14 grid gap-px bg-line md:grid-cols-4">
            {system.map((s, i) => {
              const p = productBySlug(s.slug)!;
              return (
                <Reveal as="li" key={s.step} delay={i * 0.08} className="group bg-surface">
                  <Link href={`/product/${p.slug}`} className="block p-5">
                    <div className="flex items-baseline justify-between">
                      <span className="display text-5xl italic text-ice">{s.step}</span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{s.name}</span>
                    </div>
                    <div className="relative mt-5 aspect-square overflow-hidden bg-glacier/30">
                      <Image src={p.image} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <p className="mt-4 font-bold">{p.name} <span className="font-normal text-muted">· {currency(p.price)}</span></p>
                    <p className="mt-1 text-sm text-muted">{s.note}</p>
                  </Link>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <LookRail />

      {/* Alpine statement */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden" aria-labelledby="alpine-title">
        <Image src="/images/alpine.webp" alt="Wind-blown alpine ridges in steel-blue twilight" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite/90 via-graphite/40 to-transparent" aria-hidden="true" />
        <div className="snow absolute inset-0" aria-hidden="true" />
        <div className="relative px-5 md:px-[4.5vw]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ice">Shift / 02 · Whiteout</p>
          <h2 id="alpine-title" className="display mt-4 text-[clamp(4rem,11vw,12rem)] italic">
            No forecast
            <br />
            can hold you.
          </h2>
          <Link href="/collections/whiteout" className="slash mt-10 inline-flex min-h-13 items-center gap-2 bg-accent pl-8 pr-7 text-sm font-bold uppercase tracking-wider text-accent-ink">
            Explore Whiteout <Arrow />
          </Link>
        </div>
      </section>

      {/* Detail + journal */}
      <section className="mx-auto px-5 py-24 md:px-[4.5vw] md:py-32" aria-labelledby="journal-title">
        <div className="mb-10 flex items-end justify-between">
          <h2 id="journal-title" className="display text-5xl italic md:text-6xl">Field notes</h2>
          <Link href="/journal" className="text-sm font-bold uppercase tracking-wider underline underline-offset-4">All entries</Link>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08}>
              <Link href={`/journal/${a.slug}`} className="group block">
                <div className="slash relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image src={a.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-4">{a.kicker} · {a.readTime}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight group-hover:text-ice">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Kout worlds */}
      <section className="border-t hairline bg-surface" aria-labelledby="worlds-title">
        <div className="mx-auto grid gap-12 px-5 py-24 md:grid-cols-[1fr_1.4fr] md:px-[4.5vw]">
          <div>
            <Mark className="size-10" />
            <p className="eyebrow mt-6">Kout Project · The wider world</p>
            <h2 id="worlds-title" className="display mt-3 text-[clamp(3rem,5vw,4.8rem)] italic">
              Five worlds.
              <br />
              One question.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              What if a familiar name were a fashion house? Each Kout world is an independent concept with its own identity, garments and campaign.
            </p>
          </div>
          <ul className="border-t hairline">
            {koutWorlds.map((w) => {
              const row = (
                <>
                  <span className="font-mono text-xs text-muted">{w.number}</span>
                  <span className="text-2xl font-bold tracking-tight md:text-3xl">{w.name}</span>
                  <span className="hidden text-sm text-muted sm:block">{w.note}</span>
                  <span className="text-right text-xs uppercase tracking-wider">{w.current ? "You are here" : w.href ? "Explore ↗" : "In development"}</span>
                </>
              );
              const cls = "grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b hairline py-5 sm:grid-cols-[2.5rem_1fr_1fr_auto]";
              return (
                <li key={w.name}>
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noopener noreferrer" className={`${cls} transition-colors hover:text-ice`}>{row}</a>
                  ) : (
                    <div className={`${cls} ${w.current ? "text-ice" : "opacity-50"}`}>{row}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
