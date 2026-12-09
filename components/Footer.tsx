"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, Mark } from "./Mark";
import { koutWorlds, nav } from "@/lib/content";

export function Footer() {
  const [joined, setJoined] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t hairline bg-bg pt-20 text-ink">
      <div className="mx-auto grid gap-14 px-5 md:grid-cols-12 md:px-[4.5vw]">
        <div className="md:col-span-5">
          <p className="eyebrow">Rebelle signal</p>
          <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight">New capsules, cold-weather notes and the forecast before anyone else.</h2>
          {joined ? (
            <p role="status" className="mt-6 border-l-2 border-accent pl-4 text-sm text-muted">
              Thank you. This is a portfolio preview, so no email was stored or sent.
            </p>
          ) : (
            <form
              className="mt-6 flex max-w-md border-b border-ink/40 focus-within:border-accent"
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input id="footer-email" type="email" required placeholder="Email address" className="min-h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
              <button type="submit" className="flex items-center gap-2 text-sm font-semibold">
                Join <Arrow />
              </button>
            </form>
          )}
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm md:col-span-4 md:col-start-7">
          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-muted transition-colors hover:text-ink">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Kout worlds</p>
            <ul className="space-y-2.5">
              {koutWorlds.map((w) => (
                <li key={w.name}>
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-ink">
                      {w.name} ↗
                    </a>
                  ) : (
                    <span className={w.current ? "text-ink" : "text-muted/60"}>
                      {w.name} {w.current ? "·" : <small>(soon)</small>}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="text-sm md:col-span-2">
          <p className="eyebrow mb-4">Client care</p>
          <ul className="space-y-2.5 text-muted">
            <li><Link href="/care" className="hover:text-ink">Size & care guide</Link></li>
            <li><Link href="/house#concept" className="hover:text-ink">About this concept</Link></li>
            <li><a href="https://github.com/Adam-Elmekadem" target="_blank" rel="noopener noreferrer" className="hover:text-ink">The designer ↗</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex flex-col gap-3 border-t hairline px-5 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-[4.5vw]">
        <p>© 2026 Rebelle, a Kout Project concept by Adam Elmekadem. Independent fan project, not affiliated with or endorsed by any beverage or energy brand.</p>
        <p>Concept garments · illustrative prices · no orders taken</p>
      </div>

      <div className="pointer-events-none flex select-none items-end gap-[2vw] px-[2vw] leading-none" aria-hidden="true">
        <Mark className="mb-[3vw] w-[9vw] shrink-0 text-ink/80" />
        <span className="display translate-y-[14%] whitespace-nowrap text-[22vw] italic text-ink/[0.07]">Rebelle</span>
      </div>
    </footer>
  );
}
