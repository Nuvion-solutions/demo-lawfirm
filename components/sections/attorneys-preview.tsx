"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { attorneys } from "@/lib/attorneys";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function AttorneysPreview() {
  return (
    <section className="py-20 bg-[#F8F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4"
        >
          <div>
            <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-2">
              Your Legal Team
            </p>
            <h2
              className="text-3xl lg:text-4xl font-bold text-[#1A1E2E]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Attorneys Who Win
            </h2>
          </div>
          <Link
            href="/attorneys"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4FD8] hover:text-[#0F2FA8] transition-colors shrink-0"
          >
            Meet the Full Team <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {attorneys.map((attorney) => (
            <motion.div
              key={attorney.slug}
              variants={fadeUp}
              className="group bg-white border border-[#E2E6F0] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={attorney.image}
                  alt={attorney.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3
                  className="text-lg font-bold text-[#1A1E2E] mb-0.5"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {attorney.name}
                </h3>
                <p className="text-xs font-semibold text-[#1B4FD8] mb-2">
                  {attorney.title}
                </p>
                <p className="text-xs text-[#6B7280] mb-3">
                  {attorney.specialties.join(" · ")}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#374151]">
                    <span className="font-semibold text-[#1A1E2E]">{attorney.yearsExperience}</span> yrs experience
                  </span>
                  <span className="font-bold" style={{ color: "#C49B2E" }}>
                    {attorney.recovered}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
