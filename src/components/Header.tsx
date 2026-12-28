"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { IconMenu, IconClose, IconMoon, IconSun } from "./icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const savedTheme = window.localStorage.getItem("skillnova-theme");
    document.documentElement.classList.toggle("light", savedTheme === "light");
  }, []);

  function toggleTheme() {
    const nextIsLight = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", nextIsLight);
    window.localStorage.setItem("skillnova-theme", nextIsLight ? "light" : "dark");
  }

  return (
    <header className="site-header fixed left-0 top-0 z-100 w-full px-[6vw] py-4 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-lg font-display font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <Image src="/logo-skill-nova-labs.png" alt="Skill Nova Labs logo" width={40} height={40} className="h-10 w-10 rounded-[11px] object-cover" priority />
          <span className="text-ink">Skill Nova Labs</span>
        </Link>

        <nav
          className={`fixed left-0 right-0 top-[72px] z-50 flex-col items-center bg-panel px-8 py-8 shadow-xl transition-[opacity,visibility] duration-200 md:static md:z-auto md:flex md:h-auto md:w-auto md:flex-1 md:flex-row md:items-center md:justify-end md:bg-transparent md:px-0 md:py-0 md:shadow-none ${
            open ? "visible opacity-100" : "invisible opacity-0 md:visible md:opacity-100"
          }`}
        >
          <ul className="flex flex-col items-center gap-8 md:flex-row md:gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm transition-colors ${
                    pathname === l.href ? "text-teal" : "text-muted hover:text-teal"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className={`inline-flex rounded-full border px-5 py-2 text-sm transition-colors ${
                  pathname === "/contact"
                    ? "border-teal text-teal"
                    : "border-teal/70 text-teal hover:bg-teal/10"
                }`}
              >
                Get in touch
              </Link>
            </li>
          </ul>
        </nav>

        <div className="relative z-[60] flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-teal"
          >
            <IconMoon className="theme-icon-light h-4 w-4" />
            <IconSun className="theme-icon-dark h-4 w-4" />
          </button>
          <button
            className="flex h-9 w-9 items-center justify-center text-ink md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
