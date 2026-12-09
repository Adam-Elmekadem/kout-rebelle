"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Mark } from "./Mark";
import { useStore } from "./StoreProvider";
import { lockScroll } from "./SmoothScroll";
import { nav, collections } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const { count, openBag, wishlist } = useStore();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();
  const overHero = pathname === "/" || pathname === "/campaign";

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !menu);
    setSolid(y > 40);
  });

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    lockScroll(menu);
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const transparent = overHero && !solid && !menu;

  return (
    <>
      <a href="#main" className="fixed left-4 -top-20 z-[100] bg-accent px-4 py-3 text-sm font-semibold text-accent-ink focus:top-3">
        Skip to content
      </a>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          transparent ? "border-transparent bg-transparent text-bone" : "hairline bg-[var(--header)] text-ink backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-16 items-center gap-6 px-5 md:h-[72px] md:px-[4.5vw]">
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="site-menu"
            className="group flex min-h-11 items-center gap-3 text-[0.8rem] font-medium"
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ${menu ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-300 ${menu ? "w-6 -translate-y-1.5 -rotate-45" : "w-4 group-hover:w-6"}`} />
            </span>
            <span>{menu ? "Close" : "Menu"}</span>
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-7 text-[0.8rem] lg:flex">
            {nav.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href} className={`opacity-70 transition-opacity hover:opacity-100 ${pathname === item.href ? "opacity-100" : ""}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/" aria-label="Rebelle home" className="sticker absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
            <Mark className="size-6" />
            <span className="display hidden text-[1.7rem] tracking-[0.02em] sm:inline">Rebelle</span>
          </Link>

          <div className="ml-auto flex items-center gap-4 text-[0.8rem] md:gap-6">
            <Link href="/wishlist" className="hidden min-h-11 items-center sm:flex" aria-label={`Wishlist, ${wishlist.length} saved`}>
              Saved <span className="ml-1 tabular-nums opacity-60">({wishlist.length})</span>
            </Link>
            <button type="button" onClick={openBag} className="flex min-h-11 items-center gap-2" aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
                <path d="M4 8h16l-1 12H5L4 8Z" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <motion.span key={count} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="tabular-nums">
                {count}
              </motion.span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-graphite pt-24 text-ink"
          >
            <div className="speed-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative mx-auto grid min-h-[calc(100svh-6rem)] gap-12 px-5 pb-10 md:grid-cols-[1.4fr_1fr] md:px-[4.5vw]">
              <nav aria-label="Menu" className="flex flex-col justify-center">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.18 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <Link
                      href={item.href}
                      className="group flex items-baseline gap-4 py-1 display text-[clamp(3rem,9vw,7.5rem)] italic transition-colors hover:text-ice"
                    >
                      <span className="font-mono text-xs font-normal tracking-normal opacity-70">0{i + 1}</span>
                      <span className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-4">{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="flex flex-col justify-end gap-8 border-t hairline pt-8 md:border-l md:border-t-0 md:pl-10"
              >
                {collections.map((c) => (
                  <Link key={c.slug} href={`/collections/${c.slug}`} className="group grid grid-cols-[96px_1fr] items-end gap-4">
                    <span className="relative block aspect-[3/4] overflow-hidden bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.cover} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span>
                      <span className="eyebrow block">{c.season}</span>
                      <span className="mt-1 block text-2xl font-semibold tracking-tight">{c.name}</span>
                      <span className="mt-1 block text-sm opacity-80">{c.tagline}</span>
                    </span>
                  </Link>
                ))}
                <p className="text-xs leading-relaxed opacity-80">
                  Rebelle is an independent fashion concept from Kout Project. Not affiliated with any beverage or energy brand. Prices are illustrative and no orders are taken.
                </p>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
