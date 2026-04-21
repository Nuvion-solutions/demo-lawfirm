"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

const testimonials = [
  {
    name: "Marcus T.",
    caseType: "Car Accident",
    settlement: "$340,000",
    text: "I rear-ended someone and actually thought I was the one who had a case — the other driver ran the light. State Farm offered me $12,000 and told me that was fair. James Hargrove took one look at the police report and the intersection camera footage and said we were going to do a lot better than that. We settled for $340,000 before trial. I would never have known to fight.",
    stars: 5,
  },
  {
    name: "Darlene K.",
    caseType: "Workplace Injury",
    settlement: "$275,000",
    text: "I fell from a ladder at work and my employer's workers' comp claim was giving me $800 a week. Sarah Chen found out that the ladder manufacturer had a recall that my employer ignored. We filed a separate product liability case and I ended up with almost $275,000 total — most of which my workers' comp would never have given me. Priya was incredible through the whole process.",
    stars: 5,
  },
  {
    name: "Jennifer R.",
    caseType: "Medical Malpractice",
    settlement: "Confidential",
    text: "My husband had a surgery that went wrong and the hospital kept saying it was a known risk. Dr. Webb — who is himself a doctor — went through every page of the surgical records and found something the hospital's own experts missed. When we went to mediation, the hospital's lawyers were not prepared for someone who could read those records like a physician. We got justice for my husband.",
    stars: 5,
  },
  {
    name: "Antonio V.",
    caseType: "Slip & Fall",
    settlement: "$180,000",
    text: "I slipped on ice in a Walmart parking lot and broke my ankle in three places. I assumed nothing could be done — it's winter in Chicago, ice happens. Turns out the parking lot had been identified as a drainage problem for years and they had internal reports about it. Hargrove's team got those reports in discovery and the case settled quickly after that.",
    stars: 5,
  },
  {
    name: "Patricia & James L.",
    caseType: "Wrongful Death",
    settlement: "$3,800,000",
    text: "We lost our son to a truck driver who fell asleep on the highway. The trucking company's lawyers were aggressive and dismissive. James Hargrove never flinched. He told us from day one that we were going to get justice, and he delivered. We can't bring our son back, but we can protect our grandchildren's future. Hargrove & Associates fought for our family like we were their family.",
    stars: 5,
  },
  {
    name: "Robert M.",
    caseType: "Car Accident",
    settlement: "$128,000",
    text: "I was skeptical about lawyers in general — I thought they'd take most of the money and I'd see very little. Sarah Chen was completely transparent about the fee structure from day one. My case was a complicated one with a disputed red light, and she fought hard. I ended up with over $128,000 after fees, which was far more than I expected. I recommend this firm to everyone I know.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#F0F2F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
            Client Stories
          </p>
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Real Clients. Real Results.
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto">
            Don&apos;t take our word for it — hear from the Illinois families we&apos;ve fought for.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white border border-[#E2E6F0] rounded-xl p-6 flex flex-col"
            >
              <Quote className="w-8 h-8 text-[#1B4FD8] opacity-30 mb-4" />
              <p className="text-sm text-[#374151] leading-relaxed flex-1 mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between border-t border-[#E2E6F0] pt-4">
                <div>
                  <p className="text-sm font-bold text-[#1A1E2E]">{t.name}</p>
                  <p className="text-xs text-[#6B7280]">{t.caseType}</p>
                </div>
                {t.settlement !== "Confidential" && (
                  <span className="text-sm font-bold" style={{ color: "#C49B2E" }}>
                    {t.settlement}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
