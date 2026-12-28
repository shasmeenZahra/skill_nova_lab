import type { Metadata } from "next";
import { Suspense } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaRobot } from "react-icons/fa6";
import ContactForm from "@/components/ContactForm";
import FaqList from "@/components/FaqList";

export const metadata: Metadata = { title: "Contact — Skill Nova Labs" };

const methods = [
  { Icon: SiGmail, label: "skillsnova@gmail.com", href: "mailto:skillsnova@gmail.com" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/in/skillnovalabs/" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/skillnovalabs/" },
  { Icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/profile.php?id=61577949755918" },
];

export default function Contact() {
  return (
    <>
      <div className="relative z-10 text-center px-[6vw] pt-[150px] pb-[70px]">
        <div className="text-[13px] tracking-[3px] uppercase text-teal mb-[18px]">Get in touch</div>
        <h1 className="font-display font-bold text-[clamp(32px,6vw,58px)] leading-[1.1] max-w-[820px] mx-auto">
          Have something in mind? <span className="grad-text">Let&rsquo;s talk.</span>
        </h1>
        <p className="mt-5 text-muted max-w-[600px] mx-auto leading-relaxed">
          Whether it&rsquo;s a website, a redesign, an AI system, or a video — send a message and expect a reply within a day.
        </p>
      </div>

      <section className="px-[6vw] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px]">
          <div>
            <h2 className="font-display font-bold text-[clamp(28px,4vw,42px)] mb-[18px]">Reach out directly</h2>
            <p className="text-muted leading-relaxed mb-5">Send a project enquiry through the form, or reach out through email and social channels.</p>
            <a href="https://wa.me/923213188400" target="_blank" rel="noopener noreferrer" className="mb-7 inline-flex items-center gap-2.5 rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 px-4 py-3 text-[14px] text-ink transition-colors hover:border-[#25D366]">
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
              For a quick reply, message us on WhatsApp.
            </a>
            <div className="flex flex-col gap-4">
              {methods.map((m) => {
                const content = (
                  <>
                    <span className="w-9 h-9 rounded-[10px] bg-teal/10 flex items-center justify-center shrink-0">
                      <m.Icon className="w-4 h-4" />
                    </span>
                    {m.label}
                  </>
                );
                return m.href ? (
                  <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 px-[18px] py-3.5 border border-line rounded-2xl text-[14.5px] transition-colors hover:border-teal">
                    {content}
                  </a>
                ) : (
                  <div key={m.label} className="flex items-center gap-3.5 px-[18px] py-3.5 border border-line rounded-2xl text-[14.5px]">
                    {content}
                  </div>
                );
              })}
              <div className="flex items-center gap-3.5 px-[18px] py-3.5 border border-line rounded-2xl text-[14.5px]">
                <span className="w-9 h-9 rounded-[10px] bg-teal/10 flex items-center justify-center shrink-0">
                  <FaRobot className="w-4 h-4" />
                </span>
                Use the assistant in the corner for quick questions
              </div>
            </div>
          </div>

          <Suspense fallback={<div className="bg-panel border border-line rounded-[20px] p-8 h-[420px]" />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>

      <section className="px-[6vw] py-[100px]">
        <div className="max-w-[640px] mb-14">
          <div className="text-[13px] tracking-[3px] uppercase text-teal mb-3.5">FAQ</div>
          <h2 className="font-display font-bold text-[clamp(28px,4vw,44px)] leading-tight">Common questions, answered.</h2>
        </div>
        <FaqList />
      </section>
    </>
  );
}
