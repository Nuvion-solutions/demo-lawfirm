"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, FileText, MessageSquare } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

const features = [
  {
    icon: Bot,
    title: "Smart Case Intake",
    description:
      "Our AI qualifies your case in 3 minutes, 24/7. Answer a few questions and get an instant case strength assessment — no waiting for a callback.",
    cta: "Try It",
    href: "#intake",
    badge: "Most Popular",
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description:
      "Upload your accident report, medical records, or insurance letter. Get an instant AI summary with key findings, red flags, and what it means for your claim.",
    cta: "Try It",
    href: "#document",
    badge: null,
  },
  {
    icon: MessageSquare,
    title: "24/7 Legal Chat",
    description:
      "Get answers to your legal questions any time — statute of limitations, how settlements work, what your case might be worth. Instant, confidential, free.",
    cta: "Ask a Question",
    href: "#chat",
    badge: null,
  },
];

export default function AIFeatures() {
  return (
    <section className="py-20 bg-[#F8F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
            Technology That Wins Cases
          </p>
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            AI-Powered Legal Tools — Free to Use
          </h2>
          <p className="text-[#6B7280] max-w-2xl mx-auto">
            We&apos;ve built intelligent tools that give you instant access to the information you need —
            any time, day or night. Hargrove is the only Chicago firm offering this level of
            immediate support before you even speak with an attorney.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="relative bg-white border border-[#E2E6F0] rounded-xl p-7 hover:shadow-md transition-all duration-300"
              >
                {feature.badge && (
                  <span className="absolute top-4 right-4 bg-[rgba(27,79,216,0.1)] text-[#1B4FD8] text-xs font-bold px-2.5 py-1 rounded-full">
                    {feature.badge}
                  </span>
                )}

                <div className="w-14 h-14 bg-[rgba(27,79,216,0.08)] rounded-2xl flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-[#1B4FD8]" />
                </div>

                <h3
                  className="text-xl font-bold text-[#1A1E2E] mb-3"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
                  {feature.description}
                </p>

                <a
                  href={feature.href}
                  className="inline-flex items-center justify-center w-full bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-semibold text-sm py-2.5 rounded transition-colors"
                >
                  {feature.cta}
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="text-center text-xs text-[#6B7280] mt-6">
          All AI tools provide general legal information only — not legal advice.
          For advice specific to your case, speak directly with one of our attorneys.
        </p>
      </div>
    </section>
  );
}
