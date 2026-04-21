import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import { practiceAreas } from "@/lib/practice-areas";
import { Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Hargrove & Associates handles car accidents, workplace injuries, medical malpractice, slip & fall, and wrongful death cases across Illinois.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <div className="bg-[#1B4FD8] text-white text-xs font-medium py-2.5 text-center px-4">
        <span className="flex items-center justify-center gap-2">
          <Phone className="w-3 h-3" />
          Free Consultation 24/7 —
          <a href="tel:3125550847" className="font-bold hover:underline">(312) 555-0847</a>
          <span className="opacity-60">·</span> No Fee Unless We Win
        </span>
      </div>
      <Nav />

      <main>
        {/* Header */}
        <section className="bg-gradient-to-br from-white to-[#F0F2F8] py-16 border-b border-[#E2E6F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-3">
              Practice Areas
            </p>
            <h1
              className="text-4xl lg:text-5xl font-bold text-[#1A1E2E] mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Every Type of Personal Injury —<br className="hidden sm:block" />
              Illinois-Wide
            </h1>
            <p className="text-lg text-[#374151] max-w-2xl">
              We handle the full spectrum of personal injury law. Wherever you were hurt,
              whatever happened — our attorneys know exactly how to build and win your case.
            </p>
          </div>
        </section>

        {/* Practice area cards */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {practiceAreas.map((area, i) => (
              <div
                key={area.slug}
                className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center border border-[#E2E6F0] rounded-2xl overflow-hidden`}
              >
                <div className="w-full lg:w-2/5 h-64 lg:h-auto relative shrink-0">
                  <Image
                    src={area.heroImage}
                    alt={area.shortName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 flex-1">
                  <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-2">
                    Avg. Settlement: <span style={{ color: "#C49B2E" }}>{area.avgSettlement}</span>
                  </p>
                  <h2
                    className="text-2xl font-bold text-[#1A1E2E] mb-3"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {area.shortName}
                  </h2>
                  <p className="text-[#374151] mb-4 leading-relaxed">{area.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {area.commonCauses.slice(0, 4).map((cause) => (
                      <span
                        key={cause}
                        className="text-xs border border-[#E2E6F0] text-[#374151] px-3 py-1 rounded-full bg-[#F8F9FC]"
                      >
                        {cause}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="inline-flex items-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-semibold text-sm px-6 py-3 rounded transition-colors"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
