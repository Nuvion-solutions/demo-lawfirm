import type { Metadata } from "next";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import ResultsBar from "@/components/sections/results-bar";
import PracticeAreasSection from "@/components/sections/practice-areas-section";
import AIFeatures from "@/components/sections/ai-features";
import WhyHargrove from "@/components/sections/why-hargrove";
import CaseResults from "@/components/sections/case-results";
import AttorneysPreview from "@/components/sections/attorneys-preview";
import Testimonials from "@/components/sections/testimonials";
import FreeConsultationCTA from "@/components/sections/free-consultation-cta";
import IntakeForm from "@/components/ai/intake-form";
import ConsultationChat from "@/components/ai/consultation-chat";
import DocumentWidget from "@/components/ai/document-widget";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Chicago Personal Injury Attorneys | $847M+ Recovered",
  description:
    "Hargrove & Associates — Chicago's most trusted personal injury law firm. $847M+ recovered. Free consultation 24/7. No fee unless we win.",
};

export default function Home() {
  return (
    <>
      {/* Top bar */}
      <div className="bg-[#1B4FD8] text-white text-xs font-medium py-2.5 text-center px-4">
        <span className="flex items-center justify-center gap-2 flex-wrap">
          <Phone className="w-3 h-3" />
          Free Consultation Available 24/7 —
          <a href="tel:3125550847" className="font-bold hover:underline">
            (312) 555-0847
          </a>
          <span className="opacity-60">·</span>
          No Fee Unless We Win
        </span>
      </div>

      <Nav />

      <main>
        <Hero />
        <ResultsBar />
        <PracticeAreasSection />
        <AIFeatures />

        {/* AI Intake */}
        <section id="intake" className="py-20 bg-[#F0F2F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
                Smart Case Intake
              </p>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Is Your Case Worth Pursuing?
              </h2>
              <p className="text-[#6B7280] max-w-xl mx-auto">
                Answer 4 quick questions and our AI will assess your case strength,
                estimate a recovery range, and connect you with the right attorney — instantly.
              </p>
            </div>
            <IntakeForm />
          </div>
        </section>

        <WhyHargrove />
        <CaseResults />
        <AttorneysPreview />

        {/* AI Chat */}
        <section id="chat" className="py-20 bg-[#F8F9FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
                24/7 Legal Chat
              </p>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Get Answers Now — Free &amp; Confidential
              </h2>
              <p className="text-[#6B7280] max-w-xl mx-auto">
                General legal questions answered instantly. Illinois personal injury law, statute of limitations,
                how settlements work — available any time, day or night.
              </p>
            </div>
            <ConsultationChat />
          </div>
        </section>

        {/* Document Intelligence */}
        <section id="document" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest text-[#1B4FD8] uppercase mb-3">
                Document Intelligence
              </p>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#1A1E2E] mb-4"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Upload Your Documents — Get Instant Insights
              </h2>
              <p className="text-[#6B7280] max-w-xl mx-auto">
                Paste your police report, medical records, or insurance letter.
                Our AI identifies key findings, red flags, and what each document means for your claim.
              </p>
            </div>
            <DocumentWidget />
          </div>
        </section>

        <Testimonials />
        <FreeConsultationCTA />
      </main>

      <Footer />
    </>
  );
}
