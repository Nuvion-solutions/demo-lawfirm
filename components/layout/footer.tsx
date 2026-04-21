import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { practiceAreas } from "@/lib/practice-areas";
import { attorneys } from "@/lib/attorneys";

export default function Footer() {
  return (
    <footer className="bg-[#F8F9FC] border-t border-[#E2E6F0]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-10 bg-[#1B4FD8] rounded-full" />
              <div>
                <span
                  className="block text-base font-bold text-[#1A1E2E]"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  HARGROVE & ASSOCIATES
                </span>
                <span className="text-xs text-[#6B7280] tracking-wider uppercase">
                  Personal Injury Attorneys
                </span>
              </div>
            </div>
            <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
              We Fight. You Win.™<br />
              Chicago's personal injury advocates since 2004.
              $847M+ recovered for Illinois families.
            </p>
            <div className="space-y-2">
              <a
                href="tel:3125550847"
                className="flex items-center gap-2 text-sm text-[#374151] hover:text-[#1B4FD8] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#1B4FD8]" />
                (312) 555-0847
              </a>
              <a
                href="mailto:intake@hargrove-associates.com"
                className="flex items-center gap-2 text-sm text-[#374151] hover:text-[#1B4FD8] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1B4FD8]" />
                intake@hargrove-associates.com
              </a>
              <div className="flex items-start gap-2 text-sm text-[#374151]">
                <MapPin className="w-4 h-4 text-[#1B4FD8] mt-0.5 shrink-0" />
                <span>
                  100 N. LaSalle Street, Suite 2200<br />
                  Chicago, IL 60602
                </span>
              </div>
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-xs font-semibold text-[#1A1E2E] uppercase tracking-wider mb-4">
              Practice Areas
            </h4>
            <ul className="space-y-2">
              {practiceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="text-sm text-[#6B7280] hover:text-[#1B4FD8] transition-colors"
                  >
                    {area.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/practice-areas"
                  className="text-sm font-semibold text-[#1B4FD8] hover:text-[#0F2FA8] transition-colors"
                >
                  All Practice Areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Attorneys */}
          <div>
            <h4 className="text-xs font-semibold text-[#1A1E2E] uppercase tracking-wider mb-4">
              Our Attorneys
            </h4>
            <ul className="space-y-2">
              {attorneys.map((attorney) => (
                <li key={attorney.slug}>
                  <Link
                    href={`/attorneys`}
                    className="text-sm text-[#6B7280] hover:text-[#1B4FD8] transition-colors"
                  >
                    {attorney.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-semibold text-[#1A1E2E] uppercase tracking-wider mb-4 mt-6">
              Resources
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/results", label: "Case Results" },
                { href: "/about", label: "About the Firm" },
                { href: "/contact", label: "Free Consultation" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6B7280] hover:text-[#1B4FD8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Hours */}
          <div>
            <h4 className="text-xs font-semibold text-[#1A1E2E] uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Office Hours</p>
                <p className="text-sm text-[#374151]">Mon–Fri: 8:00 AM – 7:00 PM</p>
                <p className="text-sm text-[#374151]">Sat: 9:00 AM – 2:00 PM</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Emergency Line</p>
                <p className="text-sm text-[#374151]">Available 24/7</p>
                <a
                  href="tel:3125550847"
                  className="text-sm font-semibold text-[#1B4FD8] hover:text-[#0F2FA8]"
                >
                  (312) 555-0847
                </a>
              </div>
              <div className="pt-2">
                <p className="text-xs text-[#6B7280] mb-1">Bar Admissions</p>
                <p className="text-xs text-[#6B7280]">Illinois State Bar Association</p>
                <p className="text-xs text-[#6B7280]">U.S. District Court, N.D. Illinois</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="text-xs text-[#6B7280] text-center md:text-left max-w-2xl">
              <p>
                © {new Date().getFullYear()} Hargrove & Associates, LLC. All rights reserved.{" "}
                <Link href="/contact" className="hover:text-[#1B4FD8]">Contact Us</Link>
              </p>
              <p className="mt-1">
                The information on this website is for general informational purposes only and does
                not constitute legal advice. No attorney-client relationship is formed by reading
                this site. Past results do not guarantee similar outcomes.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#6B7280] shrink-0">
              <span>Powered by</span>
              <a
                href="https://nuvion-solutions.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1B4FD8] hover:text-[#0F2FA8] transition-colors"
              >
                Nuvion Solutions AI
              </a>
              <span>·</span>
              <span className="italic">Demo site for portfolio purposes</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
