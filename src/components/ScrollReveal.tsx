"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.08 },
    );

    const targets = document.querySelectorAll<HTMLElement>(
      "main > section, main > div, main > main > section, main > main > div, footer",
    );

    targets.forEach((target) => {
      target.classList.add("scroll-reveal");
      if (target.getBoundingClientRect().top < window.innerHeight * 0.92) {
        target.classList.add("is-visible");
      } else {
        observer.observe(target);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
