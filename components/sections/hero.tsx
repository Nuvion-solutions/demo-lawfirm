"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Phone, Shield } from "lucide-react";
import { fadeUp, slideInLeft, slideInRight, fadeIn } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-[#F0F2F8] min-h-[88vh] flex items-center">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#1B4FD8 1px, transparent 1px), linear-gradient(90deg, #1B4FD8 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#1B4FD8] text-white text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
              <Shield className="w-3.5 h-3.5" />
              No Fee Unless We Win
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1E2E] leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              When You&apos;ve Been Hurt,
              <span className="block text-[#1B4FD8]">We Fight Back.</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p
              variants={fadeUp}
              className="text-lg text-[#374151] mb-8 max-w-lg leading-relaxed"
            >
              Chicago&apos;s most trusted personal injury firm. <strong className="text-[#1A1E2E]">$847M+ recovered</strong> for Illinois accident victims.
              Free consultation, 24/7. No upfront costs. Ever.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold tracking-wide uppercase px-8 py-4 rounded text-sm transition-all duration-200 shadow-lg hover:shadow-xl"
                style={{ animation: "pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite" }}
              >
                Get Free Consultation
              </Link>
              <a
                href="tel:3125550847"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#1A1E2E] text-[#1A1E2E] hover:border-[#1B4FD8] hover:text-[#1B4FD8] font-bold tracking-wide uppercase px-8 py-4 rounded text-sm transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                Call (312) 555-0847
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              {["No Upfront Fees", "Free Case Review", "98% Success Rate"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-sm font-medium text-[#374151]">
                  <CheckCircle2 className="w-4 h-4 text-[#0A7C4E]" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — image + floating card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=700&h=800&fit=crop"
                alt="Hargrove & Associates attorneys"
                width={700}
                height={800}
                className="w-full h-[560px] object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1E2E]/20 to-transparent" />
            </div>

            {/* Floating result card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-6 -left-8 bg-white rounded-xl p-4 shadow-xl border-l-4 border-[#1B4FD8] max-w-xs"
            >
              <p className="text-xs font-semibold text-[#1B4FD8] uppercase tracking-wider mb-1">
                Recent Victory
              </p>
              <p className="text-2xl font-bold text-[#1A1E2E]" style={{ fontFamily: "var(--font-playfair), serif" }}>
                $2.4M Awarded
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Car Accident · Cook County · 2024
              </p>
            </motion.div>

            {/* Stats badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -top-4 -right-4 bg-[#1B4FD8] text-white rounded-xl p-4 shadow-xl text-center"
            >
              <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-playfair), serif" }}>20</p>
              <p className="text-xs font-medium opacity-90">Years Fighting</p>
              <p className="text-xs opacity-75">for Illinois</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
