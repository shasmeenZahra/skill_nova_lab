"use client";

import Link from "next/link";
import Image from "next/image";
import { IconCode, IconPalette } from "@/components/icons";

const services = [
  {
    id: "development-ai",
    href: "/services/development-ai",
    Icon: IconCode,
    accent: "teal",
    title: "Development & AI",
    desc: "Premium web experiences, custom tools, and AI systems designed to help brands operate smarter and look more established.",
    items: ["Custom websites & web apps", "AI automations & chatbots", "Performance, SEO & launch support"],
  },
  {
    id: "design-video",
    href: "/services/design-video",
    Icon: IconPalette,
    accent: "violet",
    title: "Design & Video",
    desc: "Luxury visual identity, content direction, and video work that helps businesses look polished from first impression onward.",
    items: ["Brand identity & design systems", "Social media visuals & campaigns", "Video editing & short-form creative"],
  },
];

const studioBenefits = [
  "Clear communication",
  "Focused collaboration",
  "Work shaped around your goals",
  "Thoughtful handoff",
];

const reasons = [
  {
    title: "Strategic clarity",
    text: "Every project begins with business goals, positioning, and user needs — so the outcome is not only polished, but effective.",
    icon: "S",
  },
  {
    title: "Direct accountability",
    text: "You work directly with the person leading the project, keeping the process efficient, consistent, and aligned with your goals.",
    icon: "A",
  },
  {
    title: "Business-first execution",
    text: "Every decision is shaped to build trust, improve perception, and help the right clients take action with confidence.",
    icon: "B",
  },
];

const caseStudies = [
  { type: "Concept project · Restaurant website", title: "The Urban Grill", text: "Designed and built a restaurant website with a menu, reservation flow, and dining-focused visual direction.", image: "/projects/urban-grill.png", href: "https://the-urban-grill.vercel.app/" },
  { type: "Concept project · Learning platform", title: "CodeVerse Academy", text: "Created a learning-platform concept with course discovery, project showcases, and clear paths for students.", image: "/projects/codeverse-academy.png", href: "https://codeverse-lake.vercel.app/" },
  { type: "Concept project · Software studio", title: "Ghouri Nexus", text: "Designed a software-house concept to present services, gaming work, and contact paths in one cohesive experience.", image: "/projects/ghouri-nexus.png", href: "https://ghouri-nexus-2.vercel.app/" },
];

