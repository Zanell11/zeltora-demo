"use client";

import {
  Lead,
  Stage,
  STAGE_LABELS,
  STAGE_ORDER,
  formatCurrency,
} from "@/lib/data";
import { SectionHeader } from "./ui";

export function Pipeline({
  leads,
  onSelect,
}: {
  leads: Lead[];
  onSelect: (id: string) => void;
}) {
  return (
    <section id="pipeline" className="scroll-mt-24 border-y border-line bg-pane px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="CRM pipeline"
          title="See where every job is stuck."
          blurb="Each quote moves through the follow-up sequence automatically. Click any card to open the full job detail."
        />
        <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
          <div className="grid min-w-[1080px] grid-cols-6 gap-3">
            {STAGE_ORDER.map((stage) => {
              const items = leads.filter((l) => l.stage === stage);
              const total = items.reduce((s, l) => s + l.quoteValue, 0);
              return (
                <div key={stage} className="flex flex-col">
                  <div className="mb-3 flex items-baseline justify-between border-b border-line pb-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.12em] ${columnTone(stage)}`}
                    >
                      {STAGE_LABELS[stage]}
                    </span>
                    <span className="text-[11px] text-faint">
                      {items.length} · {formatCurrency(total)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {items.map((lead) => (
                      <button
                        key={lead.id}
                        onClick={() => onSelect(lead.id)}
                        className="focus-ring rounded-lg border border-line bg-card p-3.5 text-left shadow-card transition hover:border-gold/40 hover:bg-cardhover"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-cream">
                            {lead.name}
                          </p>
                          <p className="font-display text-sm font-medium text-gold">
                            {formatCurrency(lead.quoteValue)}
                          </p>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-stone">
                          {lead.jobType}
                        </p>
                        <div className="mt-3 space-y-1 border-t border-line pt-2.5 text-[11px] text-faint">
                          <p>
                            <span className="text-stone">Last contact:</span>{" "}
                            {lead.lastContact}
                          </p>
                          <p>
                            <span className="text-stone">Next:</span>{" "}
                            {lead.nextAction}
                          </p>
                        </div>
                      </button>
                    ))}
                    {items.length === 0 && (
                      <div className="rounded-lg border border-dashed border-line p-4 text-center text-xs text-faint">
                        No jobs here right now
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-2 text-xs text-faint sm:hidden">
          Swipe sideways to see all pipeline stages.
        </p>
      </div>
    </section>
  );
}

function columnTone(stage: Stage): string {
  if (stage === "won") return "text-win";
  if (stage === "lost") return "text-loss";
  if (stage === "new") return "text-stone";
  return "text-gold";
}
