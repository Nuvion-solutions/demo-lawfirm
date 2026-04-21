import { NextRequest } from "next/server";

interface IntakeAnswers {
  incidentType: string;
  timeframe: string;
  injurySeverity: string;
  medicalTreatment: string;
  liability: string;
  policeReport: string;
}

function scoreCase(answers: IntakeAnswers): { score: number; tier: "strong" | "moderate" | "weak" } {
  let score = 0;

  // Incident type weight
  const incidentWeights: Record<string, number> = {
    "wrongful-death": 25,
    "medical-malpractice": 22,
    "car-accident": 18,
    "workplace-injury": 16,
    "slip-and-fall": 13,
    other: 8,
  };
  score += incidentWeights[answers.incidentType] ?? 8;

  // Timeframe — recent = better (evidence, limitations)
  const timeframeWeights: Record<string, number> = {
    "30-days": 20,
    "1-6-months": 16,
    "6-12-months": 10,
    "over-1-year": 4,
  };
  score += timeframeWeights[answers.timeframe] ?? 4;

  // Injury severity
  const injuryWeights: Record<string, number> = {
    "serious-injury": 22,
    "minor-injury": 10,
    "not-sure": 6,
  };
  score += injuryWeights[answers.injurySeverity] ?? 6;

  // Medical treatment
  const treatmentWeights: Record<string, number> = {
    hospital: 20,
    "urgent-care": 14,
    doctor: 10,
    "not-yet": 2,
  };
  score += treatmentWeights[answers.medicalTreatment] ?? 2;

  // Liability clarity
  const liabilityWeights: Record<string, number> = {
    "clearly-at-fault": 10,
    possibly: 5,
    "not-sure": 2,
  };
  score += liabilityWeights[answers.liability] ?? 2;

  // Police report
  const policeWeights: Record<string, number> = {
    yes: 5,
    no: 0,
    "not-applicable": 3,
  };
  score += policeWeights[answers.policeReport] ?? 0;

  const tier = score >= 70 ? "strong" : score >= 40 ? "moderate" : "weak";
  return { score, tier };
}

const strongResponses: Record<string, object> = {
  "car-accident": {
    caseStrength: "STRONG",
    assessment:
      "Based on your answers, you appear to have a strong personal injury claim. Serious injuries with clear liability, documented medical treatment, and a recent incident are the hallmarks of a high-value case. Illinois law allows you to recover medical expenses, lost wages, and substantial pain and suffering damages — and with the facts you've described, we believe your claim warrants aggressive pursuit.",
    estimatedRange: "$75,000 – $400,000+",
    keyFactors: [
      "Serious injury requiring immediate medical attention — strong injury documentation",
      "Clear third-party liability significantly strengthens your position",
      "Hospitalization or urgent care creates a medical paper trail insurers cannot ignore",
      "Recent incident means critical evidence is still available for preservation",
      "Police or incident report corroborates your account of the accident",
    ],
    urgency:
      "Insurance adjusters for the at-fault party are already building their defense. Every day without an attorney puts you at a disadvantage. We recommend contacting us today to secure and preserve all available evidence.",
    nextStep:
      "An attorney will call you within 15 minutes during business hours to discuss your case in detail.",
    assignedAttorney:
      "James Hargrove or Sarah Chen will personally review your case. Both specialize in high-value car accident litigation.",
    immediateActions: [
      "Do NOT give a recorded statement to any insurance company",
      "Photograph all injuries and vehicle damage if you haven't already",
      "Save all medical bills, records, and correspondence",
      "Write down everything you remember about the accident while it's fresh",
    ],
  },
  "workplace-injury": {
    caseStrength: "STRONG",
    assessment:
      "Your workplace injury case shows strong potential for significant recovery. Serious workplace injuries with clear employer or third-party liability can result in both workers' compensation benefits AND a separate personal injury lawsuit — which can dramatically increase your total recovery, particularly for pain and suffering damages that workers' comp alone does not cover.",
    estimatedRange: "$80,000 – $500,000+",
    keyFactors: [
      "Serious workplace injury with documented medical treatment",
      "Potential for combined workers' comp and third-party personal injury claim",
      "Recent incident allows for preservation of critical workplace evidence",
      "Third-party liability could unlock full pain and suffering damages",
      "OSHA violation potential further strengthens employer negligence claim",
    ],
    urgency:
      "Workplace injury cases require immediate action — evidence like surveillance footage, equipment maintenance records, and eyewitness accounts disappear quickly. Don't let your employer or their insurer control the narrative before you have legal representation.",
    nextStep:
      "An attorney will call you within 15 minutes during business hours to analyze your workers' comp rights AND evaluate all potential third-party claims.",
    assignedAttorney:
      "Marcus Webb and Priya Sharma specialize in workplace injury and will evaluate every avenue of recovery in your case.",
    immediateActions: [
      "Report the injury to your employer in writing immediately if you haven't",
      "Photograph the accident scene, equipment, and any safety hazard",
      "Get witness names and contact information",
      "Seek medical attention and document everything as work-related",
    ],
  },
  default: {
    caseStrength: "STRONG",
    assessment:
      "Based on your answers, you have the core elements of a strong personal injury claim: serious injuries, clear liability, and documented medical treatment. These are the factors that drive significant settlements and verdicts. We recommend speaking with an attorney immediately to protect your rights and begin preserving evidence.",
    estimatedRange: "$50,000 – $350,000+",
    keyFactors: [
      "Serious injury with immediate medical treatment — strong foundation for damages",
      "Clear liability significantly increases negotiating leverage",
      "Documented incident and medical records form the backbone of a winning claim",
      "Recent incident preserves your ability to gather critical evidence",
    ],
    urgency:
      "The at-fault party's insurance company is already working against your interests. Every hour without legal representation is an hour spent without someone protecting your rights.",
    nextStep:
      "An attorney will call you within 15 minutes during business hours.",
    assignedAttorney: "James Hargrove will personally review your case and assign the attorney best suited to your specific situation.",
    immediateActions: [
      "Do NOT accept any settlement offers without speaking with an attorney",
      "Preserve all evidence — photos, documents, witness information",
      "Continue all prescribed medical treatment and follow doctor's orders",
      "Document how your injury is affecting your daily life and ability to work",
    ],
  },
};

