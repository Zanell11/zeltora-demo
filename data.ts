"use client";

import { useEffect } from "react";
import { EventType, Lead, formatCurrency } from "@/lib/data";
import { StageBadge } from "./ui";

const EVENT_ICON: Record<EventType, string> = {
  quote: "Q",
  sms: "S",
  email: "E",
  call: "C",
  status: "•",
};

const EVENT_LABEL: Record<EventType, string> = {
  quote: "Quote",
  sms: "SMS",
  email: "Email",
  call: "Call",
  status: "Status",
};

export function JobDrawer({
  lead,
  onClose,
  onSendFollowUp,
  onMarkWon,
  onMarkLost,
}: {
  lead: Lead | null;
  onClose: () => void;
  onSendFollowUp: (id: string) => void;
  onMarkWon: (id: string) => void;
  onMarkLost: (id: string) => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (lead) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lead, onClose]);

  if (!lead) return null;

  const closed = lead.stage === "won" || lead.stage === "lost";

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close job detail"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Job detail for ${lead.name}`}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-line bg-pane shadow-drawer"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-line bg-pane/95 px-6 py-5 backdrop-blur">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-faint">
                {lead.id}
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium text-cream">
                {lead.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="focus-ring rounded-full border border-line px-3 py-1 text-sm text-stone hover:border-gold/40 hover:text-cream"
            >
              Close
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StageBadge stage={lead.stage} />
            <span className="font-display text-lg font-medium text-gold">
              {formatCurrency(lead.quoteValue)}
            </span>
          </div>
        </div>

        <div className="flex-1 px-6 py-6">
          {/* Customer info */}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-faint">
                Phone
              </dt>
              <dd className="mt-1 text-cream">{lead.phone}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-faint">
                Job type
              </dt>
              <dd className="mt-1 text-cream">{lead.jobType}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-faint">
                Last contact
              </dt>
              <dd className="mt-1 text-cream">{lead.lastContact}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-faint">
                Next follow-up
              </dt>
              <dd className="mt-1 text-cream">{lead.nextFollowUp}</dd>
            </div>
          </dl>

          {/* Notes */}
          <div className="mt-6 rounded-lg border border-line bg-card p-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-faint">
              Job notes
            </p>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              {lead.notes}
            </p>
          </div>

          {/* Suggested next action */}
          <div className="mt-4 rounded-lg border border-gold/30 bg-gold-dim/40 p-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-gold">
              Suggested next action
            </p>
            <p className="mt-1.5 text-sm font-medium text-cream">
              {lead.nextAction}
            </p>
          </div>

          {/* Follow-up history */}
          <div className="mt-8">
            <p className="text-[11px] uppercase tracking-[0.14em] text-faint">
              Follow-up history
            </p>
            <ol className="mt-4 space-y-5 border-l border-line pl-5">
              {lead.history.map((ev) => (
                <li key={ev.id} className="relative">
                  <span className="absolute -left-[27px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-gold/40 bg-gold-dim text-[8px] font-semibold text-gold">
                    {EVENT_ICON[ev.type]}
                  </span>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium text-cream">{ev.label}</p>
                    <p className="whitespace-nowrap text-[11px] text-faint">
                      {ev.date}
                    </p>
                  </div>
                  <p className="text-[11px] uppercase tracking-wide text-faint">
                    {EVENT_LABEL[ev.type]}
                  </p>
                  {ev.detail && (
                    <p className="mt-1 text-xs leading-relaxed text-stone">
                      {ev.detail}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Actions */}
        <div className="sticky bottom-0 border-t border-line bg-pane/95 px-6 py-4 backdrop-blur">
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              onClick={() => onSendFollowUp(lead.id)}
              disabled={closed}
              className="focus-ring flex-1 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-[#D8B25B] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send Follow-Up
            </button>
            <button
              onClick={() => onMarkWon(lead.id)}
              disabled={lead.stage === "won"}
              className="focus-ring flex-1 rounded-full border border-win/50 px-4 py-2.5 text-sm font-medium text-win transition hover:bg-win/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Mark Won
            </button>
            <button
              onClick={() => onMarkLost(lead.id)}
              disabled={lead.stage === "lost"}
              className="focus-ring flex-1 rounded-full border border-loss/50 px-4 py-2.5 text-sm font-medium text-loss transition hover:bg-loss/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Mark Lost
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-faint">
            Demo actions update this preview only — no real messages are sent.
          </p>
        </div>
      </aside>
    </div>
  );
}
