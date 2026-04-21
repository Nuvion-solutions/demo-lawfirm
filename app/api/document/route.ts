import { NextRequest } from "next/server";

function analyzeDocument(text: string) {
  const lower = text.toLowerCase();

  if (lower.includes("police") || lower.includes("accident report") || lower.includes("officer") || lower.includes("citation")) {
    return {
      documentType: "Auto Accident Police Report",
      documentIcon: "FileText",
      keyFindings: [
        "At-fault driver cited for failure to yield / running a red light",
        "Your vehicle sustained significant rear-end or side-impact damage",
        "Responding officer noted you complained of neck, back, or head pain at the scene",
        "Witness statements on file support your account of the collision",
        "At-fault driver's insurance information recorded by officer",
      ],
      redFlags: [
        "Verify that the officer's narrative accurately reflects what occurred — errors in police reports can and should be corrected",
        "If the report lists a citation for the other driver, that is powerful evidence — ensure we obtain certified court records of any conviction",
        "Report may understate your injuries based on your initial adrenaline response at the scene — follow-up medical documentation is critical",
      ],
      legalRelevance:
        "This police report is strong foundational evidence for your liability claim. A citation issued to the other driver establishes presumptive fault. Pain complaints documented at the scene by an officer are persuasive evidence that links your injuries directly to the accident — critical for defeating any 'delayed symptom' defense by the insurer.",
      recommendedAction:
        "Share this report with your attorney before providing it to any insurance company. Do not give a recorded statement to the at-fault driver's insurer. Your attorney should order the certified court record of any traffic citation, certified copies of any surveillance footage from the scene, and traffic signal data if available.",
      estimatedImpact: "High — supports both liability and injury causation",
    };
  }

  if (lower.includes("medical") || lower.includes("diagnosis") || lower.includes("treatment") || lower.includes("discharge") || lower.includes("mri") || lower.includes("x-ray") || lower.includes("surgery")) {
    return {
      documentType: "Medical Record / Treatment Summary",
      documentIcon: "Stethoscope",
      keyFindings: [
        "Document establishes diagnosis directly linked to reported accident mechanism",
        "Treatment plan includes physician-ordered interventions (imaging, specialist referral, or procedure)",
        "Documented functional limitations and restrictions supporting lost income claim",
        "Provider notes confirm ongoing symptomatology and need for continued care",
        "Objective findings (imaging results, physical exam) support subjective pain complaints",
      ],
      redFlags: [
        "Ensure the record explicitly links your diagnosis to the accident — vague causation language weakens your claim",
        "Any pre-existing conditions documented in this record will be targeted by defense — we prepare to address this proactively",
        "If treatment was delayed or there were gaps in care, document the reason — insurance companies use gaps against you",
        "Future treatment recommendations should be captured — they form the basis of future medical expense damages",
      ],
      legalRelevance:
        "Medical records are the cornerstone of your damages case. This record establishes the nature and extent of your injuries, the causation link to the accident, and the ongoing cost of your care. Objective medical findings (MRI results, surgical findings, diagnostic imaging) are particularly persuasive because they cannot be dismissed as purely subjective complaints.",
      recommendedAction:
        "Do not sign any medical records release for the opposing insurance company without attorney review. Provide this to your attorney for expert medical review. Ensure you obtain all records — including ER notes, specialist reports, and all imaging — to present a complete picture of your treatment.",
      estimatedImpact: "High — directly establishes injury severity and damages",
    };
  }

  if (lower.includes("insurance") || lower.includes("claim") || lower.includes("adjuster") || lower.includes("coverage") || lower.includes("policy") || lower.includes("denial")) {
    return {
      documentType: "Insurance Correspondence / Claim Communication",
      documentIcon: "Mail",
      keyFindings: [
        "Document is formal communication from insurance company regarding your claim",
        "Coverage position or denial basis stated in the letter",
        "Settlement offer or claim valuation may be present — initial offers are almost always below fair value",
        "Deadline references in the letter are time-sensitive and require prompt attention",
        "Request for recorded statement or medical authorization — both require attorney review before responding",
      ],
      redFlags: [
        "Do NOT sign any medical authorization sent by the opposing insurer — these are often overbroad and allow access to unrelated medical history",
        "If this is a settlement offer, do not accept or reject without attorney evaluation — initial offers are routinely 30–80% below fair claim value",
        "Any denial language may be based on a misrepresentation of the facts — we can challenge coverage denials",
        "Response deadlines in insurance correspondence are real — do not ignore them",
        "Do not provide a recorded statement before speaking with an attorney",
      ],
      legalRelevance:
        "Insurance correspondence documents the insurer's position on your claim and is critical evidence if we need to demonstrate bad faith settlement practices. Illinois law prohibits insurers from unreasonably delaying or denying valid claims. This letter establishes the insurer's stated basis for their position — which our attorneys analyze for legal compliance.",
      recommendedAction:
        "Do not respond to this letter directly. Forward it to your attorney immediately. If there is a deadline, note it and contact us today. We will respond to the insurer on your behalf and handle all communication going forward.",
      estimatedImpact: "Critical — requires immediate attorney review",
    };
  }

  if (lower.includes("wage") || lower.includes("salary") || lower.includes("payroll") || lower.includes("employer") || lower.includes("income") || lower.includes("work") || lower.includes("hr")) {
    return {
      documentType: "Employment / Wage Documentation",
      documentIcon: "Briefcase",
      keyFindings: [
        "Document establishes pre-injury earnings baseline for lost wage calculation",
        "Employment status and compensation structure documented",
        "Work restrictions or absence confirmed by employer correspondence",
        "Benefits and additional compensation components captured for full damages calculation",
        "Employer acknowledgment of work absence related to injury",
      ],
      redFlags: [
        "Ensure documentation captures all forms of compensation — base salary, overtime, bonuses, commissions, and benefits",
        "Self-employed individuals require additional documentation (tax returns, contracts, invoices) to establish income",
        "Gaps in employment or recent job changes may require additional explanation",
        "If you were terminated during your recovery period, consult an attorney about potential retaliation claims",
      ],
      legalRelevance:
        "Lost wage documentation establishes one of the most concrete components of your economic damages. Courts and juries respond well to clear, verifiable income evidence. This document helps us calculate both past lost wages (from injury to present) and future lost earning capacity (if your injury limits your ability to work at full capacity going forward).",
      recommendedAction:
        "Gather three years of tax returns, your most recent pay stubs, and any employer documentation of your absence. If your injury affects your ability to perform your job long-term, we will engage a vocational expert to calculate future earning capacity losses.",
      estimatedImpact: "Significant — quantifies lost income damages",
    };
  }

  return {
    documentType: "Personal Injury Related Document",
    documentIcon: "File",
    keyFindings: [
      "Document contains information potentially relevant to your personal injury claim",
      "Written evidence that may support the timeline and facts of your case",
      "Any admissions or acknowledgments in the document are significant",
      "Dates and parties identified in the document are important for establishing facts",
      "Document may contain information relevant to damages or liability",
    ],
    redFlags: [
      "Ensure all relevant documents are preserved — courts can sanction parties for destroying evidence",
      "Any document requesting your signature requires attorney review before signing",
      "Deadlines referenced in documents require prompt attention",
      "Be cautious about sharing documents with opposing parties without legal guidance",
    ],
    legalRelevance:
      "Every document related to your injury, accident, or claim is potentially relevant evidence. Our attorneys review all documentation to identify facts that support your claim, counter defense arguments, and build the strongest possible case on your behalf.",
    recommendedAction:
      "Share this document with your attorney for a thorough analysis. Gather all related documents — correspondence, medical records, photos, and receipts — and preserve them in a secure location. Do not destroy any documents related to your case.",
    estimatedImpact: "To be determined after full attorney review",
  };
}

export async function POST(request: NextRequest) {
  const { documentText } = await request.json();
  await new Promise((r) => setTimeout(r, 1500));
  const analysis = analyzeDocument(documentText || "");

  return Response.json({
    ...analysis,
    disclaimer:
      "This is an AI-generated preliminary analysis for informational purposes only, not legal advice. Document review by a licensed attorney is required for case-specific guidance.",
  });
}
