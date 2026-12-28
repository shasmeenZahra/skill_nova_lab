import type { Metadata } from "next";
import Link from "next/link";
import { IconPalette, IconArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Design & Video — Skillnova" };

const services = [
  "Brand identity & direction",
  "Landing page design systems",
  "Social media visuals",
  "Product and campaign creative",
  "Short-form video editing",
  "Content production support",
];

const workflow = [
  { step: "01", title: "Positioning", text: "We clarify the visual direction, audience perception, and emotional tone of the brand." },
  { step: "02", title: "Creative concept", text: "We build the core idea and system that makes the work feel premium and memorable." },
  { step: "03", title: "Production", text: "Assets, videos, and design materials are shaped for clear communication across channels." },
  { step: "04", title: "Optimization", text: "We refine outputs for conversion, consistency, and stronger brand recognition." },
];

export default function DesignVideoPage() {
  return (
    <main className="px-[6vw] pb-[100px] pt-[150px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 inline-flex items-center rounded-full border border-violet/20 bg-violet/5 px-4 py-2 text-[12px] uppercase tracking-[2.5px] text-violet">
          Design & Video
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h1 className="font-display text-[clamp(34px,4.5vw,62px)] font-bold leading-[1.02] text-ink">
              Visuals that make your brand feel established and premium.
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-muted">
              We craft visual identities, design systems, and short-form video content that strengthen perception, improve engagement, and help businesses stand out with confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-gradient-to-r from-[#4ce0d2] to-[#8b7fff] px-[28px] py-[14px] text-sm font-semibold text-[#11151b]">
                Book a creative consult
              </Link>
              <Link href="/services" className="rounded-full border border-white/10 bg-white/[0.02] px-[28px] py-[14px] text-sm font-semibold text-ink">
                Back to services
              </Link>
            </div>
          </div>

          <div className="panel-soft rounded-[26px] p-6">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#dfe8ee]/20 bg-[#dfe8ee]/5">
              <IconPalette className="h-6 w-6 text-violet" />
            </div>
            <div className="text-[11px] uppercase tracking-[2px] text-violet">Creative focus</div>
            <div className="mt-3 space-y-3">
              {services.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[14px] border border-white/10 bg-white/[0.02] px-4 py-3 text-[14px] text-ink">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#dfe8ee]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-20">
          <div className="mb-8 max-w-[640px]">
            <div className="text-[13px] uppercase tracking-[3px] text-violet">Creative process</div>
            <h2 className="mt-3 font-display text-[clamp(28px,4vw,40px)] font-bold text-ink">Built for strong first impressions.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {workflow.map((item) => (
              <div key={item.step} className="panel-soft rounded-[20px] p-6">
                <div className="mb-4 font-display text-[28px] font-bold text-violet">{item.step}</div>
                <h3 className="mb-3 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-[26px] border border-white/10 bg-[#10151b] p-8 md:p-10">
          <div className="text-[11px] uppercase tracking-[2px] text-violet">What you receive</div>
          <h3 className="mt-2 font-display text-[28px] font-semibold text-ink">Design that tells the right story from the first second.</h3>
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Editorial layouts",
              "Brand-aware social packs",
              "Short-form video edits",
              "Campaign-ready design blocks",
            ].map((item) => (
              <div key={item} className="rounded-[14px] border border-white/10 bg-white/[0.02] px-4 py-3 text-[13px] text-ink">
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
