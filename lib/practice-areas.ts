export interface PracticeArea {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  avgSettlement: string;
  commonCauses: string[];
  whatWeProve: string[];
  statute: string;
  image: string;
  heroImage: string;
  icon: string;
  results: { amount: string; description: string; county: string; year: string }[];
  faq: { question: string; answer: string }[];
  attorneys: string[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "car-accidents",
    name: "Car Accident Attorneys",
    shortName: "Car Accidents",
    description:
      "From rear-end collisions to catastrophic multi-vehicle crashes, we've recovered hundreds of millions for Illinois accident victims.",
    longDescription:
      "A car accident can shatter your life in seconds — leaving you with mounting medical bills, lost income, and pain that may last years. Illinois roads claim thousands of injured victims annually, and insurance companies are ready with a team of adjusters and lawyers working to minimize your payout. We level that playing field. Our car accident attorneys have handled thousands of cases and understand every tactic insurers use. We investigate the scene, preserve evidence, work with accident reconstructionists, and fight — in court if necessary — to get you the full compensation you deserve.",
    avgSettlement: "$52,000",
    commonCauses: [
      "Rear-end collisions at intersections",
      "Distracted driving (texting, phone use)",
      "Drunk or impaired driving",
      "Running red lights and stop signs",
      "Highway and expressway accidents (I-90, I-94)",
      "Wrong-way driving",
      "Unsafe lane changes",
      "Failure to yield",
    ],
    whatWeProve: [
      "The other driver owed you a duty of care",
      "They breached that duty through negligent or reckless driving",
      "Their breach directly caused your injuries",
      "You suffered real, quantifiable damages as a result",
    ],
    statute: "Illinois: 2 years from date of accident (735 ILCS 5/13-202)",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    icon: "Car",
    results: [
      { amount: "$2,400,000", description: "Multi-vehicle highway collision, traumatic brain injury", county: "Cook County", year: "2024" },
      { amount: "$875,000", description: "Drunk driver T-bone, spinal fractures", county: "DuPage County", year: "2023" },
      { amount: "$340,000", description: "Rear-end collision, herniated discs, surgery required", county: "Lake County", year: "2024" },
    ],
    faq: [
      {
        question: "What should I do immediately after a car accident?",
        answer: "Call 911, get medical attention even if you feel fine, photograph the scene and damage, get the other driver's information and witness contacts, and do not admit fault or give a recorded statement to any insurance company before speaking with an attorney.",
      },
      {
        question: "The other driver's insurance offered me a settlement — should I accept?",
        answer: "Almost certainly not — at least not before speaking with us. Initial offers from insurance companies are almost always far below the actual value of your claim. Once you sign a release, you permanently forfeit the right to seek additional compensation, even if your injuries worsen.",
      },
      {
        question: "What if I was partially at fault for the accident?",
        answer: "Illinois follows modified comparative negligence. If you were less than 51% at fault, you can still recover damages — reduced proportionally to your share of fault. If you were 51% or more at fault, you cannot recover. We work to establish the facts and minimize any attributed fault.",
      },
      {
        question: "How long does a car accident case take?",
        answer: "Simple cases with clear liability can settle in 3–6 months. More complex cases — severe injuries, disputed liability, insurance coverage disputes — typically take 12–24 months. We keep you informed at every stage and never settle without your approval.",
      },
      {
        question: "What damages can I recover?",
        answer: "Medical expenses (past and future), lost wages and reduced earning capacity, pain and suffering, emotional distress, property damage, and in cases of extreme negligence, punitive damages. We calculate every category carefully to maximize your recovery.",
      },
      {
        question: "Can I afford an attorney?",
        answer: "Yes. We work on a contingency fee — we receive no payment unless we win your case. There are no upfront costs, no hourly fees, and no risk to you.",
      },
    ],
    attorneys: ["James Hargrove", "Sarah Chen"],
  },
  {
    slug: "workplace-injuries",
    name: "Workplace Injury Attorneys",
    shortName: "Workplace Injuries",
    description:
      "Workers' comp doesn't cover everything. We pursue every avenue of recovery — including third-party claims that can dramatically increase your settlement.",
    longDescription:
      "A workplace injury changes everything — your ability to work, support your family, and live without pain. Illinois workers' compensation covers your medical bills and a portion of your lost wages, but it often dramatically undervalues your total losses. And workers' comp is not your only option. If a third party — a contractor, equipment manufacturer, or property owner — contributed to your injury, you may have a separate personal injury claim worth far more than your workers' comp benefits alone. Our attorneys know both systems and pursue every avenue of compensation you're entitled to.",
    avgSettlement: "$41,000",
    commonCauses: [
      "Construction site falls (scaffolding, ladders, roofs)",
      "Forklift and machinery accidents",
      "Defective equipment and tool failures",
      "Warehouse loading dock injuries",
      "Chemical and toxic substance exposure",
      "Electrical accidents",
      "Overexertion and repetitive stress injuries",
      "Delivery and transportation accidents",
    ],
    whatWeProve: [
      "The injury occurred in the course and scope of employment",
      "A third party's negligence contributed to the injury (for personal injury claims)",
      "The equipment or product was defective (for product liability claims)",
      "Your employer failed to maintain a safe working environment",
    ],
    statute: "Workers' comp: 3 years from injury; third-party claims: 2 years (735 ILCS 5/13-202)",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=500&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop",
    icon: "HardHat",
    results: [
      { amount: "$890,000", description: "Scaffolding collapse, multiple fractures, third-party general contractor claim", county: "Cook County", year: "2023" },
      { amount: "$540,000", description: "Forklift accident, crush injury, defective equipment product liability", county: "Will County", year: "2024" },
      { amount: "$275,000", description: "Chemical exposure, respiratory damage, OSHA violation", county: "Lake County", year: "2023" },
    ],
    faq: [
      {
        question: "Can I sue my employer for a workplace injury?",
        answer: "Generally no — Illinois workers' compensation is your exclusive remedy against your employer. However, you can sue third parties whose negligence contributed to your injury, and you can file a personal injury lawsuit if your employer intentionally caused your injury or if they don't carry required workers' comp insurance.",
      },
      {
        question: "What is a third-party claim and why does it matter?",
        answer: "A third-party claim is a personal injury lawsuit against someone other than your employer — a contractor, equipment manufacturer, building owner, or other party whose negligence contributed to your injury. Unlike workers' comp, a third-party claim allows you to recover full pain and suffering damages, which can significantly increase your total recovery.",
      },
      {
        question: "My employer says the accident was my fault — what now?",
        answer: "Workers' comp benefits in Illinois are generally available regardless of who was at fault. Even if you contributed to your own injury, you're still entitled to benefits in most cases. We investigate the circumstances and protect your rights against attempts to deny your claim.",
      },
      {
        question: "What if I'm undocumented?",
        answer: "Illinois workers' compensation law protects all workers regardless of immigration status. Your employer is required to provide benefits, and we will fight to ensure you receive them.",
      },
      {
        question: "The insurance company says my injury isn't work-related — can they do that?",
        answer: "Insurance companies dispute claims regularly, but they don't have the final say. We can challenge denials through the Illinois Workers' Compensation Commission and, if necessary, pursue additional legal remedies.",
      },
    ],
    attorneys: ["Marcus Webb", "Priya Sharma"],
  },
  {
    slug: "medical-malpractice",
    name: "Medical Malpractice Attorneys",
    shortName: "Medical Malpractice",
    description:
      "When doctors, hospitals, or healthcare providers fail to meet the standard of care, the results can be devastating. We hold them accountable.",
    longDescription:
      "Medical malpractice cases are among the most complex in personal injury law — requiring deep medical knowledge, expert witnesses, and the resources to go up against hospital systems and their insurers. Partner Marcus Webb — a former ER physician turned attorney — leads our medical malpractice practice with an insider's understanding of clinical standards and where they're breached. We work with leading medical experts nationwide and have the resources to take these cases to verdict when insurers refuse to offer fair compensation.",
    avgSettlement: "$250,000+",
    commonCauses: [
      "Surgical errors and wrong-site surgery",
      "Misdiagnosis and delayed diagnosis of cancer, stroke, or heart attack",
      "Medication errors and dangerous drug interactions",
      "Birth injuries (cerebral palsy, Erb's palsy, hypoxic brain damage)",
      "Anesthesia errors",
      "Hospital-acquired infections from failure to follow protocol",
      "Failure to obtain informed consent",
      "Emergency room negligence",
    ],
    whatWeProve: [
      "A doctor-patient relationship existed, establishing a duty of care",
      "The healthcare provider deviated from the accepted medical standard of care",
      "That deviation directly caused your injury or worsened your condition",
      "You suffered damages as a direct result",
    ],
    statute: "Illinois: 2 years from discovery, max 4 years from occurrence (735 ILCS 5/13-212)",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=500&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1200&h=600&fit=crop",
    icon: "Stethoscope",
    results: [
      { amount: "$1,200,000", description: "Surgical error during spinal procedure, permanent nerve damage", county: "Cook County", year: "2024" },
      { amount: "$850,000", description: "Delayed cancer diagnosis, stage progression and additional treatment", county: "DuPage County", year: "2023" },
      { amount: "$2,100,000", description: "Birth injury, hypoxic brain damage during labor", county: "Cook County", year: "2022" },
    ],
    faq: [
      {
        question: "How do I know if I have a medical malpractice case?",
        answer: "Medical malpractice requires more than a bad outcome — it requires that a healthcare provider deviated from the accepted standard of care and that deviation caused harm. We offer free consultations and work with medical experts to evaluate your case at no charge.",
      },
      {
        question: "Why are medical malpractice cases so expensive to pursue?",
        answer: "These cases require expert witnesses — often multiple specialists — who charge substantial fees. They require extensive medical record review, depositions, and often trial preparation. We advance all of these costs, taking on the financial risk ourselves. You pay nothing unless we win.",
      },
      {
        question: "What is the statute of limitations for medical malpractice in Illinois?",
        answer: "Generally 2 years from when you knew or should have known about the malpractice, but no more than 4 years from the actual act of negligence. There are exceptions for minors and fraudulent concealment. Contact us immediately — these deadlines are strictly enforced.",
      },
      {
        question: "Can I sue a hospital, not just the doctor?",
        answer: "Yes. Hospitals can be liable for employing negligent staff, failing to maintain equipment, understaffing, inadequate policies, or the negligence of their employees. Institutional defendants often have significant insurance coverage.",
      },
      {
        question: "What if the doctor said the outcome was just a 'known risk'?",
        answer: "Not every bad outcome is malpractice, but 'known risk' is frequently used as a shield by insurance companies. The question is whether the healthcare provider met the standard of care in their specialty. Our medical experts evaluate exactly that.",
      },
    ],
    attorneys: ["Marcus Webb", "James Hargrove"],
  },
  {
    slug: "slip-and-fall",
    name: "Slip & Fall Attorneys",
    shortName: "Slip & Fall",
    description:
      "Property owners have a legal duty to keep their premises safe. When they fail, we make them answer for it.",
    longDescription:
      "A slip and fall accident can cause serious injuries — broken hips, wrists, and ankles, back and neck injuries, and traumatic head injuries. Illinois premises liability law requires property owners — including businesses, stores, restaurants, landlords, and government entities — to maintain safe conditions and warn of known hazards. When they fail that duty, you have the right to hold them accountable. These cases move quickly — surveillance footage is deleted, conditions are remedied, and witnesses forget. Contact us immediately after a fall so we can preserve the evidence you need.",
    avgSettlement: "$30,000",
    commonCauses: [
      "Wet floors without warning signs",
      "Ice and snow on parking lots and sidewalks",
      "Broken or uneven pavement and flooring",
      "Poor lighting in stairwells and parking garages",
      "Defective stairs, handrails, and escalators",
      "Store merchandise spills left unaddressed",
      "Torn carpet and flooring defects",
      "Inadequate security leading to assault",
    ],
    whatWeProve: [
      "The property owner owed you a duty to maintain safe premises",
      "A dangerous condition existed on the property",
      "The owner knew or should have known about the condition",
      "They failed to fix it or warn you about it",
      "That failure caused your fall and resulting injuries",
    ],
    statute: "Illinois: 2 years from date of fall (735 ILCS 5/13-202); government property: 1 year",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop",
    icon: "AlertTriangle",
    results: [
      { amount: "$425,000", description: "Supermarket wet floor, hip fracture requiring surgery", county: "Cook County", year: "2024" },
      { amount: "$180,000", description: "Icy parking lot, ankle fracture and ligament damage", county: "DuPage County", year: "2023" },
      { amount: "$290,000", description: "Broken staircase railing, traumatic brain injury", county: "Lake County", year: "2024" },
    ],
    faq: [
      {
        question: "The property owner says I wasn't watching where I was going — does that hurt my case?",
        answer: "This is the most common defense, and it rarely succeeds against genuinely hazardous conditions. Illinois's comparative negligence system means even if you were somewhat inattentive, you can still recover if the property owner was more at fault. We build the evidence to show the condition was unreasonably dangerous.",
      },
      {
        question: "I fell at a store — should I fill out their incident report?",
        answer: "Yes, but be careful. Report the fall and note the cause, but don't guess about your injuries and don't minimize them. Don't sign anything else, don't give a recorded statement, and contact an attorney before any follow-up conversations with the store's insurance company.",
      },
      {
        question: "What if I fell on public property like a city sidewalk?",
        answer: "Claims against government entities have much shorter deadlines — often 6 months to 1 year — and special notice requirements. If you were injured on government property, contact us immediately.",
      },
      {
        question: "My fall was 8 months ago — is it too late?",
        answer: "Illinois's statute of limitations is 2 years for most slip and fall cases. However, waiting costs you evidence — surveillance footage is overwritten, witnesses' memories fade, and conditions are repaired. Contact us now.",
      },
      {
        question: "What are my injuries worth?",
        answer: "Slip and fall settlements depend on injury severity, required treatment, age, occupation, and liability strength. Hip fractures in older adults — often requiring surgery and extended rehabilitation — can result in significant settlements. We evaluate every component of your damages.",
      },
    ],
    attorneys: ["Sarah Chen", "Priya Sharma"],
  },
  {
    slug: "wrongful-death",
    name: "Wrongful Death Attorneys",
    shortName: "Wrongful Death",
    description:
      "When negligence takes a life, your family deserves answers, accountability, and full compensation for your devastating loss.",
    longDescription:
      "Losing a family member due to someone else's negligence is an unimaginable tragedy. While no amount of money can restore what's been taken from you, Illinois wrongful death law allows surviving family members to seek compensation for the full economic and emotional impact of your loss. These cases require immediate action — evidence must be preserved, investigations launched, and rights protected before they're compromised. Our wrongful death attorneys handle these cases with the gravity they demand, fighting relentlessly for families while they grieve. We have secured multi-million dollar results for Illinois families across every type of wrongful death case.",
    avgSettlement: "$500,000+",
    commonCauses: [
      "Fatal car and truck accidents",
      "Construction site fatalities",
      "Medical malpractice and hospital negligence",
      "Defective product and product liability deaths",
      "Nursing home neglect and abuse",
      "Workplace accidents",
      "Criminal assault (civil liability separate from criminal case)",
      "Drowning due to inadequate supervision or defective safety equipment",
    ],
    whatWeProve: [
      "Another party's negligence, recklessness, or wrongful act caused the death",
      "Surviving family members are legally entitled to bring the claim",
      "The economic value of what the deceased would have contributed to the family",
      "The family's grief, loss of companionship, and emotional suffering",
    ],
    statute: "Illinois: 2 years from date of death (740 ILCS 180/2)",
    image: "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=800&h=500&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=1200&h=600&fit=crop",
    icon: "Heart",
    results: [
      { amount: "$3,800,000", description: "Wrongful death, fatal truck collision on I-90, survived by spouse and two children", county: "Cook County", year: "2024" },
      { amount: "$1,500,000", description: "Nursing home neglect, fatal fall, failure to monitor high-fall-risk patient", county: "Lake County", year: "2023" },
      { amount: "$2,200,000", description: "Fatal construction accident, scaffolding failure, survived by young family", county: "Will County", year: "2023" },
    ],
    faq: [
      {
        question: "Who can file a wrongful death claim in Illinois?",
        answer: "In Illinois, wrongful death claims are filed by the personal representative of the deceased's estate for the benefit of the surviving spouse, children, and other next-of-kin. The compensation is then distributed to the surviving family members. We guide families through this process, including any probate proceedings.",
      },
      {
        question: "Can we pursue a wrongful death case if there's also a criminal investigation?",
        answer: "Absolutely. Civil and criminal cases are independent proceedings with different standards of proof. You can pursue a wrongful death civil claim regardless of whether criminal charges are filed or whether the responsible party is convicted. We coordinate with prosecutors when appropriate and proceed independently when necessary.",
      },
      {
        question: "What damages can surviving family members recover?",
        answer: "Illinois wrongful death damages include: the deceased's future earnings and financial contributions to the family, loss of services, guidance, and companionship, funeral and burial expenses, medical expenses related to the fatal incident, and grief and emotional distress. We build a comprehensive economic analysis to capture every element of your loss.",
      },
      {
        question: "How long does a wrongful death case take?",
        answer: "These cases are typically among the most complex in personal injury law. Simple cases with clear liability may resolve in 12–18 months. Complex cases — multiple defendants, disputed liability, or large damage claims requiring extensive expert testimony — can take 2–4 years. We work as efficiently as possible while never sacrificing the thoroughness your family deserves.",
      },
      {
        question: "We can't afford to pay attorneys — how does this work?",
        answer: "Like all of our cases, wrongful death is handled on a contingency fee. You pay nothing unless we recover for your family. We advance all costs — investigation, experts, court fees — and recover them only from a successful settlement or verdict.",
      },
    ],
    attorneys: ["James Hargrove", "Sarah Chen"],
  },
];

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((area) => area.slug === slug);
}
