"use client";

import { useMemo, useState } from "react";
import { LEADS, Lead, Stage } from "@/lib/data";
import { DemoBanner, Header, Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Pipeline } from "@/components/Pipeline";
import { FilterKey, LeadTable } from "@/components/LeadTable";
import { AutomationTimeline } from "@/components/AutomationTimeline";
import { Benefits, Footer } from "@/components/Benefits";
import { JobDrawer } from "@/components/JobDrawer";

const NEXT_STAGE: Partial<Record<Stage, Stage>> = {
  new: "quote_sent",
  quote_sent: "followup_1",
  followup_1: "followup_2",
  followup_2: "followup_2",
};

const FOLLOWUP_LABEL: Partial<Record<Stage, string>> = {
  new: "Quote sent",
  quote_sent: "SMS follow-up (24h)",
  followup_1: "Email follow-up (day 3)",
  followup_2: "Final reminder (day 7)",
};

export default function Page() {
  const [leads, setLeads] = useState<Lead[]>(LEADS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");

  const selected = useMemo(
    () => leads.find((l) => l.id === selectedId) ?? null,
    [leads, selectedId]
  );

  function update(id: string, fn: (lead: Lead) => Lead) {
    setLeads((prev) => prev.map((l) => (l.id === id ? fn(l) : l)));
  }

  function sendFollowUp(id: string) {
    update(id, (l) => {
      const label = FOLLOWUP_LABEL[l.stage] ?? "Manual follow-up";
      const nextStage = NEXT_STAGE[l.stage] ?? l.stage;
      return {
        ...l,
        stage: nextStage,
        lastContact: "Just now",
        nextAction:
          FOLLOWUP_LABEL[nextStage] === label
            ? "Review outcome — mark won or lost"
            : FOLLOWUP_LABEL[nextStage] ?? "Review outcome",
        history: [
          ...l.history,
          {
            id: `E-${l.history.length + 1}-${Date.now()}`,
            type: l.stage === "new" ? "quote" : "sms",
            label,
            detail: `Hi ${l.name.split(" ")[0]}, just checking in on your quote for the ${l.jobType.toLowerCase()}. Happy to answer any questions — Zeltora Demo Plumbing.`,
            date: "Just now",
          },
        ],
      };
    });
  }

  function markWon(id: string) {
    update(id, (l) => ({
      ...l,
      stage: "won",
      nextFollowUp: "—",
      nextAction: "Schedule the job",
      history: [
        ...l.history,
        {
          id: `E-${l.history.length + 1}-${Date.now()}`,
          type: "status",
          label: "Marked as Won",
          detail: "Updated in this demo preview.",
          date: "Just now",
        },
      ],
    }));
  }

  function markLost(id: string) {
    update(id, (l) => ({
      ...l,
      stage: "lost",
      nextFollowUp: "—",
      nextAction: "Add to 90-day re-engagement list",
      history: [
        ...l.history,
        {
          id: `E-${l.history.length + 1}-${Date.now()}`,
          type: "status",
          label: "Marked as Lost",
          detail: "Updated in this demo preview.",
          date: "Just now",
        },
      ],
    }));
  }

  return (
    <main>
      <DemoBanner />
      <Header />
      <Hero />
      <Metrics />
      <Pipeline leads={leads} onSelect={setSelectedId} />
      <LeadTable
        leads={leads}
        filter={filter}
        search={search}
        onFilterChange={setFilter}
        onSearchChange={setSearch}
        onSelect={setSelectedId}
      />
      <AutomationTimeline />
      <Benefits />
      <Footer />
      <JobDrawer
        lead={selected}
        onClose={() => setSelectedId(null)}
        onSendFollowUp={sendFollowUp}
        onMarkWon={markWon}
        onMarkLost={markLost}
      />
    </main>
  );
}
