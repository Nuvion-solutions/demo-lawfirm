import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import { attorneys } from "@/lib/attorneys";
import { CheckCircle2, Phone, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Attorneys",
  description:
    "Meet the Hargrove & Associates legal team — experienced Chicago personal injury attorneys who fight to maximize your recovery.",
};

export default function AttorneysPage() {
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
        <section className="bg-gradient-to-br from-white to-[#F0F2F8] py-16 border-b border-[#E2E6F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-3">Our Team</p>
            <h1
              className="text-4xl lg:text-5xl font-bold text-[#1A1E2E] mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Attorneys Who Win
            </h1>
            <p className="text-lg text-[#374151] max-w-2xl">
              Our attorneys average 13 years of experience and have collectively recovered over
              $612 million for Illinois personal injury victims. Every client gets direct access
              to their assigned attorney — not a paralegal.
            </p>
          </div>
        </section>

        {/* Attorney profiles */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {attorneys.map((attorney, i) => (
              <div
                key={attorney.slug}
                className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 items-start`}
              >
                {/* Photo */}
                <div className="w-full lg:w-72 shrink-0">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4]">
                    <Image
                      src={attorney.image}
                      alt={attorney.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Stats */}
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-3 text-center">
                      <p className="text-xl font-bold text-[#1B4FD8]" style={{ fontFamily: "var(--font-playfair), serif" }}>
                        {attorney.yearsExperience}
                      </p>
                      <p className="text-xs text-[#6B7280]">Years Experience</p>
                    </div>
                    <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-xl p-3 text-center">
                      <p className="text-xl font-bold" style={{ fontFamily: "var(--font-playfair), serif", color: "#C49B2E" }}>
                        {attorney.recovered}
                      </p>
                      <p className="text-xs text-[#6B7280]">Recovered</p>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#1B4FD8] uppercase tracking-widest mb-2">
                    {attorney.title}
                  </p>
                  <h2
                    className="text-3xl font-bold text-[#1A1E2E] mb-1"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {attorney.name}
                  </h2>
                  <p className="text-sm text-[#6B7280] mb-5">{attorney.barNumber}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {attorney.specialties.map((s) => (
                      <span
                        key={s}
                        className="text-xs border border-[#1B4FD8]/30 text-[#1B4FD8] px-3 py-1 rounded-full bg-[rgba(27,79,216,0.05)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="text-[#374151] leading-relaxed mb-6">{attorney.bio}</p>

                  <div className="grid sm:grid-cols-2 gap-5 mb-6">
                    <div>
                      <p className="text-xs font-bold text-[#1A1E2E] uppercase tracking-wider mb-2">Education</p>
                      {attorney.education.map((e) => (
                        <p key={e} className="text-sm text-[#374151] mb-1 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0A7C4E] shrink-0 mt-0.5" />
                          {e}
                        </p>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1A1E2E] uppercase tracking-wider mb-2">
                        Bar Admissions
                      </p>
                      {attorney.admissions.map((a) => (
                        <p key={a} className="text-sm text-[#374151] mb-1 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1B4FD8] shrink-0 mt-0.5" />
                          {a}
                        </p>
                      ))}
                    </div>
                  </div>

                  {attorney.awards.length > 0 && (
                    <div>
                      <p className="text-xs font-bold text-[#1A1E2E] uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Award className="w-4 h-4" style={{ color: "#C49B2E" }} />
                        Recognition & Awards
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {attorney.awards.map((award) => (
                          <span
                            key={award}
                            className="text-xs bg-[rgba(196,155,46,0.08)] border border-[#C49B2E]/30 text-[#1A1E2E] px-3 py-1 rounded-full"
                          >
                            {award}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1B4FD8] py-14">
          <div className="max-w-3xl mx-auto text-center px-4">
            <h2
              className="text-3xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Ready to Meet Your Attorney?
            </h2>
            <p className="text-white/80 mb-7">
              Free consultation — your attorney will personally review your case and explain your options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-[#1B4FD8] font-bold text-sm px-8 py-3.5 rounded hover:bg-[#F0F2F8] transition-colors"
              >
                Schedule Free Consultation
              </Link>
              <a
                href="tel:3125550847"
                className="flex items-center justify-center gap-2 border-2 border-white/40 text-white font-bold text-sm px-8 py-3.5 rounded hover:border-white/80 transition-colors"
              >
                <Phone className="w-4 h-4" />
                (312) 555-0847
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
