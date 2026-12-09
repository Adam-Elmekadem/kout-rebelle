"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { looks } from "@/lib/content";
import { productBySlug, currency } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Pinned horizontal lookbook. On small screens or reduced motion it becomes a native scroll-snap rail. */
export function LookRail({ intro = true, shoppable = false }: { intro?: boolean; shoppable?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".look-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.to(".look-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-bg" aria-label="Lookbook">
      <div ref={track} className="flex h-auto snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-16 min-[900px]:h-[100svh] min-[900px]:items-center min-[900px]:gap-[3vw] min-[900px]:overflow-visible min-[900px]:px-[4.5vw] min-[900px]:py-0 [scrollbar-width:none]">
        {intro && (
          <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center pr-6 min-[900px]:w-[32vw]">
            <p className="eyebrow">Lookbook · 05 looks</p>
            <h2 className="display mt-4 text-[clamp(3.5rem,8vw,8.5rem)]">
              No
              <br />
              forecast
              <br />
              <span className="text-ice">holds you.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              From a cold studio to a city rooftop, the last train and a glacier at 2,900 metres. Five looks, five temperatures.
            </p>
            <Link href="/lookbook" className="mt-8 inline-flex w-fit items-center gap-2 border-b border-current pb-1 text-sm font-semibold">
              Open the full lookbook →
            </Link>
          </div>
        )}
        {looks.map((look, i) => (
          <figure key={look.number} className={`relative w-[78vw] shrink-0 snap-start min-[900px]:w-[30vw] ${i % 2 ? "min-[900px]:mt-[14vh]" : "min-[900px]:-mt-[10vh]"}`}>
            <div className="relative aspect-[3/4] overflow-hidden bg-surface">
              <Image src={look.image} alt={`Look ${look.number}, ${look.title}`} fill sizes="(max-width: 900px) 78vw, 30vw" className="look-img scale-[1.18] object-cover" />
              <span className="absolute left-3 top-3 font-mono text-[11px] rounded-full bg-bone/85 px-2 py-0.5 text-ink">{look.time}</span>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">{look.number}</span>
                <span className="text-lg font-semibold tracking-tight">{look.title}</span>
              </span>
              <span className="text-xs text-muted">{look.place}</span>
            </figcaption>
            {shoppable && (
              <ul className="mt-3 space-y-1.5 border-t hairline pt-3">
                {look.products.map((slug) => {
                  const p = productBySlug(slug);
                  if (!p) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/product/${slug}`} className="flex justify-between text-sm text-muted transition-colors hover:text-ink">
                        <span>{p.name}</span>
                        <span className="tabular-nums">{currency(p.price)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </figure>
        ))}
        <div className="hidden w-[6vw] shrink-0 min-[900px]:block" aria-hidden="true" />
      </div>
      <div className="absolute inset-x-[4.5vw] bottom-8 hidden h-px bg-line min-[900px]:block" aria-hidden="true">
        <div className="look-progress h-full origin-left scale-x-0 bg-accent" />
      </div>
    </section>
  );
}
