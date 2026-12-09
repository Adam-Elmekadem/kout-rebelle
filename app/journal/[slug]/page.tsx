import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingProgress } from "@/components/ReadingProgress";
import { MaskText, Reveal } from "@/components/Reveal";
import { articleBySlug, articles } from "@/lib/content";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articleBySlug(slug);
  return a ? { title: a.title, description: a.excerpt, openGraph: { images: [a.image] } } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  const idx = articles.findIndex((x) => x.slug === a.slug);
  const next = articles[(idx + 1) % articles.length];
  const date = new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <article>
      <ReadingProgress />
      <header className="mx-auto max-w-5xl px-5 pb-12 pt-32 text-center md:pt-40">
        <p className="eyebrow">{a.kicker} · {date} · {a.readTime} read</p>
        <h1 className="mt-6 text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
          <MaskText text={a.title} />
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">{a.excerpt}</p>
      </header>
      <div className="relative mx-5 aspect-[16/9] overflow-hidden bg-surface md:mx-[4.5vw]">
        <Image src={a.image} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="mx-auto max-w-2xl px-5 py-20 text-[1.08rem] leading-[1.75]">
        {a.body.map((block, i) => (
          <Reveal key={i} className="mb-8">
            {block.heading && <h2 className="mb-3 text-2xl font-semibold tracking-tight">{block.heading}</h2>}
            <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-accent" : "text-ink/85"}>{block.text}</p>
            {i === 1 && a.pullQuote && (
              <blockquote className="my-14 border-l-2 border-accent pl-6 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight tracking-tight">“{a.pullQuote}”</blockquote>
            )}
          </Reveal>
        ))}
        <p className="mt-12 border-t hairline pt-6 text-sm text-muted">Rebelle is an independent Kout Project concept, not affiliated with any beverage or energy brand. Imagery is AI-generated; garments are design concepts.</p>
      </div>
      <Link href={`/journal/${next.slug}`} className="group block border-t hairline bg-surface">
        <div className="mx-auto flex items-center justify-between gap-6 px-5 py-14 md:px-[4.5vw]">
          <div>
            <p className="eyebrow">Next entry</p>
            <p className="mt-2 text-[clamp(1.8rem,4vw,3.5rem)] font-semibold tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-3">{next.title}</p>
          </div>
          <span className="text-3xl" aria-hidden="true">→</span>
        </div>
      </Link>
    </article>
  );
}
