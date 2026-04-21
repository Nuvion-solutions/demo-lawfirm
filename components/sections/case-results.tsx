"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { staggerContainer, fadeUp } from "@/lib/animations";

const results = [
  { amount: "$2,400,000", type: "Car Accident", description: "Multi-vehicle highway collision on I-90. Client suffered traumatic brain injury and multiple fractures. Defense argued pre-existing conditions.", county: "Cook County", year: "2024" },
  { amount: "$890,000", type: "Workplace Injury", description: "Scaffolding collapse on downtown Chicago construction site. Third-party claim against general contractor alongside workers' comp.", county: "Cook County", year: "2023" },
  { amount: "$1,200,000", type: "Medical Malpractice", description: "Surgical error during spinal procedure caused permanent nerve damage. Defendant: Northwestern-affiliated surgical team.", county: "Cook County", year: "2024" },
  { amount: "$425,000", type: "Slip & Fall", description: "Major supermarket chain. Wet floor without signage. Client suffered hip fracture requiring total hip replacement surgery.", county: "Cook County", year: "2024" },
  { amount: "$3,800,000", type: "Wrongful Death", description: "Fatal commercial truck collision. Survived by spouse and two minor children. Defendant: national logistics carrier.", county: "Cook County", year: "2024" },
  { amount: "$540,000", type: "Workplace Injury", description: "Forklift operator severely injured by defective equipment. Manufacturer product liability claim combined with workers' comp.", county: "Will County", year: "2024" },
  { amount: "$850,000", type: "Medical Malpractice", description: "Delayed diagnosis of colon cancer allowed disease to progress from Stage I to Stage III. Permanent prognosis impact.", county: "DuPage County", year: "2023" },
  { amount: "$340,000", type: "Car Accident", description: "Rear-end collision at red light. Client required cervical disc surgery after conservative treatment failed.", county: "Lake County", year: "2024" },
];

const typeColors: Record<string, string> = {
  "Car Accident": "bg-blue-50 text-[#1B4FD8] border-[#1B4FD8]/20",
  "Workplace Injury": "bg-orange-50 text-orange-700 border-orange-200",
  "Medical Malpractice": "bg-purple-50 text-purple-700 border-purple-200",
  "Slip & Fall": "bg-green-50 text-green-700 border-green-200",
  "Wrongful Death": "bg-red-50 text-red-700 border-red-200",
};

export default function CaseResults() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
            Recent Victories
          </p>
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Results That Speak{" "}
            <span style={{ color: "#C49B2E" }}>Louder Than Promises</span>
          </h2>
          <p className="text-[#6B7280] max-w-2xl mx-auto">
            A sample of recent settlements and verdicts for Hargrove & Associates clients.
            Every case is different — these results reflect what&apos;s possible when you fight for full value.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {results.map((result, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-5 hover:shadow-md transition-all duration-300 hover:border-[#1B4FD8]/30"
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
              <p className="text-xs text-[#374151] leading-relaxed mb-3">
                {result.description}
              </p>
              <p className="text-xs text-[#6B7280]">
                {result.county} · {result.year}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-xs text-[#6B7280] mt-8 max-w-2xl mx-auto">
          These are past results. Every case is different and results are not guaranteed.
          Prior results do not guarantee similar outcomes in future cases.
        </p>
      </div>
    </section>
  );
}
