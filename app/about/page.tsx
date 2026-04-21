import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import { CheckCircle2, Phone, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Hargrove & Associates",
  description:
    "Founded in 2004, Hargrove & Associates has recovered $847M+ for Illinois personal injury victims. Meet our team and learn our story.",
};

export default function AboutPage() {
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
        {/* Hero */}
        <section className="bg-gradient-to-br from-white to-[#F0F2F8] py-16 border-b border-[#E2E6F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-3">About the Firm</p>
                <h1
                  className="text-4xl lg:text-5xl font-bold text-[#1A1E2E] mb-5 leading-tight"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  Fighting for Illinois Injury Victims Since 2004
                </h1>
                <p className="text-lg text-[#374151] leading-relaxed mb-6">
                  Hargrove & Associates was founded on a single conviction: injured people deserve
                  the same legal firepower as the insurance companies and corporations that fight
                  against them. Twenty years later, that conviction drives every case we take.
                </p>
                <p className="text-[#374151] leading-relaxed mb-8">
                  Founding partner James Hargrove spent three years on the defense side before
                  switching to plaintiff&apos;s work — a decision he describes as the most important
                  of his career. The inside knowledge of how insurers evaluate, defend, and
                  minimize claims became the foundation of a plaintiff strategy that has now
                  recovered over $847 million for Illinois families.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold uppercase tracking-wide text-sm px-7 py-4 rounded transition-colors"
                  >
                    Free Consultation
                  </Link>
                  <a
                    href="tel:3125550847"
                    className="inline-flex items-center justify-center gap-2 border-2 border-[#1A1E2E] text-[#1A1E2E] hover:border-[#1B4FD8] hover:text-[#1B4FD8] font-bold uppercase tracking-wide text-sm px-7 py-4 rounded transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    (312) 555-0847
                  </a>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=700&h=500&fit=crop"
                    alt="Hargrove & Associates offices"
                    width={700}
                    height={500}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-[#1B4FD8] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center text-white">
              {[
                { value: "$847M+", label: "Total Recovered" },
                { value: "4,200+", label: "Cases Won" },
                { value: "98%", label: "Success Rate" },
                { value: "2004", label: "Year Founded" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair), serif", color: "#C49B2E" }}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-white/75 uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl font-bold text-[#1A1E2E] mb-8"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                What We Believe
              </h2>
              <div className="space-y-5">
                {[
                  { title: "Every client deserves trial-ready counsel.", body: "We treat every case as if it will go to trial — because sometimes it does, and insurers know which firms mean it. Our preparation drives better settlements as well as better verdicts." },
                  { title: "Transparency is non-negotiable.", body: "We tell clients what we honestly think their case is worth — not an inflated number to win their business. We explain fees clearly, update them regularly, and never settle without their explicit approval." },
                  { title: "The contingency model only works if clients win.", body: "We advance every cost, take every risk, and collect nothing unless we recover for our clients. That alignment of interest is the foundation of how we operate." },
                  { title: "Technology makes us better advocates.", body: "We invest in AI-powered tools for case management, document analysis, and client communication — not to replace attorney judgment, but to make it faster, more thorough, and more effective." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <CheckCircle2 className="w-5 h-5 text-[#0A7C4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#1A1E2E] mb-1">{item.title}</p>
                      <p className="text-[#374151] text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recognition */}
        <section className="py-16 bg-[#F8F9FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-2xl font-bold text-[#1A1E2E] mb-8 text-center"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Recognition & Bar Memberships
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { award: "Illinois Super Lawyers", detail: "Multiple attorneys recognized, 2015–2024" },
                { award: "Best Lawyers in America", detail: "Personal Injury Litigation — Plaintiffs, 2018–2024" },
                { award: "Martindale-Hubbell", detail: "AV Preeminent Rating — Highest Possible" },
                { award: "Illinois Trial Lawyers Association", detail: "Trial Lawyer of the Year, 2022" },
                { award: "Illinois State Bar Association", detail: "Member, Tort Law Section" },
                { award: "American Association for Justice", detail: "Member in Good Standing" },
              ].map((item) => (
                <div key={item.award} className="bg-white border border-[#E2E6F0] rounded-xl p-5 flex gap-3 items-start">
                  <Award className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#C49B2E" }} />
                  <div>
                    <p className="font-bold text-[#1A1E2E] text-sm">{item.award}</p>
                    <p className="text-xs text-[#6B7280]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
