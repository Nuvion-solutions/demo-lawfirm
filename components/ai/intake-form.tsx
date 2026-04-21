"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, ChevronRight, Phone, Loader2 } from "lucide-react";
import Link from "next/link";

interface Answers {
  incidentType: string;
  timeframe: string;
  injurySeverity: string;
  medicalTreatment: string;
  liability: string;
  policeReport: string;
  name: string;
  phone: string;
  email: string;
  bestTime: string;
}

interface Result {
  caseStrength: string;
  caseStrengthScore: number;
  assessment: string;
  estimatedRange: string;
  keyFactors: string[];
  urgency: string;
  nextStep: string;
  assignedAttorney?: string;
  immediateActions?: string[];
}

const STEPS = [
  {
    id: 1,
    title: "What Happened?",
    subtitle: "Tell us about the type of incident",
  },
  {
    id: 2,
    title: "Your Injuries",
    subtitle: "Help us understand the impact",
  },
  {
    id: 3,
    title: "The Circumstances",
    subtitle: "Liability and documentation",
  },
  {
    id: 4,
    title: "Contact Information",
    subtitle: "An attorney will reach out to you directly",
  },
];

const strengthColors = {
  STRONG: { bg: "#0A7C4E", label: "Strong Case", text: "Your case shows significant potential." },
  POSSIBLE: { bg: "#1B4FD8", label: "Possible Claim", text: "Your case warrants further review." },
  UNCLEAR: { bg: "#C49B2E", label: "Needs Review", text: "An attorney will evaluate your options." },
};

