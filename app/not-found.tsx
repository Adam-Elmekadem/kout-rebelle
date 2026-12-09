import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-5 pt-24 text-center">
      <div className="speed-lines absolute inset-0 opacity-50" aria-hidden="true" />
      <p className="eyebrow relative">Error 404</p>
      <h1 className="display relative mt-4 text-[clamp(4rem,14vw,12rem)]">Whiteout.</h1>
      <p className="relative mt-4 text-muted">Visibility zero. This page is lost in the snow.</p>
      <Link href="/" className="relative mt-8 inline-flex min-h-12 items-center bg-accent px-6 text-sm font-semibold text-accent-ink">Back to Rebelle</Link>
    </section>
  );
}
