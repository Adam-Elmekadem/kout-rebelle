"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Arrow, Mark } from "./Mark";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const conditions = [
  ["Temp", "-7°C"],
  ["Wind", "42 km/h NW"],
  ["Visibility", "Low"],
  ["Capsules", "Shift / 01 · 02"],
];

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        tl.to(".hero-img", { scale: 1.15, yPercent: 6, ease: "none" }, 0)
          .to(".hero-word", { xPercent: 12, skewX: -10, ease: "none" }, 0)
          .to(".hero-copy", { yPercent: -30, opacity: 0, ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-graphite text-bone" aria-labelledby="hero-title">
      <motion.div
        className="hero-img absolute inset-0"
        initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
        animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
      >
        <Image src="/images/hero.webp" alt="Model in the ice-silver Aether Puffer with a mirrored visor in a slate-blue studio" fill priority sizes="100vw" className="object-cover object-[70%_center]" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,30,44,.92)_0%,rgba(14,30,44,.55)_40%,transparent_75%),linear-gradient(0deg,rgba(14,30,44,.85),transparent_40%)]" aria-hidden="true" />
      <div className="snow absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="hero-copy absolute left-5 top-[20%] z-10 max-w-xl md:left-[4.5vw]">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ice">
          <Mark className="size-4" /> Kout Project · Cold technical streetwear
        </motion.p>
        <h1 id="hero-title" className="display mt-6 text-[clamp(3.6rem,8.5vw,8.5rem)] italic">
          {["Move beyond", "the weather."].map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" initial={{ y: "105%", skewY: 8 }} animate={{ y: 0, skewY: 0 }} transition={{ delay: 0.7 + i * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-10 flex flex-wrap gap-3">
          <Link href="/collections/whiteout" className="slash inline-flex min-h-13 items-center gap-2 bg-accent pl-8 pr-7 text-sm font-bold uppercase tracking-wider text-accent-ink transition-transform hover:-translate-y-0.5">
            Enter Whiteout <Arrow />
          </Link>
          <Link href="/shop" className="inline-flex min-h-13 items-center border border-bone/35 px-7 text-sm font-bold uppercase tracking-wider backdrop-blur-sm transition-colors hover:border-bone">
            Shop the system
          </Link>
        </motion.div>
      </div>

      <motion.dl
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute right-5 top-24 z-10 hidden border-l border-ice/30 pl-4 font-mono text-[11px] uppercase tracking-wider md:right-[4.5vw] md:block"
      >
        {conditions.map(([k, v]) => (
          <div key={k} className="flex gap-6 py-1">
            <dt className="w-20 text-ice/60">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </motion.dl>

      <p className="hero-word display pointer-events-none absolute -bottom-[0.1em] left-[-2vw] z-[5] whitespace-nowrap text-[clamp(8rem,27vw,32rem)] italic text-bone/[0.92] [-webkit-text-stroke:0]" aria-hidden="true">
        Rebelle
      </p>
    </section>
  );
}
