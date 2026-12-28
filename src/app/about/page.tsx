import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { IconLinkedIn, IconInstagram } from "@/components/icons";

export const metadata: Metadata = { title: "About — Skill Nova Labs" };

const studioFocus = [
  {
    label: "Development & AI",
    title: "A digital studio built for modern businesses",
    desc: "Skill Nova Labs creates websites, web apps, and AI-powered tools that help businesses present themselves professionally and work more efficiently.",
  },
  {
    label: "Design & video",
    title: "Creative direction that supports growth",
    desc: "Branding, social media design, and video editing give each project a consistent visual voice across every customer touchpoint.",
  },
];

const capabilities = ["Web Development", "AI / Automation", "UI / UX Design", "Video Editing"];

const principles = [
  { title: "Clarity before execution", text: "Every project starts with the real goal, the audience, and the outcome we want to create. Clear thinking makes better work." },
  { title: "Direct collaboration", text: "You work directly with the people planning, designing, building, and refining your project. No unnecessary handoffs." },
  { title: "Useful over impressive", text: "Technology and design are only valuable when they help a business communicate better, save time, or grow with confidence." },
];

const workingStyle = [
  { title: "We listen before suggesting", text: "Every business has a different audience, pace, and constraint. We take time to understand what is getting in the way before recommending a website, design system, or automation." },
  { title: "We stay close to the details", text: "The small things matter: a clear button, a faster page, a consistent visual, or a smoother handoff. We keep the whole experience in view while making sure the details are handled properly." },
  { title: "We build for the next stage", text: "A project should not feel finished and forgotten on launch day. We aim to create work that can grow with the business, be maintained easily, and support the next opportunity." },
];

