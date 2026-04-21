"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Loader2, CheckCircle2, AlertTriangle, Scale, Phone } from "lucide-react";
import Link from "next/link";

interface Analysis {
  documentType: string;
  keyFindings: string[];
  redFlags: string[];
  legalRelevance: string;
  recommendedAction: string;
  estimatedImpact?: string;
  disclaimer: string;
}

const SAMPLE_TEXTS = [
  { label: "Police Report", text: "Police Report — Case #2024-0847\nOfficer responding at 14:32 on I-90 eastbound. Vehicle 1 (Honda Accord, plaintiff) stopped at red light. Vehicle 2 (Ford F-150) rear-ended Vehicle 1 at estimated 45 mph. Driver of Vehicle 2 cited for following too closely. Plaintiff complained of neck and back pain at scene. Ambulance dispatched, plaintiff transported to Northwestern Memorial Hospital. Witness statements confirm vehicle 2 failed to slow. Insurance information for both parties exchanged." },
  { label: "Medical Record", text: "Emergency Department Discharge Summary — Northwestern Memorial Hospital\nPatient presented following motor vehicle accident. Chief complaint: cervical and lumbar pain rated 8/10. MRI cervical spine reveals C5-C6 disc herniation with moderate neural foraminal narrowing. Lumbar MRI shows L4-L5 disc protrusion. Treatment: pain management, orthopedic referral, physical therapy 3x/week for 8 weeks. Follow-up in 2 weeks. Work restrictions: sedentary duty only, lifting limited to 10 lbs. Patient unable to perform regular job duties as warehouse worker." },
  { label: "Insurance Letter", text: "RE: Claim #IL-2024-88472 — Settlement Offer\nDear Claimant: After reviewing the available information regarding the above-referenced claim, State Farm is prepared to offer $18,500 in full settlement of all claims arising from the October 15, 2024 accident. This offer is based on our review of the police report and initial medical records. Please respond within 30 days. To accept, sign the enclosed Release of All Claims. This offer does not represent an admission of liability." },
];

export default function DocumentWidget() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Analysis | null>(null);
  const [error, setError] = useState(false);

  const analyze = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentText: text }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto space-y-5"
      >
        {/* Document type header */}
        <div className="bg-white border border-[#E2E6F0] rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[rgba(27,79,216,0.08)] flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#1B4FD8]" />
            </div>
            <div>
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">Document Identified As</p>
              <h3
                className="text-lg font-bold text-[#1A1E2E]"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {result.documentType}
              </h3>
            </div>
            {result.estimatedImpact && (
              <span className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full bg-[rgba(27,79,216,0.08)] text-[#1B4FD8]">
                {result.estimatedImpact}
              </span>
            )}
          </div>

          {/* Key findings */}
          <div className="mb-5">
            <p className="text-xs font-bold text-[#1A1E2E] uppercase tracking-wider mb-3">
              Key Findings
            </p>
            <ul className="space-y-2">
              {result.keyFindings.map((finding, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#374151]">
                  <CheckCircle2 className="w-4 h-4 text-[#0A7C4E] mt-0.5 shrink-0" />
                  {finding}
                </li>
              ))}
            </ul>
          </div>

          {/* Red flags */}
          <div className="mb-5">
            <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Points Requiring Attention
            </p>
            <ul className="space-y-2">
              {result.redFlags.map((flag, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  {flag}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal relevance */}
          <div className="border-l-4 border-[#1B4FD8] bg-[rgba(27,79,216,0.04)] rounded-r-xl px-4 py-4 mb-5">
            <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-wider mb-2">
              Legal Relevance
            </p>
            <p className="text-sm text-[#374151] leading-relaxed">
              {result.legalRelevance}
            </p>
          </div>

          {/* Recommended action */}
          <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl px-4 py-4 mb-6">
            <p className="text-xs font-bold text-[#1A1E2E] uppercase tracking-wider mb-2">
              Recommended Action
            </p>
            <p className="text-sm text-[#374151] leading-relaxed">
              {result.recommendedAction}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold text-sm py-3 rounded transition-colors"
            >
              <Scale className="w-4 h-4" />
              Discuss With an Attorney
            </Link>
            <button
              onClick={() => { setResult(null); setText(""); }}
              className="flex-1 inline-flex items-center justify-center gap-2 border border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8] hover:text-[#1B4FD8] font-semibold text-sm py-3 rounded transition-colors"
            >
              Analyze Another Document
            </button>
          </div>

          <p className="text-xs text-[#6B7280] mt-4">{result.disclaimer}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white border border-[#E2E6F0] rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-[#F8F9FC] border-b border-[#E2E6F0] px-5 py-4">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#1B4FD8]" />
            <div>
              <h3 className="text-sm font-bold text-[#1A1E2E]">Document Intelligence</h3>
              <p className="text-xs text-[#6B7280]">Paste your document text for instant AI analysis</p>
            </div>
          </div>
        </div>

        <div className="p-5">
          {/* Sample document buttons */}
          <div className="mb-3">
            <p className="text-xs text-[#6B7280] mb-2">Try a sample document:</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_TEXTS.map((sample) => (
                <button
                  key={sample.label}
                  onClick={() => setText(sample.text)}
                  className="text-xs border border-[#1B4FD8]/30 text-[#1B4FD8] px-3 py-1.5 rounded-full hover:bg-[rgba(27,79,216,0.06)] transition-colors"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your accident report, medical summary, discharge papers, insurance letter, or any document related to your injury claim..."
            rows={8}
            className="w-full border border-[#E2E6F0] rounded-xl px-4 py-3 text-sm text-[#374151] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors resize-none"
          />

          <p className="text-xs text-[#6B7280] mt-2 mb-4">
            Accepted: police reports, medical records, hospital discharge summaries, insurance letters, employer incident reports.
            Do not include social security numbers or other sensitive information not relevant to your claim.
          </p>

          <button
            onClick={analyze}
            disabled={!text.trim() || loading}
            className="w-full bg-[#1B4FD8] hover:bg-[#0F2FA8] disabled:opacity-40 text-white font-bold uppercase tracking-wide text-sm py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Reviewing Document...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                Analyze Document
              </>
            )}
          </button>

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mt-3">
              We&apos;re having trouble right now. Please call (312) 555-0847 — we&apos;re available 24/7.
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-[#6B7280]">
        <Scale className="w-3.5 h-3.5" />
        AI analysis for informational purposes only · Not legal advice ·
        <a href="tel:3125550847" className="text-[#1B4FD8] font-medium hover:underline">
          (312) 555-0847
        </a>
      </div>
    </div>
  );
}
