import { Stage, STAGE_LABELS } from "@/lib/data";

const STAGE_STYLES: Record<Stage, string> = {
  new: "bg-card text-stone border-line",
  quote_sent: "bg-gold-dim/60 text-gold border-gold/30",
  followup_1: "bg-gold-dim/60 text-gold border-gold/30",
  followup_2: "bg-gold-dim/60 text-gold border-gold/30",
  won: "bg-win/10 text-win border-win/30",
  lost: "bg-loss/10 text-loss border-loss/30",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${STAGE_STYLES[stage]}`}
    >
      {STAGE_LABELS[stage]}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  blurb,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl font-medium tracking-tight text-cream sm:text-4xl">
        {title}
      </h2>
      {blurb && <p className="mt-4 text-base leading-relaxed text-stone">{blurb}</p>}
    </div>
  );
}
