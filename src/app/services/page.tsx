import type { Metadata } from "next";
import Link from "next/link";
import { IconCode, IconPalette, IconBot, IconArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Services — Skillnova" };

const services = [
  {
    Icon: IconCode,
    accent: "teal",
    title: "Development & AI",
    desc: "Modern websites, web apps, and custom AI systems built to work as hard as they look.",
    items: [
      "Websites & web apps (React, Next.js)",
      "Autonomous AI agents & automation",
      "AI chatbots & RAG systems",
      "Performance & SEO-ready builds",
      "Ongoing maintenance & updates",
    ],
  },
  {
    Icon: IconPalette,
    accent: "violet",
    title: "Design & Video",
    desc: "Branding, social content, and edited video that make a small business look established.",
    items: ["Logos & brand identity", "Social media posts & banners", "Video editing & reels", "Monthly content packages"],
  },
];

const aiCapabilities = [
  "Autonomous AI Agents",
  "Custom AI Chatbots",
  "RAG Systems (AI + your data)",
  "Workflow Automation",
  "API & Tool Integrations",
  "AI-Powered Dashboards",
  "Document & Data Processing Bots",
  "Multi-Step Task Agents",
];

const steps = [
  { title: "Message", desc: "Send a message with what you need — a site, an AI system, or a design." },
  { title: "Discuss", desc: "A short chat to understand goals, timeline, and budget." },
  { title: "Build", desc: "Work begins, with updates shared along the way — no silent disappearing." },
  { title: "Deliver", desc: "Final delivery, plus a round of revisions to get it exactly right." },
];

const work = [
  {
    href: "https://new-portfolio-ten-lemon.vercel.app/#projects",
    tag: "Portfolio",
    title: "Full-Stack & AI Projects",
    desc: "A collection of development and AI work — websites, apps, and AI-powered tools, with details on each build.",
    cta: "View portfolio",
  },
  {
    href: "https://the-urban-grill.vercel.app/",
    tag: "Restaurant Website",
    title: "The Urban Grill",
    desc: "A full restaurant site for a Karachi steakhouse — story, menu, reservation form, and reviews, built to feel premium.",
    cta: "View project",
  },
  {
    href: "https://codeverse-lake.vercel.app/",
    tag: "Ed-Tech Platform",
    title: "CodeVerse Academy",
    desc: "A tech education platform for kids and teens (ages 8–18), covering web development and AI programs.",
    cta: "View project",
  },
  {
    href: "https://ghouri-nexus-2.vercel.app/",
    tag: "Software House Site",
    title: "Ghouri Nexus",
    desc: "A multi-page business site for a software house and gaming studio — services, portfolio, and a full contact flow.",
    cta: "View project",
  },
  {
    href: "https://neon-work.vercel.app/",
    tag: "Experiment",
    title: "Neon Work",
    desc: "A smaller build used to test layout and interaction ideas before rolling them into bigger projects.",
    cta: "View project",
  },
  {
    href: "/contact",
    tag: "Design & Video",
    title: "Brand & Content Samples",
    desc: "Ask for the design and video portfolio directly — sent over based on the kind of project you have in mind.",
    cta: "Request samples",
  },
];

const pricing = [
  {
    title: "Design & Video",
    price: "$10",
    unit: "/ starting",
    items: ["Social media posts & banners", "Logo & brand basics", "Short video edits & reels", "Monthly packages available"],
    href: "/contact?service=Design",
  },
  {
    title: "Websites & AI",
    price: "$40",
    unit: "/ starting",
    items: ["Custom website or web app", "AI chatbot & autonomous agent integration", "Responsive, SEO-ready build", "One round of revisions included"],
    href: "/contact?service=Website",
  },
];

export default function Services() {
  return (
    <>
      <div className="relative z-10 text-center px-[6vw] pt-[150px] pb-[70px]">
        <div className="text-[13px] tracking-[3px] uppercase text-teal mb-[18px]">Services</div>
        <h1 className="font-display font-bold text-[clamp(32px,6vw,58px)] leading-[1.1] max-w-[820px] mx-auto">
          Development, design, and video — <span className="grad-text">done properly</span>.
        </h1>
        <p className="mt-5 text-muted max-w-[600px] mx-auto leading-relaxed">
          Every project is handled personally, start to finish. No handoffs, no diluted quality.
        </p>
      </div>

      <section className="px-[6vw] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map(({ Icon, accent, title, desc, items }, index) => {
            const id = index === 0 ? "development-ai" : "design-video";
            return (
              <div key={title} id={id} className="relative overflow-hidden bg-panel border border-line rounded-[20px] p-9 transition-transform hover:-translate-y-1.5">
                <div className={`absolute top-0 left-0 w-full h-[3px] ${accent === "teal" ? "bg-teal" : "bg-violet"}`} />
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-[22px] bg-white/5">
                  <Icon className={`w-6 h-6 ${accent === "teal" ? "text-teal" : "text-violet"}`} />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">{title}</h3>
                <p className="text-muted text-[14.5px] leading-relaxed mb-[18px]">{desc}</p>
                <ul className="flex flex-col gap-2">
                  {items.map((item) => (
                    <li key={item} className="text-[13.5px] flex gap-2 items-center">
                      <span className={`w-[5px] h-[5px] rounded-full shrink-0 ${accent === "teal" ? "bg-teal" : "bg-violet"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-[6vw] py-[60px]">
        <div className="rounded-[24px] p-11 flex items-center gap-9 flex-wrap border" style={{ background: "linear-gradient(120deg, rgba(76,224,210,0.08), rgba(139,127,255,0.08))", borderColor: "rgba(76,224,210,0.3)" }}>
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
            <IconBot className="w-8 h-8 text-teal" />
          </div>
          <div>
            <h3 className="text-2xl font-display font-semibold mb-2.5">Not just websites — AI systems that actually do things.</h3>
            <p className="text-muted max-w-[560px] leading-relaxed">
              Beyond standard web development, this is where the work goes further than most: custom AI agents and automation that handle real tasks on their own, not just chat widgets bolted onto a site.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6">
          {aiCapabilities.map((c, i) => (
            <div key={c} className={`p-[18px] rounded-[14px] text-center text-sm bg-panel border ${i === 0 ? "border-amber bg-amber/[0.06]" : "border-line"}`}>
              {c}
            </div>
          ))}
        </div>
      </section>

      <section className="px-[6vw] py-[100px]">
        <div className="max-w-[640px] mb-14">
          <div className="text-[13px] tracking-[3px] uppercase text-teal mb-3.5">Process</div>
          <h2 className="font-display font-bold text-[clamp(28px,4vw,44px)] leading-tight">How a project actually happens.</h2>
          <p className="text-muted mt-4 leading-relaxed">No confusing back-and-forth — just a clear, simple process from first message to delivery.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="p-[28px] border border-line rounded-2xl bg-panel">
              <span className="font-display font-bold text-[34px] grad-text block mb-3">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="text-base font-semibold mb-2">{s.title}</h4>
              <p className="text-[13.5px] text-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[6vw] py-[60px]">
        <div className="max-w-[640px] mb-14">
          <div className="text-[13px] tracking-[3px] uppercase text-teal mb-3.5">Selected work</div>
          <h2 className="font-display font-bold text-[clamp(28px,4vw,44px)] leading-tight">A few places to see the work directly.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {work.map((w) => (
            <Link
              key={w.title}
              href={w.href}
              target={w.href.startsWith("http") ? "_blank" : undefined}
              rel={w.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="bg-panel border border-line rounded-[20px] p-9 flex flex-col gap-3.5 transition-all hover:-translate-y-1 hover:border-teal"
            >
              <span className="text-[11px] tracking-[1.5px] uppercase text-teal">{w.tag}</span>
              <h3 className="text-[22px] font-display font-semibold">{w.title}</h3>
              <p className="text-muted text-[14.5px] leading-relaxed">{w.desc}</p>
              <span className="text-[13.5px] text-violet flex items-center gap-1.5 mt-1.5">
                {w.cta} <IconArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-[6vw] py-[100px]">
        <div className="max-w-[640px] mb-14">
          <div className="text-[13px] tracking-[3px] uppercase text-teal mb-3.5">Pricing</div>
          <h2 className="font-display font-bold text-[clamp(28px,4vw,44px)] leading-tight">Simple starting points — every quote is tailored.</h2>
          <p className="text-muted mt-4 leading-relaxed">These are starting ranges. The final quote depends on scope, but there are no hidden surprises.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pricing.map((p) => (
            <Link key={p.title} href={p.href} className="border border-line rounded-[20px] p-9 bg-panel flex flex-col transition-all hover:-translate-y-1 hover:border-teal">
              <h4 className="text-lg font-semibold mb-1.5">{p.title}</h4>
              <div className="font-display font-bold text-[32px] my-2.5">
                {p.price}
                <span className="text-[13px] text-muted font-body font-normal"> {p.unit}</span>
              </div>
              <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                {p.items.map((it) => (
                  <li key={it} className="text-[13.5px] text-muted flex gap-2">
                    <span className="text-teal shrink-0">✓</span> {it}
                  </li>
                ))}
              </ul>
              <span className="text-[13.5px] text-teal font-semibold flex items-center gap-1.5">
                Get a quote <IconArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
        <p className="text-muted text-[13px] mt-5">Prices shown in USD for reference — exact pricing is confirmed after a quick chat about your project.</p>
      </section>
    </>
  );
}
