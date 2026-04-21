"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

export default function FreeConsultationCTA() {
  return (
    <section className="bg-[#1B4FD8] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-widest text-white/60 uppercase mb-4">
            Ready to Fight Back?
          </p>
          <h2
            className="text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Your Case Deserves a Fighter
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Free consultation. No obligation. No fee unless we win.
            Our attorneys are available right now — don&apos;t wait.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#1B4FD8] font-bold uppercase tracking-wide px-8 py-4 rounded hover:bg-[#F0F2F8] transition-colors text-sm shadow-lg"
            >
              Start Your Free Case Review <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:3125550847"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-bold uppercase tracking-wide px-8 py-4 rounded hover:border-white/80 hover:bg-white/10 transition-all text-sm"
            >
              <Phone className="w-4 h-4" />
              (312) 555-0847
            </a>
          </div>

          <p className="text-xs text-white/50 mt-8">
            Calls answered 24/7 · Average response time under 15 minutes during business hours
          </p>
        </motion.div>
      </div>
    </section>
  );
}
