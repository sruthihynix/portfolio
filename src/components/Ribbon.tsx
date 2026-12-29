import { portfolio } from "@/src/content/portfolio";

export function Ribbon() {
  const repeated = `${portfolio.ribbon} · ${portfolio.ribbon} · `;

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y-2 border-[var(--ink)] bg-[var(--tape)] py-2.5 text-[var(--ink)]"
    >
      <div className="ribbon-track font-display text-2xl font-black uppercase tracking-[0.06em] sm:text-[28px]">
        <span className="whitespace-nowrap pr-6">{repeated}</span>
        <span className="whitespace-nowrap pr-6">{repeated}</span>
      </div>
    </div>
  );
}
