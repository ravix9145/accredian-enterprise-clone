"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-navy-950/95 backdrop-blur border-b border-line-dark shadow-[0_1px_0_0_rgba(255,255,255,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto max-w-7xl px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0"
          aria-label="Accredian Enterprise home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-navy-950 font-display font-semibold text-lg">
            A
          </span>
          <span className="font-display text-lg text-white tracking-tight">
            Accredian
            <span className="text-gold-400"> Enterprise</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-white/80 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#lead-form"
            className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold px-5 py-2.5 transition-colors"
          >
            Talk to us
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>

        <button
          type="button"
          className="md:hidden text-white p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="px-5 pb-6 pt-2 flex flex-col gap-1 border-t border-line-dark">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleLinkClick}
                className="block py-3 text-base text-white/85 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#lead-form"
              onClick={handleLinkClick}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold px-5 py-3"
            >
              Talk to us
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
