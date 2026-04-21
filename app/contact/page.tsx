"use client";

import { useState } from "react";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", caseType: "", message: "", bestTime: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <>
      <div className="bg-[#1B4FD8] text-white text-xs font-medium py-2.5 text-center px-4">
        <span className="flex items-center justify-center gap-2">
          <Phone className="w-3 h-3" />
          Free Consultation 24/7 —
          <a href="tel:3125550847" className="font-bold hover:underline">(312) 555-0847</a>
          <span className="opacity-60">·</span> No Fee Unless We Win
        </span>
      </div>
      <Nav />

      <main>
        {/* Header */}
        <section className="bg-gradient-to-br from-white to-[#F0F2F8] py-14 border-b border-[#E2E6F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-3">Contact Us</p>
            <h1
              className="text-4xl lg:text-5xl font-bold text-[#1A1E2E] mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Get Your Free Consultation
            </h1>
            <p className="text-lg text-[#374151] max-w-xl">
              No fee, no obligation. An attorney reviews every inquiry personally and
              responds within 15 minutes during business hours.
            </p>
          </div>
        </section>

        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_380px] gap-12">
              {/* Form */}
              <div>
                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-[#0A7C4E] rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-9 h-9 text-white" />
                    </div>
                    <h2
                      className="text-2xl font-bold text-[#1A1E2E] mb-3"
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      Message Received
                    </h2>
                    <p className="text-[#374151] mb-2">
                      Thank you, <strong>{form.name}</strong>. An attorney will review your message and
                      contact you within 15 minutes during business hours.
                    </p>
                    <p className="text-sm text-[#6B7280]">
                      For urgent matters, call us directly at{" "}
                      <a href="tel:3125550847" className="text-[#1B4FD8] font-semibold">
                        (312) 555-0847
                      </a>{" "}
                      — available 24/7.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="(312) 555-0000"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                          Type of Case
                        </label>
                        <select
                          value={form.caseType}
                          onChange={(e) => setForm({ ...form, caseType: e.target.value })}
                          className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] focus:outline-none focus:border-[#1B4FD8] transition-colors bg-white"
                        >
                          <option value="">Select a practice area</option>
                          <option value="car-accident">Car Accident</option>
                          <option value="workplace">Workplace Injury</option>
                          <option value="medical">Medical Malpractice</option>
                          <option value="slip-fall">Slip & Fall</option>
                          <option value="wrongful-death">Wrongful Death</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                          Best Time to Call
                        </label>
                        <select
                          value={form.bestTime}
                          onChange={(e) => setForm({ ...form, bestTime: e.target.value })}
                          className="w-full border border-[#E2E6F0] rounded-lg px-4 py-2.5 text-sm text-[#374151] focus:outline-none focus:border-[#1B4FD8] transition-colors bg-white"
                        >
                          <option value="">Select a time</option>
                          <option value="morning">Morning (8am – 12pm)</option>
                          <option value="afternoon">Afternoon (12pm – 5pm)</option>
                          <option value="evening">Evening (5pm – 8pm)</option>
                          <option value="anytime">Anytime</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-[#1A1E2E] block mb-1.5">
                        Tell Us What Happened
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Briefly describe the incident, when it happened, and your injuries..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full border border-[#E2E6F0] rounded-lg px-4 py-3 text-sm text-[#374151] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors resize-none"
                      />
                    </div>
                    <p className="text-xs text-[#6B7280]">
                      By submitting this form, you agree to be contacted about your inquiry.
                      Your information is confidential and protected by attorney-client privilege.
                      This form does not establish an attorney-client relationship.
                    </p>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#1B4FD8] hover:bg-[#0F2FA8] disabled:opacity-60 text-white font-bold uppercase tracking-wide text-sm py-4 rounded transition-colors flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Submit — Get Free Consultation"
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-5">
                <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-6">
                  <h3
                    className="text-lg font-bold text-[#1A1E2E] mb-4"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <a href="tel:3125550847" className="flex items-start gap-3 text-sm text-[#374151] hover:text-[#1B4FD8] transition-colors">
                      <Phone className="w-5 h-5 text-[#1B4FD8] shrink-0" />
                      <div>
                        <p className="font-semibold">(312) 555-0847</p>
                        <p className="text-xs text-[#6B7280]">Emergency line available 24/7</p>
                      </div>
                    </a>
                    <a href="mailto:intake@hargrove-associates.com" className="flex items-start gap-3 text-sm text-[#374151] hover:text-[#1B4FD8] transition-colors">
                      <Mail className="w-5 h-5 text-[#1B4FD8] shrink-0" />
                      <div>
                        <p className="font-semibold">intake@hargrove-associates.com</p>
                        <p className="text-xs text-[#6B7280]">Response within 1 business hour</p>
                      </div>
                    </a>
                    <div className="flex items-start gap-3 text-sm text-[#374151]">
                      <MapPin className="w-5 h-5 text-[#1B4FD8] shrink-0" />
                      <div>
                        <p className="font-semibold">100 N. LaSalle Street, Suite 2200</p>
                        <p className="text-xs text-[#6B7280]">Chicago, IL 60602</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#374151]">
                      <Clock className="w-5 h-5 text-[#1B4FD8] shrink-0" />
                      <div>
                        <p className="font-semibold">Mon–Fri: 8:00 AM – 7:00 PM</p>
                        <p className="text-xs text-[#6B7280]">Sat: 9:00 AM – 2:00 PM · Emergency line 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1B4FD8] rounded-xl p-5 text-white">
                  <h3 className="font-bold mb-2" style={{ fontFamily: "var(--font-playfair), serif" }}>
                    Why Contact Us First?
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Free case review — no obligation",
                      "Attorney responds personally",
                      "No fee unless we win",
                      "Attorney-client privilege from first call",
                      "Available 24/7 for emergencies",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 opacity-90">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-5 text-center">
                  <p className="text-xs text-[#6B7280] mb-2">Prefer to call right now?</p>
                  <a
                    href="tel:3125550847"
                    className="flex items-center justify-center gap-2 bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold text-sm py-3 rounded transition-colors"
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

      <Footer />
    </>
  );
}
