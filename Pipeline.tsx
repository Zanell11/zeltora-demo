"use client";

import { Lead, formatCurrency } from "@/lib/data";
import { SectionHeader, StageBadge } from "./ui";

export type FilterKey = "all" | "pending" | "won" | "lost";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "won", label: "Won" },
  { key: "lost", label: "Lost" },
];

export function matchesFilter(lead: Lead, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "won") return lead.stage === "won";
  if (filter === "lost") return lead.stage === "lost";
  return lead.stage !== "won" && lead.stage !== "lost";
}

function outcome(lead: Lead): string {
  if (lead.stage === "won") return "Won";
  if (lead.stage === "lost") return "Lost";
  return "In progress";
}

export function LeadTable({
  leads,
  filter,
  search,
  onFilterChange,
  onSearchChange,
  onSelect,
}: {
  leads: Lead[];
  filter: FilterKey;
  search: string;
  onFilterChange: (f: FilterKey) => void;
  onSearchChange: (s: string) => void;
  onSelect: (id: string) => void;
}) {
  const visible = leads.filter(
    (l) =>
      matchesFilter(l, filter) &&
      (l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.jobType.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section id="leads" className="scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Quote register"
          title="Every quote in one register."
          blurb="Filter by status or search any customer or job type. Click a row to open the full detail."
        />

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => onFilterChange(f.key)}
                className={`focus-ring rounded-full border px-4 py-1.5 text-sm transition ${
                  filter === f.key
                    ? "border-gold bg-gold text-ink font-semibold"
                    : "border-line text-stone hover:border-gold/40 hover:text-cream"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search customer or job type…"
            className="focus-ring w-full rounded-full border border-line bg-card px-4 py-2 text-sm text-cream placeholder:text-faint sm:w-72"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border border-line bg-card shadow-card">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase tracking-[0.12em] text-faint">
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Job Type</th>
                <th className="px-4 py-3 font-medium">Quote Value</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Last Follow-Up</th>
                <th className="px-4 py-3 font-medium">Next Follow-Up</th>
                <th className="px-4 py-3 font-medium">Outcome</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => onSelect(lead.id)}
                  className="cursor-pointer border-b border-line/60 transition last:border-0 hover:bg-cardhover"
                >
                  <td className="px-4 py-3.5 font-medium text-cream">
                    {lead.name}
                  </td>
                  <td className="px-4 py-3.5 text-stone">{lead.phone}</td>
                  <td className="px-4 py-3.5 text-stone">{lead.jobType}</td>
                  <td className="px-4 py-3.5 font-display font-medium text-gold">
                    {formatCurrency(lead.quoteValue)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StageBadge stage={lead.stage} />
                  </td>
                  <td className="px-4 py-3.5 text-stone">{lead.lastContact}</td>
                  <td className="px-4 py-3.5 text-stone">{lead.nextFollowUp}</td>
                  <td
                    className={`px-4 py-3.5 ${
                      lead.stage === "won"
                        ? "text-win"
                        : lead.stage === "lost"
                          ? "text-loss"
                          : "text-stone"
                    }`}
                  >
                    {outcome(lead)}
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-faint">
                    No quotes match that search. Clear the search box or choose
                    another filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
