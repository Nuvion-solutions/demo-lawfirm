import { NextRequest } from "next/server";

const responses: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["how long", "file", "statute", "limitations", "deadline", "time limit", "too late"],
    answer:
      "In Illinois, the statute of limitations for most personal injury cases is **2 years from the date of the injury** (735 ILCS 5/13-202). For wrongful death, it's also 2 years from the date of death. Medical malpractice is 2 years from discovery, with a hard cap of 4 years from the act of negligence. Claims against government entities can be as short as **1 year** with special notice requirements. These deadlines are strictly enforced — missing them forfeits your right to compensation permanently. If you're unsure whether your window is still open, speak with an attorney today.",
  },
  {
    keywords: ["how much", "worth", "value", "settlement", "compensation", "money", "damages"],
    answer:
      "The value of a personal injury case depends on several factors our attorneys evaluate carefully:\n\n**Economic damages** (calculable losses):\n- All past and future medical expenses\n- Lost wages during recovery\n- Reduced future earning capacity\n- Out-of-pocket costs related to your injury\n\n**Non-economic damages** (harder to quantify, but very real):\n- Pain and suffering\n- Emotional distress\n- Loss of enjoyment of life\n- Permanent disability or disfigurement\n\nIn cases of gross negligence, Illinois also allows **punitive damages**. Our firm's car accident cases settle on average at $52,000, workplace injuries at $41,000, and medical malpractice cases at $250,000+. But individual cases vary widely — we've settled car accidents for over $2 million. The only way to get an accurate picture is a free case evaluation.",
  },
  {
    keywords: ["need a lawyer", "do i need", "attorney", "represent myself", "without lawyer", "pro se"],
    answer:
      "You are legally permitted to pursue a personal injury claim without an attorney, but the data tells a clear story: **represented claimants receive settlements 3-4 times higher** than unrepresented claimants, even after attorney fees. Here's why:\n\n- Insurance adjusters are trained negotiators who handle hundreds of claims per year. They know exactly how to minimize your payout.\n- They will record your statements and use them against you.\n- They will dispute medical causation, arguing your injuries pre-existed the accident.\n- You may not know the full value of your claim — especially future medical costs and lost earning capacity.\n\nWith our contingency fee structure, you pay nothing unless we win. The question isn't whether you can afford an attorney — it's whether you can afford not to have one.",
  },
  {
    keywords: ["partial fault", "my fault", "comparative", "negligence", "at fault", "percentage"],
    answer:
      "Illinois follows **modified comparative negligence** (735 ILCS 5/2-1116). This means:\n\n- If you were **less than 51% at fault**, you can still recover damages — reduced by your percentage of fault.\n- If you were **51% or more at fault**, you cannot recover.\n\nExample: If your damages are $100,000 and you were found 20% at fault, you'd recover $80,000.\n\nInsurance companies routinely try to assign you as much fault as possible to reduce their payout. Our attorneys investigate thoroughly to establish the true allocation of fault and fight any attempt to unfairly blame you. Don't assume that being partially responsible means you have no case.",
  },
  {
    keywords: ["how long does", "long will", "timeline", "process", "take", "long"],
    answer:
      "Case timelines vary significantly based on complexity and the defendant's cooperation:\n\n**Straightforward cases** (clear liability, modest injuries): 3–6 months to settlement\n\n**Moderate complexity** (disputed liability, significant injuries): 9–18 months\n\n**Complex cases** (catastrophic injuries, multiple defendants, insurance disputes): 18–36 months or more\n\n**Key phases**:\n1. Investigation & evidence gathering (1–3 months)\n2. Medical treatment completion — we don't settle until you've reached maximum medical improvement\n3. Demand letter to insurance company (1–2 months)\n4. Negotiation (1–6 months)\n5. Lawsuit filing if settlement isn't fair (adds 12–24 months)\n6. Trial, if necessary\n\nWe keep you updated throughout and never settle without your explicit approval.",
  },
  {
    keywords: ["contingency", "fee", "no fee", "cost", "pay", "charge", "afford"],
    answer:
      "We work on a **pure contingency fee basis** — here's exactly how it works:\n\n- **You pay nothing upfront.** No retainer, no hourly rate, no case costs.\n- **We advance all case expenses** — filing fees, expert witnesses, medical record retrieval, accident reconstruction.\n- **We only collect if we win** — either through settlement or trial verdict.\n- Our fee is a **percentage of your recovery** (typically 33% pre-lawsuit, 40% if we go to trial — we'll explain this clearly in your representation agreement).\n- Case expenses are reimbursed from the recovery as well.\n\n**Example**: You receive a $300,000 settlement. Attorney fee: $99,000. Case expenses (say $15,000): reimbursed. **You net approximately $186,000 — far more than the $12,000 a typical unrepresented claimant might have accepted.**\n\nThis structure means our interests are perfectly aligned with yours: we only profit when you profit, and we profit more when you profit more.",
  },
  {
    keywords: ["insurance", "adjuster", "recorded statement", "accept", "offer", "sign", "release"],
    answer:
      "**Do not give a recorded statement to any insurance company before speaking with an attorney.** This is one of the most important things to know after an accident.\n\nInsurance adjusters are trained to ask questions that seem innocent but are designed to establish your fault or minimize your injuries. Common tactics:\n- 'How are you feeling?' (Answer: 'Fine' = they claim you weren't seriously hurt)\n- 'What happened?' (Anything you say can be used to establish your comparative fault)\n- Offering a fast settlement while you're still in treatment (before the full extent of your injuries is known)\n\n**Never sign a release without legal review.** A release permanently ends your right to seek additional compensation — even if your condition worsens.\n\nCall us before you call them back. This is what we're here for.",
  },
  {
    keywords: ["medical record", "doctor", "treatment", "care", "hospital", "surgery", "bill"],
    answer:
      "Medical documentation is the foundation of a personal injury claim. Here's what matters most:\n\n**Seek treatment immediately** — gaps between your injury and first medical visit give insurance companies ammunition to argue you weren't really hurt, or that something else caused your condition.\n\n**Tell every provider** that your injuries are related to the accident — this gets documented in your medical records.\n\n**Follow your doctor's orders** completely — failing to follow prescribed treatment ('failure to mitigate damages') can reduce your recovery.\n\n**Save everything**: ER records, specialist notes, prescriptions, physical therapy records, medical bills, and correspondence from insurance about your medical coverage.\n\nOur firm works with your medical providers, requests all records, and works with expert medical witnesses to establish the full cost of your past and future treatment.",
  },
  {
    keywords: ["police report", "accident report", "filed", "report"],
    answer:
      "A police or incident report is valuable evidence — but its absence doesn't kill your case.\n\n**If a report was filed**: Request a copy from the relevant law enforcement agency. In Chicago, that's the Chicago Police Department. The report documents the officer's observations, who received a citation, witness information, and the initial account of the accident.\n\n**If no report was filed**: We can still build a strong case using other evidence — photos, medical records, surveillance footage, witness statements, and expert analysis. Many significant settlements have been reached in cases without police reports.\n\n**If you're unsure whether a report was filed**: We can help locate any report associated with your incident.",
  },
  {
    keywords: ["work", "job", "employer", "workers comp", "worker", "employee", "osha"],
    answer:
      "Workplace injuries involve two separate legal systems, and understanding both is critical to maximizing your recovery:\n\n**Workers' Compensation** (Illinois Workers' Compensation Act):\n- Covers medical expenses and a portion of lost wages regardless of fault\n- Does NOT cover pain and suffering\n- Filing is your right — your employer cannot retaliate against you for filing\n- Must report within 45 days; file claim within 3 years\n\n**Third-Party Personal Injury Claim** (if applicable):\n- If anyone other than your employer contributed to your injury (contractor, equipment manufacturer, property owner), you may have a separate personal injury lawsuit\n- This claim CAN recover pain and suffering damages — often dramatically increasing total recovery\n- These two claims run simultaneously\n\nOur firm analyzes every workplace injury for third-party liability. Many clients receive far more than workers' comp alone would provide.",
  },
  {
    keywords: ["chicago", "illinois", "cook county", "dupage", "lake county", "will county"],
    answer:
      "Hargrove & Associates is based in Chicago and serves personal injury clients throughout **all of Illinois**, with particular depth in:\n\n- **Cook County** — Chicago and all suburbs\n- **DuPage County** — Naperville, Wheaton, Downers Grove\n- **Lake County** — Waukegan, Lake Forest, Gurnee\n- **Will County** — Joliet, Bolingbrook, Plainfield\n\nWe appear regularly in all Cook County circuit courts as well as federal courts in the Northern District of Illinois. For cases outside the Chicago metro area, we have relationships with attorneys across the state and refer appropriately when we're not the best fit.",
  },
];

const fallback =
  "That's a great question, and every situation is different. The answer depends on the specific facts of your case — which is why I'd strongly recommend speaking directly with one of our attorneys. A free consultation gives you personalized analysis with no obligation and no cost. Would you like to schedule one, or is there anything else I can help you with?";

function findResponse(message: string): string {
  const lower = message.toLowerCase();
  for (const entry of responses) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.answer;
    }
  }
  return fallback;
}

export async function POST(request: NextRequest) {
  const { message } = await request.json();
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
  return Response.json({ answer: findResponse(message) });
}
