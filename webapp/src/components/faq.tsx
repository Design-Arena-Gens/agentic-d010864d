const faqs = [
  {
    question: "Do I need another AI subscription to make this work?",
    answer:
      "No extra subscriptions required. Agentic includes baked-in prompt systems, automation stack recommendations, and execution-ready scripts so you can publish immediately.",
  },
  {
    question: "How do I promote across Instagram and YouTube at the same time?",
    answer:
      "Use the plan generator to spin platform-specific hooks and CTAs, then deploy the content calendar blueprint. Each slot shows which angle to remix per channel.",
  },
  {
    question: "Can I add my own affiliate offers or brand partners?",
    answer:
      "Absolutely. Swap product names, tweak persona insights, and refresh scripts with a single click. The outreach templates help you pitch and negotiate new deals fast.",
  },
  {
    question: "What if I’m starting from scratch?",
    answer:
      "Start with the default blueprint, follow the three-phase playbook, and monitor the provided metrics weekly. You’ll ship consistent short-form content and grow trust while commissions stack.",
  },
];

export function FAQ() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-10">
      <header className="mb-8 space-y-3 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200/80">FAQ</span>
        <h2 className="text-3xl font-semibold text-white">You bring the offer. Agentic handles the rest.</h2>
        <p className="text-base text-white/60">
          Launch your first affiliate campaign today and keep compounding gains every week.
        </p>
      </header>
      <dl className="grid gap-6 md:grid-cols-2">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
            <dt className="text-sm font-semibold text-white">{faq.question}</dt>
            <dd className="mt-3 text-sm text-white/70">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
