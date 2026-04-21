"use client";

import { motion } from "framer-motion";
import { DollarSign, Award, Gavel, Clock } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

const pillars = [
  {
    icon: DollarSign,
    title: "No Fee Unless We Win",
    description:
      "We work on a pure contingency basis. If you don't get paid, we don't get paid. No retainer, no hourly bills, no upfront costs — ever. We advance all case expenses and recover them only from your settlement or verdict.",
  },
  {
    icon: Award,
    title: "20 Years of Results",
    description:
      "Founded in 2004, we've built our reputation case by case and verdict by verdict. Over 4,200 cases won. $847M+ recovered. Our track record is our credential — and we put it on the line for every client we take.",
  },
  {
    icon: Gavel,
    title: "Trial-Ready Every Time",
    description:
      "Insurance companies know which firms take cases to trial and which fold at the settlement table. We're the firm that goes to court. That reputation is worth hundreds of thousands of dollars in every negotiation.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Your accident didn't happen between 9 and 5, and neither do we. Call us any time — our emergency line is staffed around the clock. We respond to every new inquiry within 15 minutes, guaranteed.",
  },
];

export default function WhyHargrove() {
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
            Why Hargrove & Associates
          </p>
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            The Standard Others Measure Themselves Against
          </h2>
          <p className="text-[#6B7280] max-w-2xl mx-auto">
            There are hundreds of personal injury firms in Chicago. Here&apos;s why thousands of
            Illinois families have chosen Hargrove & Associates when it matters most.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 gap-6"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                className="bg-white border border-[#E2E6F0] rounded-xl p-8 flex gap-5"
              >
                <div className="shrink-0 w-12 h-12 bg-[rgba(27,79,216,0.08)] rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#1B4FD8]" />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-[#1A1E2E] mb-2"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
