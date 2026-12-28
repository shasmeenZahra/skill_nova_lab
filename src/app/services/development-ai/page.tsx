import type { Metadata } from "next";
import Link from "next/link";
import { IconCode, IconBot, IconArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Development & AI — Skillnova" };

const deliverables = [
  "Custom websites & landing pages",
  "React / Next.js product builds",
  "AI chatbots & workflow automation",
  "SEO-ready, performance-focused development",
  "Business process automation",
  "Ongoing support & iteration",
];

const process = [
  { step: "01", title: "Discovery", text: "We define the goal, audience, functionality, and business outcome before design or build begins." },
  { step: "02", title: "Design & planning", text: "We shape the user journey and technical structure so the experience feels premium and clear." },
  { step: "03", title: "Build & integrate", text: "Development, AI logic, and system integrations come together in one coordinated workflow." },
  { step: "04", title: "Launch & refine", text: "Everything is tested, reviewed, and optimized for launch and long-term performance." },
];

export default function DevelopmentAIPage() {
  return (
    <main className="px-[6vw] pb-[100px] pt-[150px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 inline-flex items-center rounded-full border border-teal/20 bg-teal/8 px-4 py-2 text-[12px] uppercase tracking-[2.5px] text-teal">
          Development & AI
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h1 className="font-display text-[clamp(34px,5vw,62px)] font-bold leading-[1.02] text-ink">
              Premium websites and AI systems built to perform.
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-muted">
              We create digital experiences and intelligent workflows that help modern businesses operate more smoothly, look more credible, and generate more value online.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-gradient-to-r from-[#4ce0d2] to-[#8b7fff] px-[28px] py-[14px] text-sm font-semibold text-[#11151b]">
                Start a project
              </Link>
              <Link href="/services" className="rounded-full border border-white/10 bg-white/[0.02] px-[28px] py-[14px] text-sm font-semibold text-ink">
                Back to services
              </Link>
            </div>
          </div>

          <div className="panel-soft rounded-[26px] p-6">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-teal/20 bg-teal/8">
              <IconCode className="h-6 w-6 text-teal" />
            </div>
            <div className="text-[11px] uppercase tracking-[2px] text-teal">Core output</div>
            <div className="mt-3 space-y-3">
              {deliverables.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[14px] border border-white/10 bg-white/[0.02] px-4 py-3 text-[14px] text-ink">
                  <span className="h-[6px] w-[6px] rounded-full bg-teal" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-20">
          <div className="mb-8 max-w-[640px]">
            <div className="text-[13px] uppercase tracking-[3px] text-teal">How it works</div>
            <h2 className="mt-3 font-display text-[clamp(28px,4vw,40px)] font-bold text-ink">Clear process. Measured outcomes.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {process.map((item) => (
              <div key={item.step} className="panel-soft rounded-[20px] p-6">
                <div className="mb-4 font-display text-[28px] font-bold text-teal">{item.step}</div>
                <h3 className="mb-3 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-[26px] border border-line bg-panel p-8 md:p-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/8 text-teal">
              <IconBot className="h-7 w-7" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[2px] text-teal">AI capability</div>
              <h3 className="mt-1 font-display text-[28px] font-semibold text-ink">Not just interfaces — real automation.</h3>
            </div>
          </div>
          <p className="mt-5 max-w-[720px] text-[15px] leading-relaxed text-muted">
            We go beyond standard web development by connecting your business to practical automation — from AI chatbots and internal tools to lead capture, customer support, and workflow optimization.
          </p>
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {[
              "AI chatbots",
              "Workflow automation",
              "Lead capture systems",
              "Business process tools",
            ].map((item) => (
              <div key={item} className="rounded-[14px] border border-line bg-panel-2 px-4 py-3 text-[13px] text-ink">
                {item}
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link href="/contact" className="rounded-full bg-gradient-to-r from-[#4ce0d2] to-[#8b7fff] px-[30px] py-[14px] text-sm font-semibold text-[#11151b]">
            Discuss this service
          </Link>
          <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-[30px] py-[14px] text-sm font-semibold text-ink">
            Back to all services <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
