const testimonials = [
  {
    name: "Nova Brooks",
    handle: "@novamakes",
    quote:
      "Agentic replaced my notion of scrappy workflows. Scripts now land in Airtable, Reels get edited in batches, and commissions jumped from $1.2k to $4.8k in 21 days.",
    metric: "4x revenue in 3 weeks",
  },
  {
    name: "Zara Chen",
    handle: "@zaralabs",
    quote:
      "The CTA Reactor literally prints styled DM flows. I pair them with Manychat and stay inside YouTube shorts comments to close high-ticket affiliate deals.",
    metric: "31% DM conversion",
  },
  {
    name: "Malik Grant",
    handle: "@malikbuilds",
    quote:
      "I stopped chasing trends blind. The calendar blueprint keeps my TikTok pipeline profitable while automations handle outreach and bonus delivery.",
    metric: "12 hrs saved / week",
  },
];

export function Testimonials() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/50 p-10">
      <header className="mb-8 flex flex-col gap-4 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200/80">
          Proof
        </span>
        <h2 className="text-3xl font-semibold text-white">Creators driving real affiliate profit.</h2>
        <p className="text-base text-white/60">
          From micro creators to multi-channel operators, Agentic powers monetization with clarity.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="relative flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-6"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-200/80">
              {testimonial.metric}
            </span>
            <p className="text-sm text-white/80">{testimonial.quote}</p>
            <div className="mt-auto">
              <p className="text-sm font-semibold text-white">{testimonial.name}</p>
              <p className="text-xs text-white/60">{testimonial.handle}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
