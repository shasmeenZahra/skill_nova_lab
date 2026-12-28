

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy — Skill Nova Labs" };

export default function PrivacyPage() {
  return (
    <main className="px-[6vw] pb-[100px] pt-[150px]">
      <article className="mx-auto max-w-[820px]">
        <div className="mb-4 text-[13px] uppercase tracking-[3px] text-teal">Legal</div>
        <h1 className="font-display text-[clamp(36px,6vw,58px)] font-bold text-ink">Privacy Policy</h1>
        <p className="mt-5 text-muted">Last updated: September 10, 2026</p>
        <div className="mt-12 space-y-8 text-[15px] leading-[1.8] text-muted">
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Information we collect</h2><p>When you use the contact form, we may collect your name, email address, selected service, and project message. This information is used only to understand and respond to your enquiry.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">How information is used</h2><p>Contact submissions are used to respond to project requests, prepare relevant recommendations, and communicate about a potential collaboration. We do not sell your personal information.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Storage and security</h2><p>Information submitted through the form may be stored securely in the project database. Reasonable technical measures are used to protect it, but no internet service can guarantee absolute security.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Third-party services</h2><p>This website may link to WhatsApp, LinkedIn, Instagram, Facebook, and other external services. Their own privacy policies apply when you visit those platforms.</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold text-ink">Contact</h2><p>For privacy questions, email <a className="text-teal hover:text-violet" href="mailto:skillsnova@gmail.com">skillsnova@gmail.com</a>.</p></section>
        </div>
      </article>
    </main>
  );
}
