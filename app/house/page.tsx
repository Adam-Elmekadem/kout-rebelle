import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Arrow, Mark } from "@/components/Mark";

export const metadata: Metadata = { title: "Our world", description: "The idea, values and chapters behind Rebelle, an independent Kout Project cold-weather streetwear concept." };

const values = [
  { n: "01", title: "Take up space.", text: "Oversized forms create room for layering, movement and a stronger outline." },
  { n: "02", title: "Catch the light.", text: "Silver surfaces and reflective lines connect every piece to the city after dark." },
  { n: "03", title: "Keep moving.", text: "Utility and attitude belong together. Each piece is designed as part of a larger system." },
];

const chapters = [
  { year: "Seed", title: "Speed and after dark", text: "What if an icon of energy, speed and late nights became a clothing house? The first sketch was fast and scarlet." },
  { year: "Turn", title: "Into the cold", text: "The scarlet was retired. Motion moved into a diagonal slash and a glint of silver. The world got colder and more technical." },
  { year: "01", title: "Shift / 01", text: "Eight pieces from city to altitude: the Aether Puffer, Nightshift, Glacier Shell, Vector Cargo and the layers and carry around them." },
  { year: "02", title: "Whiteout", text: "The system goes higher: a knee-length parka, a grid-fleece base, a balaclava hood and a boot for deep snow." },
  { year: "Next", title: "Other temperatures", text: "Future campaigns may move from blue twilight into other weather worlds, keeping the R/slash and the motion-led voice." },
];

export default function HousePage() {
  return (
    <>
      <PageIntro eyebrow="The world of Rebelle" title="No forecast can hold you" intro="An independent study in cold-weather streetwear, made for people who refuse to stand still." />

      <section className="slash relative mx-5 aspect-[16/9] overflow-hidden md:mx-[4.5vw] md:aspect-[21/9]">
        <Image src="/images/alpine.webp" alt="Wind-blown alpine ridges in blue twilight" fill priority sizes="100vw" className="object-cover" />
        <div className="snow absolute inset-0" aria-hidden="true" />
      </section>

      <section className="mx-auto grid gap-px bg-line px-0 my-28 md:mx-[4.5vw] md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.n} delay={i * 0.08} className="bg-bg p-8 md:p-10">
            <p className="font-mono text-xs text-ice">{v.n}</p>
            <h2 className="display mt-4 text-5xl italic">{v.title}</h2>
            <p className="mt-4 leading-relaxed text-muted">{v.text}</p>
          </Reveal>
        ))}
      </section>

      <section className="border-y hairline bg-surface py-24" aria-labelledby="chapters-title">
        <div className="mx-auto px-5 md:px-[4.5vw]">
          <h2 id="chapters-title" className="display text-[clamp(3.5rem,8vw,8rem)] italic">Chapters</h2>
          <ol className="mt-12">
            {chapters.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.05} className="group grid gap-4 border-t hairline py-8 md:grid-cols-[10rem_1fr_1.4fr] md:items-baseline">
                <span className="font-mono text-sm text-ice">{c.year}</span>
                <span className="text-3xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-3">{c.title}</span>
                <span className="leading-relaxed text-muted">{c.text}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid items-center gap-12 px-5 py-28 md:grid-cols-2 md:px-[4.5vw]">
        <div className="relative grid aspect-square place-items-center overflow-hidden bg-glacier">
          <Image src="/images/detail-frost.webp" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-50" />
          <Mark className="relative w-2/5 text-bone" />
        </div>
        <div>
          <h2 className="display text-[clamp(3rem,6vw,5.5rem)] italic">The R/slash.</h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            A heavy block R with a diagonal interruption: a cue for changing direction. It appears small on a garment, in navigation, or as a campaign signature. No wings, no bulls, nothing borrowed.
          </p>
          <Link href="/journal/the-r-and-the-slash" className="mt-8 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-bold uppercase tracking-wider">
            Read: The R and the slash <Arrow />
          </Link>
        </div>
      </section>

      <section id="concept" className="scroll-mt-24 bg-accent text-accent-ink">
        <div className="mx-auto grid gap-10 px-5 py-20 md:grid-cols-[1fr_1.5fr] md:px-[4.5vw]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] opacity-70">About this concept</p>
            <h2 className="display mt-3 text-5xl italic">An independent fan project.</h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed">
            <p>
              Rebelle is part of <strong>Kout Project</strong>, a portfolio series by designer and developer Adam Elmekadem that asks: what if a familiar name were a fashion house?
            </p>
            <p>
              It is a work of design fiction and parody. Rebelle is not affiliated with, sponsored by or endorsed by any beverage or energy brand. Its name, R/slash mark, garments, prices and imagery are original concept work; the images are AI-generated, the garments have not been manufactured, and no performance claims are tested.
            </p>
            <p>The bag and checkout are interface demonstrations. Nothing is sold, no payment is taken and nothing is stored beyond your own browser.</p>
            <a href="https://github.com/Adam-Elmekadem" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-current pb-1 font-semibold">
              Contact the creator on GitHub <Arrow />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
