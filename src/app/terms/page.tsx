import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service — Skill Nova Labs" };

export default function TermsPage() {
  return (
    <main className="px-[6vw] pb-[100px] pt-[150px]">
      <article className="mx-auto max-w-[820px]">
        <div className="mb-4 text-[13px] uppercase tracking-[3px] text-teal">Legal</div>
        <h1 className="font-display text-[clamp(36px,6vw,58px)] font-bold text-ink">Terms of Service</h1>
        <p className="mt-5 text-muted">Last updated: September 10, 2026</p>
        <div className="mt-12 space-y-8 text-[15px] leading-[1.8] text-muted">
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Project scope</h2><p>Each project is agreed based on its scope, deliverables, timeline, revision rounds, and payment terms. Work outside the agreed scope may require a separate quote.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Communication</h2><p>Clear communication helps projects move smoothly. The client is responsible for providing accurate content, feedback, access, and approvals when needed.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Payments and delivery</h2><p>Payment schedules and delivery milestones are confirmed before work begins. Final files, credentials, or launch handover may depend on completed payment.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Third-party tools</h2><p>Websites and AI systems may use third-party hosting, APIs, fonts, or software. Their availability, pricing, and terms are outside Skill Nova Labs&rsquo; direct control.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Questions</h2><p>For questions about a project or these terms, email <a className="text-teal hover:text-violet" href="mailto:skillsnova@gmail.com">skillsnova@gmail.com</a>.</p></section>
        </div>
      </article>
    </main>
  );
}
