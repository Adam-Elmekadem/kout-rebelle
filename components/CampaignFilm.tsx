"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const chapters = [
  { time: "-4°", title: "Visor", text: "A cold room, a mirrored visor and the Aether Puffer. The signature, before the night begins.", image: "/images/hero.webp" },
  { time: "-7°", title: "Rooftop", text: "Blue hour over the city, snow starting. Silver volume and a cargo built to move.", image: "/images/look-rooftop.webp" },
  { time: "-2°", title: "Last train", text: "Fluorescent light, a train blurring past, reflective seams glowing navy.", image: "/images/look-subway.webp" },
  { time: "-5°", title: "Night crew", text: "The riverside at one in the morning. Glacier Shell and Nightshift side by side.", image: "/images/city-campaign.webp" },
  { time: "-15°", title: "Ice cave", text: "2,900 metres. Translucent panels, translucent walls. Whiteout begins here.", image: "/images/look-icecave.webp" },
];

export function CampaignFilm() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const frames = gsap.utils.toArray<HTMLElement>(".film-frame");
        const texts = gsap.utils.toArray<HTMLElement>(".film-text");
        gsap.set(frames.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(texts.slice(1), { autoAlpha: 0, y: 40 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: `+=${chapters.length * 100}%`,
            pin: true,
            scrub: 0.8,
          },
        });

        chapters.forEach((_, i) => {
          if (i === 0) return;
          tl.to(frames[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, i)
            .fromTo(frames[i].querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 1.4, ease: "power2.out" }, i)
            .to(texts[i - 1], { autoAlpha: 0, y: -40, duration: 0.4 }, i)
            .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.5 }, i + 0.4)
            .to(".film-bar", { scaleX: (i + 1) / chapters.length, duration: 1, ease: "none" }, i);
        });
        tl.to({}, { duration: 0.6 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative bg-graphite text-bone">
      <div className="relative h-[100svh] overflow-hidden max-md:h-auto">
        {chapters.map((c, i) => (
          <div key={c.time} className="film-frame absolute inset-0 overflow-hidden max-md:relative max-md:h-[80svh] motion-reduce:relative motion-reduce:h-[90svh]">
            <Image src={c.image} alt={`${c.title}, ${c.time}`} fill sizes="100vw" priority={i === 0} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" aria-hidden="true" />
            {/* Fallback text for small screens and reduced motion */}
            <div className="absolute inset-x-5 bottom-10 md:hidden">
              <p className="font-mono text-4xl text-accent">{c.time}</p>
              <p className="mt-2 text-2xl font-semibold">{c.title}</p>
              <p className="mt-2 text-sm text-bone/80">{c.text}</p>
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 hidden md:block motion-reduce:hidden">
          {chapters.map((c, i) => (
            <div key={c.time} className="film-text absolute bottom-[12vh] left-[4.5vw] max-w-xl">
              <p className="font-mono text-[clamp(3rem,8vw,7rem)] leading-none tracking-tight text-accent">{c.time}</p>
              <h2 className="display mt-4 text-[clamp(3rem,6vw,6rem)]">{c.title}</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-bone/85">{c.text}</p>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-bone/60">
                Chapter {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
              </p>
            </div>
          ))}
          <div className="absolute inset-x-[4.5vw] bottom-8 h-px bg-bone/20">
            <div className="film-bar h-full origin-left bg-accent" style={{ transform: `scaleX(${1 / chapters.length})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
