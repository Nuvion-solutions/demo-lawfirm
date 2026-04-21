"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Phone, ArrowRight, Clock } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { PracticeArea } from "@/lib/practice-areas";
import { attorneys } from "@/lib/attorneys";
import IntakeForm from "@/components/ai/intake-form";
import { staggerContainer, fadeUp, slideInLeft } from "@/lib/animations";

const typeColors: Record<string, string> = {
  "Car Accident": "bg-blue-50 text-[#1B4FD8] border-[#1B4FD8]/20",
  "Workplace Injury": "bg-orange-50 text-orange-700 border-orange-200",
  "Medical Malpractice": "bg-purple-50 text-purple-700 border-purple-200",
  "Slip & Fall": "bg-green-50 text-green-700 border-green-200",
  "Wrongful Death": "bg-red-50 text-red-700 border-red-200",
};

export default function PracticeAreaPage({ area }: { area: PracticeArea }) {
  const areaAttorneys = attorneys.filter((a) =>
    area.attorneys.includes(a.name)
  );

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-white to-[#F0F2F8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={slideInLeft}>
              <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-3">
                Practice Area
              </p>
              <h1
                className="text-4xl lg:text-5xl font-bold text-[#1A1E2E] mb-5 leading-tight"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {area.shortName}
              </h1>
              <p className="text-lg text-[#374151] mb-8 leading-relaxed">
                {area.longDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Link
                  href="#intake"
                  className="inline-flex items-center justify-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold uppercase tracking-wide text-sm px-7 py-4 rounded transition-colors"
                >
                  Free Case Review <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:3125550847"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#1A1E2E] text-[#1A1E2E] hover:border-[#1B4FD8] hover:text-[#1B4FD8] font-bold uppercase tracking-wide text-sm px-7 py-4 rounded transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (312) 555-0847
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                <Clock className="w-4 h-4 text-[#1B4FD8]" />
                <span>
                  Statute of limitations: <strong className="text-[#1A1E2E]">{area.statute}</strong>
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:block relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={area.heroImage}
                  alt={area.name}
                  width={700}
                  height={480}
                  className="w-full h-96 object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg border-l-4 border-[#C49B2E]">
                <p className="text-xs text-[#6B7280] uppercase tracking-wider">Average Settlement</p>
                <p className="text-2xl font-bold text-[#1A1E2E]" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {area.avgSettlement}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What we handle */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2
                className="text-2xl font-bold text-[#1A1E2E] mb-6"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Common {area.shortName} Cases We Handle
              </h2>
              <ul className="space-y-3">
                {area.commonCauses.map((cause) => (
                  <li key={cause} className="flex items-start gap-3 text-[#374151]">
                    <CheckCircle2 className="w-5 h-5 text-[#0A7C4E] shrink-0 mt-0.5" />
                    {cause}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2
                className="text-2xl font-bold text-[#1A1E2E] mb-6"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                What We Must Prove to Win Your Case
              </h2>
              <ul className="space-y-3">
                {area.whatWeProve.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1B4FD8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-[#374151]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 bg-[#F8F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-bold text-[#1A1E2E] mb-8"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Recent {area.shortName} Results
          </h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-5"
          >
            {area.results.map((result, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white border border-[#E2E6F0] rounded-xl p-6"
              >
                <p
                  className="text-3xl font-bold text-[#1B4FD8] mb-2"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {result.amount}
                </p>
                <p className="text-sm text-[#374151] mb-3">{result.description}</p>
                <p className="text-xs text-[#6B7280]">{result.county} · {result.year}</p>
              </motion.div>
            ))}
          </motion.div>
          <p className="text-xs text-[#6B7280] mt-5">
            Past results do not guarantee similar outcomes. Every case is evaluated on its own merits.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-bold text-[#1A1E2E] mb-8 text-center"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            How We Handle Your Case
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: "1", title: "Free Consultation", desc: "We review your case, explain your rights, and tell you honestly what we can do for you — at no charge." },
              { step: "2", title: "Investigation", desc: "We secure evidence, interview witnesses, obtain expert opinions, and build the strongest possible factual record." },
              { step: "3", title: "Negotiation", desc: "Armed with a complete liability and damages picture, we demand full value from the insurance company — and hold firm." },
              { step: "4", title: "Trial if Needed", desc: "If they won't pay what your case is worth, we go to court. Our trial record makes insurers take us seriously at every stage." },
            ].map((item) => (
              <div key={item.step} className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-5">
                <div className="w-10 h-10 rounded-full bg-[#1B4FD8] text-white font-bold text-lg flex items-center justify-center mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {item.step}
                </div>
                <h3 className="font-bold text-[#1A1E2E] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#F0F2F8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-bold text-[#1A1E2E] mb-8 text-center"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Frequently Asked Questions
          </h2>
          <Accordion className="space-y-3">
            {area.faq.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white border border-[#E2E6F0] rounded-xl px-5 py-1"
              >
                <AccordionTrigger className="text-left font-semibold text-[#1A1E2E] hover:text-[#1B4FD8] hover:no-underline text-sm py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#374151] leading-relaxed pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Attorneys sidebar + intake */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-10">
            {/* Intake form */}
            <div id="intake">
              <h2
                className="text-2xl font-bold text-[#1A1E2E] mb-6"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Get a Free Case Assessment
              </h2>
              <IntakeForm />
            </div>

            {/* Attorney sidebar */}
            <div>
              <h3
                className="text-lg font-bold text-[#1A1E2E] mb-5"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Attorneys Who Handle {area.shortName}
              </h3>
              <div className="space-y-4">
                {areaAttorneys.map((attorney) => (
                  <div key={attorney.slug} className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-4">
                    <p className="font-bold text-[#1A1E2E] text-sm">{attorney.name}</p>
                    <p className="text-xs text-[#1B4FD8] mb-2">{attorney.title}</p>
                    <p className="text-xs text-[#6B7280] mb-1">
                      {attorney.yearsExperience} years · {attorney.recovered} recovered
                    </p>
                    <p className="text-xs text-[#6B7280]">{attorney.lawSchool}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-[#1B4FD8] text-white rounded-xl p-5 text-center">
                <p className="font-bold mb-1" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Ready to Talk?
                </p>
                <p className="text-xs opacity-80 mb-4">
                  Our attorneys are available now.
                </p>
                <a
                  href="tel:3125550847"
                  className="flex items-center justify-center gap-2 bg-white text-[#1B4FD8] font-bold text-sm py-2.5 rounded hover:bg-[#F0F2F8] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (312) 555-0847
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
