"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { practiceAreas } from "@/lib/practice-areas";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className="sticky top-0 z-50 w-full bg-white border-b border-[#E2E6F0] transition-shadow duration-300"
      style={{ boxShadow: scrolled ? "0 2px 16px rgba(27,79,216,0.08)" : "none" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-1 h-10 bg-[#1B4FD8] rounded-full" />
            <div>
              <span
                className="block text-lg font-bold text-[#1A1E2E] leading-tight tracking-tight"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                HARGROVE & ASSOCIATES
              </span>
              <span className="block text-[10px] text-[#6B7280] tracking-widest uppercase font-medium">
                Personal Injury Attorneys
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Practice Areas dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPracticeOpen(true)}
              onMouseLeave={() => setPracticeOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-[#374151] hover:text-[#1B4FD8] transition-colors">
                Practice Areas <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {practiceOpen && (
                <div className="absolute top-full left-0 w-64 bg-white border border-[#E2E6F0] rounded-lg shadow-lg py-2 mt-1">
                  {practiceAreas.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/practice-areas/${area.slug}`}
                      className="block px-4 py-2.5 text-sm text-[#374151] hover:text-[#1B4FD8] hover:bg-[#F8F9FC] transition-colors"
                    >
                      {area.shortName}
                    </Link>
                  ))}
                  <div className="border-t border-[#E2E6F0] mt-2 pt-2">
                    <Link
                      href="/practice-areas"
                      className="block px-4 py-2.5 text-sm font-semibold text-[#1B4FD8] hover:bg-[#F8F9FC] transition-colors"
                    >
                      All Practice Areas →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {[
              { href: "/results", label: "Our Results" },
              { href: "/attorneys", label: "Attorneys" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-[#374151] hover:text-[#1B4FD8] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:3125550847"
              className="flex items-center gap-1.5 text-sm font-semibold text-[#1A1E2E] hover:text-[#1B4FD8] transition-colors"
            >
              <Phone className="w-4 h-4" />
              (312) 555-0847
            </a>
            <Link
              href="/contact"
              className="bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-semibold text-sm px-5 h-9 rounded inline-flex items-center transition-colors"
            >
              FREE CONSULTATION
            </Link>
          </div>

          {/* Mobile menu button */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className="lg:hidden p-2 text-[#1A1E2E]"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white p-0">
              <div className="flex items-center justify-between p-4 border-b border-[#E2E6F0]">
                <span
                  className="text-base font-bold text-[#1A1E2E]"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  HARGROVE & ASSOCIATES
                </span>
                <button
                  onClick={closeMenu}
                  className="p-1 text-[#6B7280] hover:text-[#1A1E2E]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="p-4 space-y-1">
                <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-3 pt-2 pb-1">
                  Practice Areas
                </p>
                {practiceAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/practice-areas/${area.slug}`}
                    onClick={closeMenu}
                    className="block px-3 py-2 text-sm text-[#374151] hover:text-[#1B4FD8] hover:bg-[#F8F9FC] rounded transition-colors"
                  >
                    {area.shortName}
                  </Link>
                ))}
                <div className="border-t border-[#E2E6F0] my-3" />
                {[
                  { href: "/results", label: "Our Results" },
                  { href: "/attorneys", label: "Attorneys" },
                  { href: "/about", label: "About" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="block px-3 py-2 text-sm font-medium text-[#374151] hover:text-[#1B4FD8] hover:bg-[#F8F9FC] rounded transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-[#E2E6F0] my-3" />
                <a
                  href="tel:3125550847"
                  className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#1A1E2E]"
                >
                  <Phone className="w-4 h-4" />
                  (312) 555-0847
                </a>
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="block mt-2 text-center bg-[#1B4FD8] text-white font-semibold text-sm py-2.5 rounded hover:bg-[#0F2FA8] transition-colors"
                >
                  FREE CONSULTATION
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
