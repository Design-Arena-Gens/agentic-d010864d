"use client";

import { useMemo, useState } from "react";
import type { AffiliatePlan, Platform } from "@/lib/generator";

type Cadence = "daily" | "3x" | "weekly";

const platformOptions: { id: Platform; label: string }[] = [
  { id: "instagram", label: "Instagram Reels" },
  { id: "youtube", label: "YouTube Shorts" },
  { id: "tiktok", label: "TikTok Vertical" },
  { id: "email", label: "Email Funnels" },
];

const toneOptions = [
  "High-energy hype",
  "Data-backed authority",
  "Relatable storytelling",
  "Luxury lifestyle",
  "Playful & bold",
  "Direct-response",
];

const cadenceOptions: { id: Cadence; label: string }[] = [
  { id: "daily", label: "Daily Publishing" },
  { id: "3x", label: "3x per Week" },
  { id: "weekly", label: "Weekly Pulse" },
];

const goals = [
  "DM me for the bonus",
  "Claim the free trial",
  "Join the private waitlist",
  "Secure the fast-track bundle",
];

const audiences = [
  "content creators",
  "freelancers scaling offers",
  "side hustlers",
  "health + wellness coaches",
  "crypto + web3 enthusiasts",
  "fitness influencers",
];

type FormState = {
  product: string;
  niche: string;
  platform: Platform;
  tone: string;
  audience: string;
  goal: string;
  cadence: Cadence;
};

const defaultState: FormState = {
  product: "Canva Pro Templates",
  niche: "digital product creators",
  platform: "instagram",
  tone: toneOptions[0],
  audience: audiences[0],
  goal: goals[0],
  cadence: "3x",
};

