import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Size & care", description: "Rebelle size guide and garment care." };

const rows = [
  ["XS", "86", "72", "44", "28"],
  ["S", "92", "78", "45", "30"],
  ["M", "98", "84", "46", "32"],
  ["L", "104", "90", "47", "34"],
  ["XL", "110", "96", "48", "36"],
];

const care = [
  { title: "Insulated outerwear", text: "Wash cold on a gentle cycle and tumble dry low with dryer balls to restore loft. Close every zip first." },
  { title: "Metallic finishes", text: "Wipe metallic shells with a damp cloth. Avoid abrasive brushes and store hanging so the surface does not crease." },
  { title: "Knit and base layers", text: "Hand wash cold, dry flat, never on a radiator. Fleece base layers can go in the machine at 30°." },
  { title: "Boots and gloves", text: "Brush off snow and road salt the same day. Air dry away from heat with the laces loosened." },
];

export default function CarePage() {
  return (
    <>
      <PageIntro eyebrow="Client care" title="Size & care" intro="Indicative concept sizing and how we would ask you to look after each material." />
      <section className="mx-auto grid gap-16 px-5 pb-28 md:grid-cols-2 md:px-[4.5vw]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Size guide, body measurements</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm tabular-nums">
              <thead className="text-muted">
                <tr className="border-b hairline">
                  {["Size", "Chest cm", "Waist cm", "Shoulder cm", "Waist in"].map((h) => (
                    <th key={h} className="py-3 pr-4 font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]} className="border-b hairline">
                    {r.map((c, i) => (
                      <td key={i} className={`py-3 pr-4 ${i === 0 ? "font-medium" : ""}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">Between sizes? Outerwear is oversized for layering. Stay true for the intended volume, size down for a closer fit.</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Caring for your pieces</h2>
          <dl className="mt-6 border-t hairline">
            {care.map((c) => (
              <div key={c.title} className="border-b hairline py-5">
                <dt className="font-medium">{c.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
