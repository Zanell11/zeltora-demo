import { SAMPLE_SMS } from "@/lib/data";
import { SectionHeader } from "./ui";

const STEPS = [
  {
    title: "Quote sent",
    timing: "Day 0",
    detail:
      "The quote goes out and Zeltora starts the clock. Nothing slips through because nothing relies on memory.",
  },
  {
    title: "SMS follow-up",
    timing: "After 24 hours",
    detail:
      "A short, personal text confirms the quote arrived and invites questions — the moment most jobs are saved.",
  },
  {
    title: "Email follow-up",
    timing: "After 3 days",
    detail:
      "A professional email restates the scope and value, with room for photos of similar completed work.",
  },
  {
    title: "Final reminder",
    timing: "After 7 days",
    detail:
      "One last respectful nudge before the quote expires. Many 'lost' jobs come back right here.",
  },
  {
    title: "Marked won or lost",
    timing: "Outcome",
    detail:
      "Every quote ends with a clear outcome, so your dashboard shows real conversion — not guesswork.",
  },
];

export function AutomationTimeline() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-line bg-pane px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Follow-up automation"
          title="The sequence runs itself."
          blurb="Once a quote is sent, Zeltora handles the chasing on a fixed rhythm. You only step in when a customer replies."
        />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <ol className="relative space-y-8 border-l border-line pl-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span
                  className={`absolute -left-[37px] top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border ${
                    i === STEPS.length - 1
                      ? "border-win bg-win/15"
                      : "border-gold bg-gold-dim"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      i === STEPS.length - 1 ? "bg-win" : "bg-gold"
                    }`}
                  />
                </span>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                  {step.timing}
                </p>
                <h3 className="mt-1 font-display text-lg font-medium text-cream">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-stone">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          {/* Sample SMS preview */}
          <div className="rounded-xl border border-line bg-card p-6 shadow-card">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-faint">
              Example — 24-hour SMS
            </p>
            <div className="mt-4 rounded-2xl rounded-bl-sm border border-gold/25 bg-gold-dim/50 p-4">
              <p className="text-sm leading-relaxed text-cream">{SAMPLE_SMS}</p>
            </div>
            <p className="mt-3 text-right text-[11px] text-faint">
              Delivered Tue 11:35 am · Sent automatically
            </p>
            <div className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-stone">
              Every message is written in your business's voice and approved by
              you before the sequence goes live.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
