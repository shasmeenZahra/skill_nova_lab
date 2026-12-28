"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes — most work is remote and done online, so location doesn't matter. Payments can be arranged through whatever method works for both sides.",
  },
  {
    q: "How long does a typical project take?",
    a: "Timing depends on the project scope. We discuss requirements first and share a realistic estimate before work begins.",
  },
  {
    q: "How does payment work?",
    a: "Payment terms are agreed on before starting — usually a portion upfront and the rest on delivery for larger projects.",
  },
  {
    q: "Can I get a free trial before committing?",
    a: "We discuss the project scope first, so you know what to expect before making a commitment.",
  },
];

export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q} className="border border-line rounded-[14px] bg-panel overflow-hidden">
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              className="w-full px-6 py-5 flex justify-between items-center text-left text-[15px] font-semibold"
            >
              <span>{item.q}</span>
              <span className={`text-teal text-xl transition-transform ${open ? "rotate-45" : ""}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-[220px]" : "max-h-0"}`}>
              <p className="px-6 pb-5 text-muted text-sm leading-relaxed">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
