export function Footer() {
  return (
    <footer className="mt-16 rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-sm text-white/60">
      <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div>
          <p className="text-base font-semibold text-white">Agentic Affiliate Studio</p>
          <p className="text-xs text-white/40">
            Built for creators, hybrids, and marketers stacking affiliate revenue through short-form content.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.2em] text-white/40">
          <a href="#studio" className="transition hover:text-emerald-200">
            Studio
          </a>
          <a href="#features" className="transition hover:text-emerald-200">
            Features
          </a>
          <a href="#playbook" className="transition hover:text-emerald-200">
            Playbook
          </a>
          <a href="mailto:hello@agentic.studio" className="transition hover:text-emerald-200">
            Contact
          </a>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Agentic. Crafted to supercharge affiliate monetization.
      </p>
    </footer>
  );
}
