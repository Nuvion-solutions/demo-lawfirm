"use client";

import { useState } from "react";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import Link from "next/link";
import { Phone } from "lucide-react";

const allResults = [
  { amount: "$3,800,000", type: "Wrongful Death", description: "Fatal commercial truck collision on I-90. Survived by spouse and two minor children. Defendant: national logistics carrier.", county: "Cook County", year: "2024" },
  { amount: "$2,400,000", type: "Car Accident", description: "Multi-vehicle highway collision. Client suffered traumatic brain injury and multiple fractures. Defense argued pre-existing conditions.", county: "Cook County", year: "2024" },
  { amount: "$2,200,000", type: "Wrongful Death", description: "Fatal construction accident. Scaffolding failure due to defective anchoring system. Survived by young family.", county: "Will County", year: "2023" },
  { amount: "$2,100,000", type: "Medical Malpractice", description: "Birth injury. Hypoxic brain damage during labor due to failure to order emergency C-section in a timely manner.", county: "Cook County", year: "2022" },
  { amount: "$1,500,000", type: "Wrongful Death", description: "Nursing home neglect. Fatal fall. Facility failed to implement fall prevention protocol for documented high-risk patient.", county: "Lake County", year: "2023" },
  { amount: "$1,200,000", type: "Medical Malpractice", description: "Surgical error during spinal procedure caused permanent nerve damage and partial paralysis. Defendant: Northwestern-affiliated surgical team.", county: "Cook County", year: "2024" },
  { amount: "$1,100,000", type: "Workplace Injury", description: "Crane collapse on downtown high-rise construction site. Third-party claim against general contractor and equipment manufacturer.", county: "Cook County", year: "2022" },
  { amount: "$890,000", type: "Workplace Injury", description: "Scaffolding collapse. Third-party claim against general contractor alongside workers' comp benefits.", county: "Cook County", year: "2023" },
  { amount: "$875,000", type: "Car Accident", description: "Drunk driver T-bone collision at major intersection. Client suffered spinal fractures requiring surgery.", county: "DuPage County", year: "2023" },
  { amount: "$850,000", type: "Medical Malpractice", description: "Delayed diagnosis of colon cancer allowed disease to progress from Stage I to Stage III. Permanent impact on prognosis.", county: "DuPage County", year: "2023" },
  { amount: "$720,000", type: "Medical Malpractice", description: "Emergency room negligence. Failure to diagnose stroke within treatment window. Permanent neurological damage.", county: "Cook County", year: "2023" },
  { amount: "$640,000", type: "Wrongful Death", description: "Drowning death at apartment complex pool. Inadequate fencing and missing required safety equipment.", county: "Lake County", year: "2022" },
  { amount: "$540,000", type: "Workplace Injury", description: "Forklift accident. Crush injury due to defective hydraulic system. Product liability claim against manufacturer.", county: "Will County", year: "2024" },
  { amount: "$480,000", type: "Car Accident", description: "Uninsured motorist collision resulting in severe knee injury requiring total knee replacement.", county: "Lake County", year: "2024" },
  { amount: "$425,000", type: "Slip & Fall", description: "Major supermarket chain. Wet floor without warning signs. Client suffered hip fracture requiring total hip replacement.", county: "Cook County", year: "2024" },
  { amount: "$390,000", type: "Workplace Injury", description: "Chemical exposure at industrial facility. Permanent respiratory damage. OSHA violation established as key liability evidence.", county: "Lake County", year: "2023" },
  { amount: "$340,000", type: "Car Accident", description: "Rear-end collision at red light. Client required cervical disc surgery after conservative treatment failed.", county: "Lake County", year: "2024" },
  { amount: "$310,000", type: "Slip & Fall", description: "Broken staircase handrail in apartment building. Traumatic brain injury. Landlord had prior notice of defect.", county: "Cook County", year: "2024" },
  { amount: "$290,000", type: "Slip & Fall", description: "Icy parking lot at retail center. Inadequate drainage caused recurring ice accumulation. Ankle fracture.", county: "DuPage County", year: "2023" },
  { amount: "$275,000", type: "Workplace Injury", description: "Chemical burn injuries at manufacturing plant. OSHA violations documented. Workers' comp plus third-party recovery.", county: "Cook County", year: "2023" },
];

const typeColors: Record<string, string> = {
  "Car Accident": "bg-blue-50 text-[#1B4FD8] border-[#1B4FD8]/20",
  "Workplace Injury": "bg-orange-50 text-orange-700 border-orange-200",
  "Medical Malpractice": "bg-purple-50 text-purple-700 border-purple-200",
  "Slip & Fall": "bg-green-50 text-green-700 border-green-200",
  "Wrongful Death": "bg-red-50 text-red-700 border-red-200",
};

const FILTERS = ["All", "Car Accident", "Workplace Injury", "Medical Malpractice", "Slip & Fall", "Wrongful Death"];

export default function ResultsPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? allResults : allResults.filter((r) => r.type === filter);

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
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-3">Case Results</p>
                <h1
                  className="text-4xl lg:text-5xl font-bold text-[#1A1E2E] mb-3"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  $847M+ Recovered
                </h1>
                <p className="text-lg text-[#374151]">
                  A selection of recent settlements and verdicts achieved for Hargrove & Associates clients.
                </p>
              </div>
              <div className="bg-white border border-[#E2E6F0] rounded-xl p-5 text-center shadow-sm min-w-[180px]">
                <p className="text-3xl font-bold text-[#1B4FD8]" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  4,200+
                </p>
                <p className="text-sm text-[#6B7280]">Cases Won</p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="bg-white border-b border-[#E2E6F0] py-4 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                    filter === f
                      ? "bg-[#1B4FD8] text-white border-[#1B4FD8]"
                      : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results grid */}
        <section className="py-12 bg-[#F8F9FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filtered.map((result, i) => (
                <div
                  key={i}
                  className="bg-white border border-[#E2E6F0] rounded-xl p-5 hover:shadow-md hover:border-[#1B4FD8]/30 transition-all"
                >
                  <p
                    className="text-2xl font-bold text-[#1B4FD8] mb-2"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {result.amount}
                  </p>
                  <span
                    className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${typeColors[result.type] ?? "bg-gray-50 text-gray-700"}`}
                  >
                    {result.type}
                  </span>
                  <p className="text-xs text-[#374151] leading-relaxed mb-3">{result.description}</p>
                  <p className="text-xs text-[#6B7280]">{result.county} · {result.year}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-[#6B7280] mt-8 max-w-2xl mx-auto">
              These are past results. Every case is different and results are not guaranteed.
              Prior results do not guarantee similar outcomes in future cases.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1B4FD8] py-14">
          <div className="max-w-3xl mx-auto text-center px-4">
            <h2
              className="text-3xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              What Could We Recover for You?
            </h2>
            <p className="text-white/80 mb-7">
              Free case evaluation — no obligation, no fee unless we win.
            </p>
            <Link
              href="/contact"
              className="bg-white text-[#1B4FD8] font-bold text-sm px-8 py-3.5 rounded hover:bg-[#F0F2F8] transition-colors"
            >
              Get Free Case Review
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
