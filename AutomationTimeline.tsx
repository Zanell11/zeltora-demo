import { METRICS } from "@/lib/data";
import { SectionHeader } from "./ui";

export function Metrics() {
  return (
    <section id="dashboard" className="scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Dashboard preview"
          title="Every quote, accounted for."
          blurb="One screen shows what's been quoted, what's been chased, and what it's worth. No spreadsheets, no guessing."
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className={`rounded-xl border p-5 shadow-card ${
                m.highlight
                  ? "border-gold/40 bg-gold-dim/40"
                  : "border-line bg-card"
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                {m.label}
              </p>
              <p
                className={`mt-3 font-display text-3xl font-medium tracking-tight ${
                  m.highlight ? "text-gold" : "text-cream"
                }`}
              >
                {m.value}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-faint">
          Sample data — last 30 days for a demo plumbing &amp; glazing business.
        </p>
      </div>
    </section>
  );
}
