import { MaskText } from "./Reveal";

export function PageIntro({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="relative mx-auto overflow-hidden px-5 pb-12 pt-32 md:px-[4.5vw] md:pb-16 md:pt-40">
      <div className="speed-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <p className="eyebrow relative">{eyebrow}</p>
      <h1 className="display relative mt-4 text-[clamp(3.5rem,10vw,10rem)]">
        <MaskText text={title} />
      </h1>
      {intro && <p className="relative mt-6 max-w-xl text-base leading-relaxed text-muted">{intro}</p>}
      {children}
    </header>
  );
}
