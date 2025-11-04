const phases = [
  {
    name: "Phase 1 · Ignite Attention",
    headline: "Turn trend scans into positioned offers.",
    bullets: [
      "Batch 5 hook + angle combos aligned with the product promise and your persona’s pain.",
      "Remix trending audio templates with branded motion overlays to protect retention.",
      "Add rapid-fire B-roll beats that showcase transformation receipts in under 12 seconds.",
    ],
    metric: "Goal: 2.5x hook retention",
  },
  {
    name: "Phase 2 · Convert Curiosity",
    headline: "Stack proof, demand, and urgency within 45 seconds.",
    bullets: [
      "Show the before/after micro-story that mirrors your audience’s daily struggle.",
      "Inject social proof overlays from user reviews, DMs, or stat-driven testimonials.",
      "Deploy the CTA Reactor to bridge to DMs, email, or direct landing pages with bonuses.",
    ],
    metric: "Goal: 30% DM reply rate",
  },
  {
    name: "Phase 3 · Compound Results",
    headline: "Automate nurture, measure revenue, scale partners.",
    bullets: [
      "Auto-sync conversions to a dashboard and trigger bonus delivery sequences.",
      "Launch bi-weekly partner check-ins with performance snapshots and upcoming hooks.",
      "Bundle the hero product with complementary offers to lift lifetime value.",
    ],
    metric: "Goal: 3.0x commission uplift",
  },
];

export function GrowthPlaybook() {
  return (
    <section
      id="playbook"
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-900 p-10"
    >
      <header className="max-w-3xl space-y-4">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200/80">
          Playbook
        </span>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          The three-phase affiliate flywheel that keeps Instagram and YouTube buyers coming in daily.
        </h2>
        <p className="text-base text-white/60">
          Follow the cadence, track the metrics that matter, and reinvest insights into upgraded creative.
          Agentic keeps each phase fueled with fresh hooks, scripts, and monetization experiments.
        </p>
      </header>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {phases.map((phase) => (
          <article
            key={phase.name}
            className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-slate-950/60 p-6"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-200/80">{phase.name}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{phase.headline}</h3>
            </div>
            <ul className="space-y-3 text-sm text-white/70">
              {phase.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="text-emerald-300">▹</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-xs font-semibold uppercase tracking-widest text-emerald-200/70">
              {phase.metric}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
