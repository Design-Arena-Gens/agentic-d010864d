const features = [
  {
    title: "Hook Lab",
    description:
      "Generate viral-ready hooks, scroll-stopping intros, and cliff-hanger CTAs engineered for 3-second retention.",
    badge: "Captivate fast",
  },
  {
    title: "Script Builder",
    description:
      "Transform your niche inputs into cinematic Reels and Shorts scripts with shot lists, overlays, and retention beats.",
    badge: "Story-led selling",
  },
  {
    title: "CTA Reactor",
    description:
      "Deploy multi-step CTA flows with automation-ready link tracking so every click slides into your affiliate stack.",
    badge: "Conversion obsessed",
  },
  {
    title: "Audience Intelligence",
    description:
      "Blend persona insights, trends, and monetization ladders to launch focused campaigns that actually resonate.",
    badge: "Persona aware",
  },
];

export function FeatureHighlights() {
  return (
    <section
      id="features"
      className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-10 backdrop-blur"
    >
      <header className="max-w-2xl space-y-4">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200/80">
          Growth modules
        </span>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          A fully wired growth command center for your affiliate engine.
        </h2>
        <p className="text-base text-white/60">
          Each module compounds organic traction from Instagram, YouTube, and TikTok—aligning your short-form
          story with high-intent conversion sequences and follow-up automations.
        </p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 transition hover:border-emerald-400/60 hover:bg-slate-950/80"
          >
            <div className="absolute -top-16 right-0 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl transition group-hover:bg-emerald-400/20" />
            <p className="text-xs uppercase tracking-widest text-emerald-200/80">{feature.badge}</p>
            <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm text-white/70">{feature.description}</p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200">
              Explore workflows →
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