export default function Home() {
  return (
    <>
      <section className="min-h-[92vh] px-[6vw] pt-[120px] pb-[60px]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <div className="mb-[18px] inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-[12px] tracking-[2.5px] uppercase text-amber">
              Design · Development · AI
            </div>
            <h1 className="max-w-[760px] font-display text-[clamp(42px,6vw,84px)] font-bold leading-[0.96] text-ink">
              Digital systems, design, and strategy built for <span className="grad-text">brands ready to grow</span>.
            </h1>
            <p className="mt-6 max-w-[620px] text-[clamp(15px,2vw,19px)] leading-relaxed text-muted">
              Skill Nova Labs helps businesses build professional websites, smarter AI workflows, and stronger brand experiences that feel premium, trustworthy, and conversion-focused.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/services" className="luxury-button rounded-full bg-gradient-to-r from-[#4ce0d2] to-[#8b7fff] px-[30px] py-[14px] text-sm font-semibold text-[#11151b]">
                Explore services
              </Link>
              <Link href="/contact" className="rounded-full border border-white/10 bg-white/[0.02] px-[30px] py-[14px] text-sm font-semibold text-ink transition-colors hover:border-[#4ce0d2] hover:text-[#4ce0d2]">
                Book a consultation
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] text-muted">
              <span>For founders, startups & growing businesses</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Thoughtful digital work, built around your goals</span>
            </div>
          </div>

          <div className="panel-soft rounded-[26px] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[2px] text-amber">What we deliver</div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink">End-to-end digital execution</h2>
              </div>
              <div className="rounded-full border border-[#4ce0d2]/30 bg-[#4ce0d2]/8 px-3 py-1 text-[11px] text-teal">Available</div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[18px] border border-white/10 bg-white/[0.02] p-4">
                <div className="font-medium text-ink">Brand systems</div>
                <div className="mt-1 text-[12px] text-muted">Identity, positioning, visual direction</div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/[0.02] p-4">
                <div className="font-medium text-ink">Web design</div>
                <div className="mt-1 text-[12px] text-muted">Conversion-focused, premium online presence</div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/[0.02] p-4">
                <div className="font-medium text-ink">AI workflows</div>
                <div className="mt-1 text-[12px] text-muted">Chatbots, automations, operational tools</div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/[0.02] p-4">
                <div className="font-medium text-ink">Content design</div>
                <div className="mt-1 text-[12px] text-muted">Social visuals, reels, and campaign assets</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-b border-line px-[6vw] py-[26px]">
        <div className="mx-auto grid max-w-[1200px] gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {studioBenefits.map((benefit) => (
            <div key={benefit} className="px-3 text-[14px] font-medium text-muted">
              {benefit}
            </div>
          ))}
        </div>
      </div>

      <section className="px-[6vw] py-[100px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-14 max-w-[640px]">
            <div className="mb-3.5 text-[13px] tracking-[3px] uppercase text-amber">What we do</div>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-tight text-ink">
              A focused studio for design, development, and digital growth.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map(({ href, Icon, accent, title, desc, items }) => (
              <Link key={title} href={href} className="panel-soft group block rounded-[22px] p-8 transition-transform duration-200 hover:-translate-y-1">
                <div className={`mb-5 h-[3px] w-full ${accent === "teal" ? "bg-teal" : "bg-violet"}`} />
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                  <Icon className={`h-6 w-6 ${accent === "teal" ? "text-teal" : "text-violet"}`} />
                </div>
                <h3 className="mb-3 font-display text-[28px] font-semibold text-ink">{title}</h3>
                <p className="mb-5 text-[14.5px] leading-relaxed text-muted">{desc}</p>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[13.5px] text-ink">
                      <span className={`h-[5px] w-[5px] rounded-full ${accent === "teal" ? "bg-teal" : "bg-violet"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-[13px] font-medium text-teal">View full details →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[6vw] py-[60px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-14 max-w-[640px]">
            <div className="mb-3.5 text-[13px] tracking-[3px] uppercase text-amber">Why choose us</div>
            <h2 className="font-display text-[clamp(28px,4vw,35px)] font-bold leading-tight text-ink">
              A structured process built around clarity, quality, and trust.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((item) => (
              <div key={item.title} className="panel-soft rounded-[20px] p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[14px] border border-teal/20 bg-teal/8 text-[16px] font-bold text-teal">
                  {item.icon}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[6vw] py-[70px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[650px]">
              <div className="mb-3.5 text-[13px] tracking-[3px] uppercase text-amber">Selected work</div>
              <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-tight text-ink">A closer look at the kind of work we build.</h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-teal hover:text-violet">View all services →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((study) => (
              <a key={study.title} href={study.href} target="_blank" rel="noopener noreferrer" className="panel-soft group rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-1">
                <div className="mb-5 aspect-[16/10] overflow-hidden rounded-[14px] border border-white/10">
                  <Image src={study.image} alt={`${study.title} concept project screenshot`} width={1440} height={1000} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="mb-5 text-[11px] uppercase tracking-[2px] text-teal">{study.type}</div>
                <h3 className="mb-3 font-display text-[23px] font-semibold text-ink">{study.title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{study.text}</p>
                <div className="mt-6 text-[13px] font-semibold text-violet">View project →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="px-[6vw] py-[70px] text-center">
        <div className="mx-auto max-w-[820px] border-t border-b border-white/10 py-10">
          <p className="font-display text-[clamp(20px,3vw,34px)] font-semibold leading-snug text-ink">
            Great brands are built with strategy, clarity, and quality. <span className="grad-text">Let&rsquo;s build yours.</span>
          </p>
          <div className="mt-5 text-[13px] text-muted">— Skill Nova Labs</div>
        </div>
      </div>
    </>
  );
}
