"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Hifz", href: "/products/hifz" },
  { label: "Our Story", href: "/our-story" },
  { label: "Resources", href: "/resources" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="site-container flex h-20 items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Alfirdaus Technologies home"
        >
        <span
  className="relative block size-10 shrink-0 overflow-hidden"
  aria-hidden="true"
>
  <Image
    src="/brand/alfirdaus-logo.png"
    alt=""
    width={160}
    height={160}
    priority
    className="absolute left-1/2 top-0 h-auto w-[3.8rem] max-w-none -translate-x-1/2 transition-transform duration-300 group-hover:-translate-x-1/2 group-hover:scale-[1.04]"
  />
</span>  

          <span className="hidden flex-col sm:flex">
            <span className="text-[1rem] font-medium tracking-[-0.025em] text-ivory">
              Alfirdaus
            </span>
            <span className="mt-0.5 text-[0.5rem] font-medium uppercase tracking-[0.2em] text-gold/65">
              Technologies
            </span>
          </span>
        </Link>

        {/* Desktop navigation pill */}
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border border-white/[0.08] bg-white/[0.035] p-1 shadow-[0_8px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl lg:flex"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.72rem] font-medium transition-all duration-200 ${
                  active
                    ? "bg-white/[0.09] text-ivory shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]"
                    : "text-white/45 hover:bg-white/[0.045] hover:text-white/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="rounded-full border border-white/[0.09] px-4 py-2.5 text-[0.7rem] font-medium text-white/55 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-ivory"
          >
            Contact
          </Link>

          <Link
            href="/contact"
            className="rounded-full border border-gold bg-gold px-5 py-2.5 text-[0.7rem] font-semibold text-ink shadow-[0_8px_30px_rgba(201,160,61,0.08)] transition-all duration-200 hover:border-gold-light hover:bg-gold-light hover:shadow-[0_8px_32px_rgba(201,160,61,0.16)]"
          >
            Tell us your challenge
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="relative flex size-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.025] text-ivory lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="relative block h-4 w-4" aria-hidden="true">
            <span
              className={`absolute left-0 top-[4px] h-px w-4 bg-current transition-all duration-200 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[11px] h-px w-4 bg-current transition-all duration-200 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/[0.06] bg-ink/95 backdrop-blur-2xl transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[32rem] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav
          className="site-container py-5"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-white/[0.06] py-4 text-sm ${
                    active ? "text-gold" : "text-white/60"
                  }`}
                >
                  {item.label}
                  <span className="text-white/20" aria-hidden="true">
                    →
                  </span>
                </Link>
              );
            })}
          </div>

          <Link
            href="/contact"
            className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-gold px-5 text-[0.75rem] font-semibold text-ink"
          >
            Tell us your challenge
          </Link>
        </nav>
      </div>
    </header>
  );
}