import { FAQ } from "@/components/faq";
import { FeatureHighlights } from "@/components/feature-highlights";
import { Footer } from "@/components/footer";
import { GrowthPlaybook } from "@/components/growth-playbook";
import { Hero } from "@/components/hero";
import { PlanGenerator } from "@/components/plan-generator";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050d0a]">
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <Hero />
        <FeatureHighlights />
        <PlanGenerator />
        <GrowthPlaybook />
        <Testimonials />
        <FAQ />
        <Footer />
      </main>
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.25),_transparent_65%)]" />
    </div>
  );
}
