import { SectionHeader } from "./ui";

const BENEFITS = [
  {
    title: "Automatic quote follow-ups",
    detail:
      "Every quote is chased on a proven 24-hour / 3-day / 7-day rhythm — without you or your office lifting a finger.",
  },
  {
    title: "Missed revenue visibility",
    detail:
      "See the dollar value sitting in unanswered quotes, and exactly which jobs are about to go cold.",
  },
  {
    title: "Simple pipeline tracking",
    detail:
      "Six clear stages from new lead to won or lost. No training required — if you can read a whiteboard, you can read this.",
  },
  {
    title: "Better response rates",
    detail:
      "A polite text the day after a quote is the single highest-converting follow-up most trades never send.",
  },
  {
    title: "Less admin for the owner",
    detail:
      "Stop keeping the follow-up list in your head. Zeltora remembers every quote so your evenings are yours again.",
  },
  {
    title: "Built around your workflow",
    detail:
      "Stages, timing and message wording are customised to how your business actually quotes and books work.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="What your business gets"
          title="Less chasing. More booked work."
          blurb="Zeltora is built for owners who quote good work and lose it to silence — not to competitors."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-xl border border-line bg-card p-6 shadow-card transition hover:border-gold/30"
            >
              <span className="mb-4 block h-px w-8 bg-gold" />
              <h3 className="font-display text-lg font-medium text-cream">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">{b.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-pane px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-7xl text-center">
        <p className="font-display text-2xl font-medium text-cream">
          Ready to see it with your jobs in it?
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone">
          Reply to the email this demo came from, and we'll set up a version of
          Zeltora using your real quote workflow — usually within a week.
        </p>
        <a
          href="#top"
          className="focus-ring mt-8 inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:bg-[#D8B25B]"
        >
          Back to top
        </a>
        <div className="mt-12 border-t border-line pt-6 text-xs text-faint">
          <p>
            Zeltora Follow-Up CRM — preview demo with sample data. No real
            customers, messages or payments are involved.
          </p>
        </div>
      </div>
    </footer>
  );
}
