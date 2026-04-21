import type { Metadata } from "next";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import PracticeAreaPage from "@/components/sections/practice-area-page";
import { getPracticeArea } from "@/lib/practice-areas";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Car Accident Attorneys Chicago",
  description:
    "Chicago car accident attorneys with a proven record. $847M+ recovered. Free consultation 24/7. No fee unless we win. Call (312) 555-0847.",
};

export default function CarAccidentsPage() {
  const area = getPracticeArea("car-accidents")!;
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
      <PracticeAreaPage area={area} />
      <Footer />
    </>
  );
}
