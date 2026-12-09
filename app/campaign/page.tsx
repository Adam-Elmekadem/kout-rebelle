import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CampaignFilm } from "@/components/CampaignFilm";
import { MaskText } from "@/components/Reveal";
import { Arrow } from "@/components/Mark";

export const metadata: Metadata = { title: "Campaign · Night crew", description: "The Rebelle campaign: one night, five temperatures, from a rooftop to a glacier." };

const credits = [
  ["Concept & creative direction", "Adam Elmekadem"],
  ["House", "Rebelle, a Kout Project concept"],
  ["Imagery", "AI-generated concept visuals"],
  ["Garments", "Concept designs, not manufactured"],
];

export default function CampaignPage() {
  return (
    <>
      <section className="relative flex h-[100svh] min-h-[600px] items-end overflow-hidden bg-graphite px-5 pb-14 text-bone md:px-[4.5vw]">
        <Image src="/images/alpine.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
        <div className="speed-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone/70">Campaign · Shift / 01 + Whiteout</p>
          <h1 className="display mt-4 text-[clamp(4.5rem,16vw,16rem)]">
            <MaskText text="Night crew" />
          </h1>
          <p className="mt-6 max-w-lg text-lg text-bone/80">Five stills, five temperatures. Scroll from a cold studio to minus fifteen.</p>
        </div>
      </section>

      <CampaignFilm />

      <section className="mx-auto grid gap-12 px-5 py-28 md:grid-cols-2 md:px-[4.5vw]">
        <div>
          <p className="eyebrow">Director&apos;s note</p>
          <p className="mt-6 text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-snug tracking-[-0.03em]">
            No wings, no cans, no logos. The motion lives in the slash, the crop and the light: silver catching a train window, a hood against the wind, a figure small against a ridge.
          </p>
        </div>
        <div className="md:pt-14">
          <dl className="border-t hairline">
            {credits.map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 gap-4 border-b hairline py-4 text-sm">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/lookbook" className="inline-flex min-h-13 items-center gap-2 bg-accent px-6 text-sm font-semibold text-accent-ink">
              Shop the looks <Arrow />
            </Link>
            <Link href="/journal/night-crew" className="inline-flex min-h-13 items-center gap-2 border hairline px-6 text-sm font-semibold hover:border-ink">
              Read the shoot notes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