export default function About() {
  return (
    <>
      <div className="relative z-10 text-center px-[6vw] pt-[150px] pb-[70px]">
        <div className="text-[13px] tracking-[3px] uppercase text-teal mb-[18px]">About</div>
        <h1 className="font-display font-bold text-[clamp(32px,6vw,58px)] leading-[1.1] max-w-[820px] mx-auto">
          The studio behind <span className="grad-text">better digital work</span>.
        </h1>
        <p className="mt-5 text-muted max-w-[600px] mx-auto leading-relaxed">
          Skill Nova Labs brings development, AI, design, and video together for businesses ready to grow with clarity.
        </p>
      </div>

      <section className="px-[6vw] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-14 items-start">
          <div className="bg-panel border border-line rounded-[20px] p-9 text-center">
            <div className="mx-auto mb-[18px] flex h-[120px] w-[140px] items-center justify-center overflow-hidden rounded-[18px] border border-line bg-white p-2">
              <Image src="/logo-skill-nova-labs.png" alt="Skill Nova Labs logo" width={875} height={770} className="h-full w-full object-contain" />
            </div>
            <h3 className="text-xl font-semibold mb-1">Skill Nova Labs</h3>
            <div className="text-muted text-[13.5px] mb-5">Independent digital studio · Led by Shasmeen Zahra &amp; Abdul Ahad</div>
            <div className="flex gap-2.5 justify-center flex-wrap">
              <a href="https://www.linkedin.com/in/skillnovalabs/" target="_blank" rel="noopener noreferrer" className="text-[12.5px] px-3.5 py-1.5 border border-line rounded-full text-muted hover:border-teal hover:text-teal transition-colors flex items-center gap-1.5">
                <IconLinkedIn className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <a href="https://www.instagram.com/skillnovalabs/" target="_blank" rel="noopener noreferrer" className="text-[12.5px] px-3.5 py-1.5 border border-line rounded-full text-muted hover:border-teal hover:text-teal transition-colors flex items-center gap-1.5">
                <IconInstagram className="w-3.5 h-3.5" /> Instagram
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-[clamp(26px,4vw,36px)] mb-[18px]">What is Skill Nova Labs?</h2>
            <p className="text-muted leading-[1.75] text-[15px] mb-4">
              Skill Nova Labs is a focused digital studio for founders, startups, small businesses, and growing teams. We help turn ideas into polished digital experiences through full-stack development, practical AI systems, brand design, and video content.
            </p>
            <p className="text-muted leading-[1.75] text-[15px] mb-4">
              The studio exists to solve a common business problem: technology, design, and content are often handled by different people with no shared direction. Skill Nova Labs connects those pieces so a website, AI tool, logo, social presence, and campaign can feel like one clear brand.
            </p>
            <p className="text-muted leading-[1.75] text-[15px] mb-4">
              Our work is built with modern tools including <strong className="text-ink">React, Next.js, TypeScript, and Python/LangChain</strong>. That technical foundation allows us to create fast websites, custom web applications, AI chatbots, automations, dashboards, and digital systems that are made for real business needs.
            </p>
            <p className="text-muted leading-[1.75] text-[15px] mb-4">
              Skill Nova Labs is personal by design. Shasmeen Zahra and Abdul Ahad lead the work directly, keeping communication simple and accountability clear from the first conversation to final delivery. Clients get focused attention, honest guidance, and partners who understand both the creative and technical sides of their project.
            </p>

            <h2 className="font-display font-bold text-2xl mt-11 mb-[18px]">What the studio brings together</h2>
            <div className="flex flex-col">
              {studioFocus.map((item, index) => (
                <div key={item.title} className="flex gap-5 pb-7 relative">
                  {index !== studioFocus.length - 1 && (
                    <div className="absolute left-[7px] top-[22px] bottom-0 w-px bg-line" />
                  )}
                  <div className="w-4 h-4 rounded-full bg-deep border-2 border-teal shrink-0 mt-[3px]" />
                  <div>
                    <div className="text-[12px] text-teal tracking-wide mb-1">{item.label}</div>
                    <h4 className="text-[15.5px] font-semibold mb-1">{item.title}</h4>
                    <p className="text-muted text-[13.5px] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="font-display font-bold text-2xl mt-11 mb-[18px]">Studio capabilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {capabilities.map((capability) => (
                <div key={capability} className="rounded-[14px] border border-line bg-panel px-4 py-3 text-[13px] text-muted">
                  {capability}
                </div>
              ))}
            </div>

            <Link href="/contact" className="inline-block mt-10 px-[30px] py-[14px] rounded-full text-sm font-semibold bg-gradient-to-r from-teal to-violet text-deep transition-transform hover:-translate-y-0.5">
              Work with Skill Nova Labs →
            </Link>
          </div>
        </div>
      </section>

      <section className="px-[6vw] py-[100px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-[700px]">
            <div className="mb-3.5 text-[13px] uppercase tracking-[3px] text-teal">What Skill Nova Labs stands for</div>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-tight">Thoughtful digital work is built on trust, not noise.</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              We keep the studio intentionally focused so every project receives close attention. The goal is not to make every business look the same; it is to find the clearest, most useful expression of each brand.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((item) => (
              <div key={item.title} className="panel-soft rounded-[20px] p-7">
                <div className="mb-5 h-1 w-10 rounded-full bg-violet" />
                <h3 className="mb-3 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[6vw] pb-[100px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-[700px]">
            <div className="mb-3.5 text-[13px] uppercase tracking-[3px] text-teal">How we work</div>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-tight">A clear studio process from first conversation to final delivery.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {workingStyle.map(({ title, text }) => (
              <div key={title} className="rounded-[20px] border border-line bg-panel p-7">
                <div className="mb-5 font-display text-[28px] font-bold text-violet">&ldquo;</div>
                <h3 className="mb-3 font-display text-[21px] font-semibold text-ink">{title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[6vw] pb-[100px]">
        <div className="mx-auto max-w-[900px] rounded-[24px] border border-teal/20 bg-teal/5 px-7 py-12 text-center md:px-12">
          <div className="mb-3 text-[13px] uppercase tracking-[3px] text-teal">Let&rsquo;s make something useful</div>
          <h2 className="font-display text-[clamp(28px,4vw,42px)] font-bold leading-tight text-ink">Have an idea, a problem, or a project that needs a clearer direction?</h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-relaxed text-muted">
            Tell us where you are now and what you want to improve. We&rsquo;ll help you find the most practical next step.
          </p>
          <Link href="/contact" className="mt-7 inline-block rounded-full bg-gradient-to-r from-teal to-violet px-[30px] py-[14px] text-sm font-semibold text-deep transition-transform hover:-translate-y-0.5">
            Start a conversation →
          </Link>
        </div>
      </section>
    </>
  );
}
