import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { articles } from "@/lib/content";

export const metadata: Metadata = { title: "Journal", description: "Cold-weather notes, design stories and campaign diaries from Rebelle." };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function JournalPage() {
  const [lead, ...rest] = [...articles].reverse();
  return (
    <>
      <PageIntro eyebrow="Journal" title="Field notes" />
      <section className="mx-auto px-5 pb-28 md:px-[4.5vw]">
        <Link href={`/journal/${lead.slug}`} className="group grid gap-8 border-t hairline pt-10 md:grid-cols-[1.4fr_1fr] md:gap-14">
          <div className="relative aspect-[16/10] overflow-hidden bg-surface">
            <Image src={lead.image} alt="" fill priority sizes="(max-width: 768px) 100vw, 60vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-end">
            <p className="eyebrow">{lead.kicker} · {fmt(lead.date)} · {lead.readTime}</p>
            <h2 className="mt-4 text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-8">{lead.title}</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">{lead.excerpt}</p>
            <span className="mt-8 text-sm font-semibold">Read the entry →</span>
          </div>
        </Link>
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08}>
              <Link href={`/journal/${a.slug}`} className="group block border-t hairline pt-6">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image src={a.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-5">{a.kicker} · {fmt(a.date)}</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">{a.title}</h2>
                <p className="mt-2 text-muted">{a.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