export function PlanGenerator() {
  const [form, setForm] = useState<FormState>(defaultState);
  const [plan, setPlan] = useState<AffiliatePlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const summary = useMemo(() => {
    if (!plan) return null;
    return [
      { label: "Hook", value: plan.hook },
      { label: "CTA", value: plan.cta },
      { label: "Angles", value: plan.valueAngles.join(" • ") },
      { label: "Automation", value: plan.automationStack.map((item) => item.name).join(", ") },
    ];
  }, [plan]);

  async function generatePlan() {
    setError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error ?? "Failed to generate plan.");
      }
      const result = (await response.json()) as AffiliatePlan;
      setPlan(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="studio" className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_25px_120px_-60px_rgba(45,212,191,0.4)] backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 self-center rounded-full bg-emerald-500/20 px-4 py-1 text-sm font-medium uppercase tracking-wide text-emerald-200 lg:self-start">
            Agentic Affiliate Studio
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Launch scroll-stopping affiliate promos in under 2 minutes.
          </h2>
          <p className="max-w-2xl text-lg text-white/60">
            Feed the assistant high-signal inputs and it outputs a complete content system—hooks, scripts, thumbnails, automation, and monetization boosts engineered for Instagram, YouTube, and beyond.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <form
            className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-inner"
            onSubmit={(event) => {
              event.preventDefault();
              generatePlan();
            }}
          >
            <fieldset className="grid gap-4">
              <label className="group relative flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Affiliate product</span>
                <input
                  type="text"
                  value={form.product}
                  onChange={(event) => setForm((prev) => ({ ...prev, product: event.target.value }))}
                  required
                  placeholder="e.g. Jasper AI, Kajabi Accelerator"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
                />
              </label>

              <label className="group relative flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Primary niche</span>
                <input
                  type="text"
                  value={form.niche}
                  onChange={(event) => setForm((prev) => ({ ...prev, niche: event.target.value }))}
                  required
                  placeholder="e.g. social media managers, fitness creators"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Platform focus</span>
                <div className="grid grid-cols-2 gap-3">
                  {platformOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, platform: option.id }))}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        form.platform === option.id
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                          : "border-white/10 bg-white/5 text-white/70 hover:border-white/30"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Audience persona</span>
                <select
                  value={form.audience}
                  onChange={(event) => setForm((prev) => ({ ...prev, audience: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
                >
                  {audiences.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Tone + vibe</span>
                <select
                  value={form.tone}
                  onChange={(event) => setForm((prev) => ({ ...prev, tone: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
                >
                  {toneOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Primary CTA</span>
                <select
                  value={form.goal}
                  onChange={(event) => setForm((prev) => ({ ...prev, goal: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
                >
                  {goals.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/70">Publishing cadence</span>
                <div className="grid grid-cols-3 gap-3">
                  {cadenceOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, cadence: option.id }))}
                      className={`rounded-xl border px-3 py-3 text-center text-sm font-medium transition ${
                        form.cadence === option.id
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                          : "border-white/10 bg-white/5 text-white/70 hover:border-white/30"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </label>
            </fieldset>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-400/70"
            >
              {loading ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                  Generating…
                </>
              ) : (
                "Generate Affiliate Plan"
              )}
            </button>

            {error ? (
              <p className="rounded-xl border border-rose-400/50 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </p>
            ) : null}
          </form>

          <div className="flex flex-col gap-6">
            {plan ? (
              <>
                <article className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <header className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold text-emerald-100">{plan.title}</h3>
                    <p className="text-sm text-emerald-200/70">
                      Handcrafted conversion path tuned for {form.platform.toUpperCase()}.
                    </p>
                  </header>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {summary?.map((item) => (
                      <div key={item.label} className="rounded-xl border border-white/5 bg-white/5 p-3">
                        <dt className="text-xs uppercase tracking-wide text-white/50">{item.label}</dt>
                        <dd className="mt-1 text-sm text-white/90">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/50 p-6">
                  <h4 className="text-lg font-semibold text-white">Creator Script Stack</h4>
                  <ol className="mt-4 space-y-3 text-sm text-white/80 marker:text-emerald-300">
                    {plan.script.map((line, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/30 text-xs font-semibold text-emerald-100">
                          {index + 1}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ol>
                </article>

                <article className="grid gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/80 lg:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                    <h5 className="text-sm font-semibold uppercase tracking-wide text-white/50">
                      Thumbnail Ideas
                    </h5>
                    <ul className="mt-3 space-y-2">
                      {plan.thumbnailIdeas.map((idea) => (
                        <li key={idea} className="flex gap-2">
                          <span className="text-emerald-300">▹</span>
                          <span>{idea}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                    <h5 className="text-sm font-semibold uppercase tracking-wide text-white/50">B-roll</h5>
                    <ul className="mt-3 space-y-2">
                      {plan.bRollPrompts.map((idea) => (
                        <li key={idea} className="flex gap-2">
                          <span className="text-emerald-300">▹</span>
                          <span>{idea}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                    <h5 className="text-sm font-semibold uppercase tracking-wide text-white/50">
                      Hashtag Matrix
                    </h5>
                    <p className="mt-3 flex flex-wrap gap-2">
                      {plan.hashtags.map((tag) => (
                        <code
                          key={tag}
                          className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-emerald-200"
                        >
                          {tag}
                        </code>
                      ))}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                    <h5 className="text-sm font-semibold uppercase tracking-wide text-white/50">CTA Boost</h5>
                    <p className="mt-3 text-white/85">{plan.cta}</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                  <h4 className="text-lg font-semibold text-white">Revenue Accelerators</h4>
                  <div className="mt-4 grid gap-5 lg:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
                      <h6 className="text-sm font-semibold uppercase tracking-wide text-white/50">
                        Monetization Plays
                      </h6>
                      <ul className="mt-3 space-y-2">
                        {plan.monetizationTips.map((tip) => (
                          <li key={tip} className="flex gap-2">
                            <span className="text-emerald-300">▹</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
                      <h6 className="text-sm font-semibold uppercase tracking-wide text-white/50">
                        Automation Stack
                      </h6>
                      <ul className="mt-3 space-y-3">
                        {plan.automationStack.map((item) => (
                          <li key={item.name} className="flex flex-col gap-1">
                            <span className="text-sm font-medium text-white">{item.name}</span>
                            <p className="text-xs text-white/60">{item.description}</p>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-semibold text-emerald-300 underline-offset-4 hover:underline"
                            >
                              Launch workflow →
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-lg font-semibold text-white">Content Calendar Blueprint</h4>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {plan.contentCalendar.map((slot) => (
                      <div
                        key={`${slot.day}-${slot.format}`}
                        className="rounded-xl border border-white/10 bg-slate-950/50 p-4"
                      >
                        <p className="text-xs uppercase tracking-widest text-emerald-200">{slot.day}</p>
                        <p className="mt-2 text-sm font-semibold text-white">{slot.format}</p>
                        <p className="mt-1 text-xs text-white/60">{slot.concept}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                  <h4 className="text-lg font-semibold text-white">Partner Outreach Scripts</h4>
                  <div className="mt-4 space-y-4">
                    {plan.outreachTemplates.map((template) => (
                      <div key={template.channel} className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-emerald-200">{template.channel}</p>
                        </div>
                        <pre className="mt-2 whitespace-pre-wrap text-xs text-white/70">{template.copy}</pre>
                      </div>
                    ))}
                  </div>
                </article>
              </>
            ) : (
              <div className="relative flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-emerald-500/40 bg-emerald-500/5 p-10 text-center text-emerald-100">
                <div className="h-14 w-14 rounded-full border border-emerald-500/60 bg-emerald-500/10" />
                <p className="max-w-lg text-lg text-emerald-100/80">
                  Lock in your variables and hit generate. You&apos;ll get platform-specific hooks, scripts, thumbnails, monetization plays, and outreach templates tailored to your niche.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
