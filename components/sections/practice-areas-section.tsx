"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Car, HardHat, Stethoscope, AlertTriangle, Heart, ArrowRight } from "lucide-react";
import { practiceAreas } from "@/lib/practice-areas";
import { staggerContainer, fadeUp } from "@/lib/animations";

const icons: Record<string, React.ElementType> = {
  Car,
  HardHat,
  Stethoscope,
  AlertTriangle,
  Heart,
};

export default function PracticeAreasSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
            How We Can Help
          </p>
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Every Case. Every Client. Maximum Recovery.
          </h2>
          <p className="text-[#6B7280] max-w-2xl mx-auto">
            We handle the full spectrum of personal injury law across Illinois.
            Wherever you were hurt, whatever happened — we know exactly how to build your case.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {practiceAreas.map((area) => {
            const Icon = icons[area.icon] || Car;
            return (
              <motion.div
                key={area.slug}
                variants={fadeUp}
                className="group relative bg-white border border-[#E2E6F0] rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Hover blue left border */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1B4FD8] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top rounded-l-xl" />

                <div className="w-12 h-12 bg-[rgba(27,79,216,0.08)] rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#1B4FD8]" />
                </div>

                <h3
                  className="text-lg font-bold text-[#1A1E2E] mb-2"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {area.shortName}
                </h3>
                <p className="text-sm text-[#6B7280] mb-4 leading-relaxed line-clamp-2">
                  {area.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: "#C49B2E" }}>
                    Avg. {area.avgSettlement}
                  </span>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#1B4FD8] hover:text-[#0F2FA8] transition-colors"
                  >
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}

          {/* Free consultation card */}
          <motion.div
            variants={fadeUp}
            className="bg-[#1B4FD8] rounded-xl p-6 text-white flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-bold tracking-widest uppercase opacity-75 mb-3">
                Start Today
              </p>
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Not Sure Which Area Covers Your Case?
              </h3>
              <p className="text-sm opacity-85 leading-relaxed">
                Tell us what happened. Our intake team reviews every case and places it with the right attorney — free of charge.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-white text-[#1B4FD8] font-bold text-sm px-6 py-3 rounded hover:bg-[#F0F2F8] transition-colors"
            >
              Free Case Review <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