const moderateResponses: Record<string, object> = {
  "car-accident": {
    caseStrength: "POSSIBLE",
    caseStrengthScore: 58,
    assessment:
      "Your case has real potential, and we'd like to evaluate it more thoroughly. Cases with some liability questions or where injuries developed gradually can still result in meaningful compensation — often more than injured victims expect. The insurance company will try to use any ambiguity to minimize your claim; an experienced attorney knows how to counter each of their arguments.",
    estimatedRange: "$15,000 – $100,000",
    keyFactors: [
      "Documented injury — even minor injuries have compensable value",
      "Medical treatment received — creates a record linking your injury to the accident",
      "Some liability questions present — these can often be resolved through investigation",
      "Evidence may still be available if you act quickly",
    ],
    urgency:
      "Don't assume your case isn't worth pursuing just because liability isn't crystal clear. Our investigation often uncovers evidence — surveillance footage, witness statements, prior incident reports — that changes the picture entirely.",
    nextStep:
      "A case coordinator will call you within 2 hours to gather additional information and connect you with the right attorney.",
    immediateActions: [
      "Gather any photos, receipts, or records from the incident",
      "Write down the details of what happened while they're still fresh",
      "Get the contact information of anyone who witnessed the incident",
      "Continue medical treatment — gaps in treatment hurt your claim",
    ],
  },
  default: {
    caseStrength: "POSSIBLE",
    assessment:
      "Your case has potential that warrants a full attorney evaluation. Several factors are in your favor, and some additional information could significantly strengthen your position. Minor injuries, unclear liability, or delayed medical treatment don't automatically disqualify a case — experienced attorneys know how to work with the facts available.",
    estimatedRange: "$10,000 – $75,000",
    keyFactors: [
      "Injury documented — provides a basis for compensation",
      "Some liability factors present — investigation may clarify the picture",
      "Medical treatment received — creates a foundation for a damages claim",
      "Time-sensitive — gathering additional evidence now could strengthen your case",
    ],
    urgency:
      "Gather any documentation you have — photos, medical bills, witness contacts, police reports — and share them with us. A free attorney consultation will give you a clear picture of your options with no commitment required.",
    nextStep: "A case coordinator will call you within 2 hours to gather more details.",
    immediateActions: [
      "Collect all documentation related to the incident",
      "Seek medical evaluation if you haven't — even minor injuries should be documented",
      "Identify and preserve any available photos or surveillance footage",
      "Note all expenses incurred as a result of the incident",
    ],
  },
};

const weakResponse = {
  caseStrength: "UNCLEAR",
  assessment:
    "Based on your initial answers, we have some concerns about the viability of a claim — but this assessment is based on limited information. Cases that initially appear weak sometimes have strong merits that only come to light after a full investigation. We encourage you to speak with one of our attorneys before concluding that you have no claim. An initial consultation is always free.",
  estimatedRange: "To Be Determined",
  keyFactors: [
    "Delayed medical treatment may complicate proving injury causation",
    "Liability questions require additional investigation to assess",
    "The passage of time may affect available evidence — but statutes of limitations may still allow you to file",
    "Even cases with initial challenges can have value with the right approach",
  ],
  urgency:
    "Don't assume you have no case without speaking to an attorney. We've recovered significant compensation in cases that initially appeared weak. A free consultation costs you nothing.",
  nextStep:
    "A case coordinator will reach out within 4 business hours to schedule a free consultation at a time that's convenient for you.",
  immediateActions: [
    "Seek medical attention immediately if you haven't — it's both important for your health and your claim",
    "Document everything you remember about the incident",
    "Do not discuss the incident with any insurance company before speaking with us",
  ],
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const answers: IntakeAnswers = body;
  const { score, tier } = scoreCase(answers);

  await new Promise((r) => setTimeout(r, 1200));

  if (tier === "strong") {
    const specific = strongResponses[answers.incidentType] ?? strongResponses.default;
    return Response.json({ ...specific, caseStrengthScore: Math.min(score, 95) });
  }

  if (tier === "moderate") {
    const specific = moderateResponses[answers.incidentType] ?? moderateResponses.default;
    return Response.json({ ...specific, caseStrengthScore: Math.min(score, 65) });
  }

  return Response.json({ ...weakResponse, caseStrengthScore: Math.max(score, 18) });
}