export default function IntakeForm() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState(false);

  const set = (key: keyof Answers, value: string) =>
    setAnswers((prev) => ({ ...prev, [key]: value }));

  const canNext = () => {
    if (step === 1) return answers.incidentType && answers.timeframe;
    if (step === 2) return answers.injurySeverity && answers.medicalTreatment;
    if (step === 3) return answers.liability && answers.policeReport;
    if (step === 4) return answers.name && answers.phone && answers.email;
    return false;
  };

  const submit = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const progressPct = (step / 4) * 100;

  if (result) {
    const strength = strengthColors[result.caseStrength as keyof typeof strengthColors] ?? strengthColors.UNCLEAR;
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        {/* Score meter */}
        <div className="bg-white border border-[#E2E6F0] rounded-2xl p-8 mb-6 shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
              style={{ background: strength.bg }}
            >
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-1">
                Case Strength Assessment
              </p>
              <h3
                className="text-2xl font-bold text-[#1A1E2E]"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {strength.label}
              </h3>
            </div>
          </div>

          {/* Score bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-[#6B7280] mb-2">
              <span>Case Strength Score</span>
              <span className="font-bold text-[#1A1E2E]">{result.caseStrengthScore}/100</span>
            </div>
            <div className="h-3 bg-[#F0F2F8] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.caseStrengthScore}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: strength.bg }}
              />
            </div>
          </div>

          <p className="text-[#374151] leading-relaxed mb-6">{result.assessment}</p>

          {result.estimatedRange && result.estimatedRange !== "To Be Determined" && (
            <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-4 mb-5">
              <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">
                Estimated Recovery Range
              </p>
              <p
                className="text-2xl font-bold text-[#1B4FD8]"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {result.estimatedRange}
              </p>
              <p className="text-xs text-[#6B7280] mt-1">
                Based on similar Illinois cases — individual results vary
              </p>
            </div>
          )}

          {result.keyFactors && (
            <div className="mb-5">
              <p className="text-sm font-semibold text-[#1A1E2E] mb-2">Key Factors in Your Assessment:</p>
              <ul className="space-y-2">
                {result.keyFactors.map((factor, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#374151]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A7C4E] mt-0.5 shrink-0" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.urgency && (
            <div className="border-l-4 border-[#1B4FD8] bg-[rgba(27,79,216,0.05)] rounded-r-xl px-4 py-3 mb-5">
              <p className="text-sm text-[#374151]">
                <span className="font-semibold text-[#1B4FD8]">Time-Sensitive: </span>
                {result.urgency}
              </p>
            </div>
          )}

          {result.nextStep && (
            <div className="text-sm text-[#374151] mb-5">
              <span className="font-semibold">Next Step: </span>{result.nextStep}
            </div>
          )}

          {result.assignedAttorney && (
            <p className="text-sm text-[#6B7280] mb-5">
              <span className="font-medium text-[#1A1E2E]">Assigned to: </span>
              {result.assignedAttorney}
            </p>
          )}

          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold uppercase tracking-wide px-6 py-4 rounded text-sm transition-colors w-full"
          >
            Speak With an Attorney Now
          </Link>
          <a
            href="tel:3125550847"
            className="flex items-center justify-center gap-2 text-[#1B4FD8] font-semibold text-sm mt-3 hover:text-[#0F2FA8]"
          >
            <Phone className="w-4 h-4" />
            Or call: (312) 555-0847
          </a>
        </div>

        {result.immediateActions && (
          <div className="bg-white border border-[#E2E6F0] rounded-2xl p-6">
            <p className="text-sm font-bold text-[#1A1E2E] mb-3 uppercase tracking-wider">
              Immediate Actions to Protect Your Case
            </p>
            <ul className="space-y-2">
              {result.immediateActions.map((action, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#374151]">
                  <span className="w-5 h-5 rounded-full bg-[#1B4FD8] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    {i + 1}
                  </span>
                  {action}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-xs text-[#6B7280] text-center mt-4">
          This assessment is for informational purposes only and does not constitute legal advice.
          Results may vary based on the specific facts of your case.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-[#6B7280] mb-2">
          <span>Step {step} of 4 — {STEPS[step - 1].title}</span>
          <span>{Math.round(progressPct)}% complete</span>
        </div>
        <div className="h-2 bg-[#E2E6F0] rounded-full overflow-hidden">
          <motion.div
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4 }}
            className="h-full bg-[#1B4FD8] rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                s.id <= step
                  ? "bg-[#1B4FD8] text-white"
                  : "bg-[#E2E6F0] text-[#6B7280]"
              }`}
            >
              {s.id < step ? "✓" : s.id}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#E2E6F0] rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-[#F8F9FC] border-b border-[#E2E6F0] px-6 py-4">
          <h3
            className="text-lg font-bold text-[#1A1E2E]"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {STEPS[step - 1].title}
          </h3>
          <p className="text-sm text-[#6B7280]">{STEPS[step - 1].subtitle}</p>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-3">
                      What type of incident occurred?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { value: "car-accident", label: "Car Accident" },
                        { value: "workplace-injury", label: "Workplace Injury" },
                        { value: "medical-malpractice", label: "Medical Malpractice" },
                        { value: "slip-and-fall", label: "Slip & Fall" },
                        { value: "wrongful-death", label: "Wrongful Death" },
                        { value: "other", label: "Other" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => set("incidentType", opt.value)}
                          className={`px-4 py-3 text-sm font-medium border rounded-lg text-left transition-all ${
                            answers.incidentType === opt.value
                              ? "border-[#1B4FD8] bg-[rgba(27,79,216,0.06)] text-[#1B4FD8]"
                              : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-3">
                      When did this happen?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { value: "30-days", label: "Within 30 days" },
                        { value: "1-6-months", label: "1–6 months ago" },
                        { value: "6-12-months", label: "6–12 months ago" },
                        { value: "over-1-year", label: "Over a year ago" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => set("timeframe", opt.value)}
                          className={`px-4 py-3 text-sm font-medium border rounded-lg text-left transition-all ${
                            answers.timeframe === opt.value
                              ? "border-[#1B4FD8] bg-[rgba(27,79,216,0.06)] text-[#1B4FD8]"
                              : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-3">
                      Were you injured?
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { value: "serious-injury", label: "Yes — serious injuries requiring significant medical care" },
                        { value: "minor-injury", label: "Yes — minor injuries (pain, soreness, cuts)" },
                        { value: "not-sure", label: "Not sure yet — symptoms appeared later" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => set("injurySeverity", opt.value)}
                          className={`px-4 py-3 text-sm font-medium border rounded-lg text-left transition-all ${
                            answers.injurySeverity === opt.value
                              ? "border-[#1B4FD8] bg-[rgba(27,79,216,0.06)] text-[#1B4FD8]"
                              : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-3">
                      Did you receive medical treatment?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { value: "hospital", label: "Yes — hospital / ER" },
                        { value: "urgent-care", label: "Yes — urgent care" },
                        { value: "doctor", label: "Yes — doctor / specialist" },
                        { value: "not-yet", label: "Not yet" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => set("medicalTreatment", opt.value)}
                          className={`px-4 py-3 text-sm font-medium border rounded-lg text-left transition-all ${
                            answers.medicalTreatment === opt.value
                              ? "border-[#1B4FD8] bg-[rgba(27,79,216,0.06)] text-[#1B4FD8]"
                              : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-3">
                      Was someone else at fault?
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { value: "clearly-at-fault", label: "Yes — clearly another party's fault" },
                        { value: "possibly", label: "Possibly — some fault on their side" },
                        { value: "not-sure", label: "Not sure — unclear what happened" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => set("liability", opt.value)}
                          className={`px-4 py-3 text-sm font-medium border rounded-lg text-left transition-all ${
                            answers.liability === opt.value
                              ? "border-[#1B4FD8] bg-[rgba(27,79,216,0.06)] text-[#1B4FD8]"
                              : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-3">
                      Was a police or incident report filed?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: "yes", label: "Yes" },
                        { value: "no", label: "No" },
                        { value: "not-applicable", label: "N/A" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => set("policeReport", opt.value)}
                          className={`px-4 py-3 text-sm font-medium border rounded-lg text-center transition-all ${
                            answers.policeReport === opt.value
                              ? "border-[#1B4FD8] bg-[rgba(27,79,216,0.06)] text-[#1B4FD8]"
                              : "border-[#E2E6F0] text-[#374151] hover:border-[#1B4FD8]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <p className="text-sm text-[#6B7280] bg-[#F8F9FC] border border-[#E2E6F0] rounded-lg px-4 py-3">
                    An attorney will review your case and contact you personally.
                    Your information is confidential and protected by attorney-client privilege.
                  </p>
                  {[
                    { key: "name" as keyof Answers, label: "Your Full Name", placeholder: "First and last name", type: "text" },
                    { key: "phone" as keyof Answers, label: "Phone Number", placeholder: "(312) 555-0000", type: "tel" },
                    { key: "email" as keyof Answers, label: "Email Address", placeholder: "you@email.com", type: "email" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={(answers[field.key] as string) || ""}
                        onChange={(e) => set(field.key, e.target.value)}
                        className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                      Best time to call
                    </label>
                    <select
                      value={answers.bestTime || ""}
                      onChange={(e) => set("bestTime", e.target.value)}
                      className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] focus:outline-none focus:border-[#1B4FD8] transition-colors bg-white"
                    >
                      <option value="">Select a time...</option>
                      <option value="morning">Morning (8am – 12pm)</option>
                      <option value="afternoon">Afternoon (12pm – 5pm)</option>
                      <option value="evening">Evening (5pm – 8pm)</option>
                      <option value="anytime">Anytime</option>
                    </select>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-[#E2E6F0] px-6 py-4 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="text-sm text-[#6B7280] hover:text-[#374151] transition-colors"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext()}
              className="inline-flex items-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-semibold px-6 py-2.5 rounded text-sm transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={!canNext() || loading}
              className="inline-flex items-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-semibold px-6 py-2.5 rounded text-sm transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing Your Case...
                </>
              ) : (
                <>Get My Case Assessment <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mt-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          We&apos;re having trouble right now. Please call (312) 555-0847 — we&apos;re available 24/7.
        </div>
      )}
    </div>
  );
}
