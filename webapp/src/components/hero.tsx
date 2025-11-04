import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-black px-6 py-24 shadow-[0_40px_120px_-60px_rgba(94,234,212,0.45)] sm:px-12 lg:px-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-12 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-400/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-emerald-500/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">
          Affiliate Ops Engine
        </div>
        <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Build a profit-ready affiliate funnel in minutes, not weeks.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-white/70">
          Agentic is your AI marketing studio for short-form creators. Craft Reels, Shorts, and TikTok
          promos that convert, package irresistible CTAs, and automate the back-end workflow so you can
          scale partnerships without burning out.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#studio"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Launch the AI Studio
          </Link>
          <Link
            href="#playbook"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-200/60 hover:text-emerald-200"
          >
            View the growth playbook →
          </Link>
        </div>
        <dl className="mt-14 grid gap-6 text-left text-white/70 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <dt className="text-xs uppercase tracking-wide text-white/60">Average CTR</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">8.2%</dd>
            <p className="mt-2 text-xs text-white/50">Optimized CTA flows across vertical video campaigns.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <dt className="text-xs uppercase tracking-wide text-white/60">Creator time saved</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">12 hrs/wk</dd>
            <p className="mt-2 text-xs text-white/50">Automated scripting + outreach sequences via AI.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <dt className="text-xs uppercase tracking-wide text-white/60">Average commission lift</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">3.4x</dd>
            <p className="mt-2 text-xs text-white/50">Brand-aligned touchpoints that compound conversion.</p>
          </div>
        </dl>
      </div>
    </section>
  );
}
