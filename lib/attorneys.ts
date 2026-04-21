export interface Attorney {
  slug: string;
  name: string;
  title: string;
  barNumber: string;
  lawSchool: string;
  yearsExperience: number;
  specialties: string[];
  recovered: string;
  bio: string;
  image: string;
  education: string[];
  admissions: string[];
  awards: string[];
  practiceAreas: string[];
}

export const attorneys: Attorney[] = [
  {
    slug: "james-hargrove",
    name: "James Hargrove",
    title: "Founding Partner",
    barNumber: "IL #6249871",
    lawSchool: "Yale Law School, J.D. 2003",
    yearsExperience: 20,
    specialties: ["Car Accidents", "Wrongful Death", "Catastrophic Injury"],
    recovered: "$300M+",
    bio: "James Hargrove founded the firm in 2004 after leaving a defense-side practice where he spent three years learning exactly how insurance companies minimize claims. That inside knowledge became the foundation of his plaintiff strategy. In two decades of advocacy, James has tried over 80 cases to verdict, achieving results his clients call transformative. He has recovered more than $300 million for Illinois injury victims — including three separate eight-figure verdicts in Cook County. A Yale Law graduate and former federal law clerk, James brings the analytical rigor of a trial lawyer trained at the highest level with the relentless advocacy of a fighter who genuinely believes in his clients' causes. He personally reviews every new case intake and is directly involved in all significant litigation decisions.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop",
    education: ["Yale Law School, J.D. 2003 (Law Review)", "Northwestern University, B.A. 2000, summa cum laude"],
    admissions: ["Illinois State Bar", "U.S. District Court, Northern District of Illinois", "U.S. Court of Appeals, Seventh Circuit"],
    awards: ["Illinois Super Lawyers, 2015–2024", "Best Lawyers in America, Personal Injury Litigation, 2018–2024", "Martindale-Hubbell AV Preeminent Rating"],
    practiceAreas: ["car-accidents", "wrongful-death", "medical-malpractice"],
  },
  {
    slug: "sarah-chen",
    name: "Sarah Chen",
    title: "Senior Partner",
    barNumber: "IL #6278453",
    lawSchool: "Northwestern Pritzker School of Law, J.D. 2008",
    yearsExperience: 15,
    specialties: ["Trial Litigation", "Car Accidents", "Slip & Fall", "Wrongful Death"],
    recovered: "$185M+",
    bio: "Sarah Chen is the firm's most prolific trial lawyer — a distinction she has earned by taking cases to verdict that other attorneys settle. In fifteen years of practice, Sarah has tried 60+ cases to jury verdict, achieving plaintiff verdicts in more than 85% of them. She has a particular gift for connecting with juries: translating complex medical records, accident reconstruction analysis, and liability arguments into narratives that resonate. Sarah handles the firm's most contested cases — those where liability is disputed or where the defense is unwilling to offer fair value without courtroom pressure. Insurance companies that have faced Sarah in Cook, DuPage, and Lake County courts know that settling for a fair number is the better option. A Northwestern law graduate and former assistant public defender, Sarah brings tenacious advocacy and a deep belief in the right of ordinary people to hold powerful institutions accountable.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
    education: ["Northwestern Pritzker School of Law, J.D. 2008 (Order of the Coif)", "University of Chicago, B.A. 2005"],
    admissions: ["Illinois State Bar", "U.S. District Court, Northern District of Illinois"],
    awards: ["Illinois Super Lawyers Rising Star, 2012–2016", "Illinois Super Lawyers, 2017–2024", "Trial Lawyer of the Year, Illinois Trial Lawyers Association, 2022"],
    practiceAreas: ["car-accidents", "slip-and-fall", "wrongful-death"],
  },
  {
    slug: "marcus-webb",
    name: "Marcus Webb",
    title: "Partner",
    barNumber: "IL #6301247",
    lawSchool: "University of Illinois College of Law, J.D. 2014",
    yearsExperience: 10,
    specialties: ["Medical Malpractice", "Catastrophic Injury", "Workplace Injuries"],
    recovered: "$95M+",
    bio: "Marcus Webb's path to law is unique in the legal field. He spent eight years as an emergency room physician at Northwestern Memorial Hospital before attending law school — a background that makes him extraordinarily effective in medical malpractice cases. Where other attorneys rely entirely on paid experts to interpret medical standards, Marcus reads charts, operative reports, and clinical guidelines with the eye of a treating physician. He identifies deviations from the standard of care that non-physician attorneys miss, and he cross-examines defense medical experts with the credibility of a peer. Since joining the firm in 2016, Marcus has built the medical malpractice practice into one of the firm's core strengths, recovering more than $95 million for patients harmed by medical negligence. He also handles complex workplace injury cases, particularly those involving industrial machinery and workplace toxic exposure — areas where his scientific background provides a distinct advantage.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop",
    education: ["University of Illinois College of Law, J.D. 2014", "University of Michigan Medical School, M.D. 2006", "Johns Hopkins University, B.S. Biology 2002"],
    admissions: ["Illinois State Bar", "American Board of Trial Advocates"],
    awards: ["Rising Star — Medical Malpractice, Illinois Super Lawyers, 2018–2022", "Illinois Super Lawyers, 2023–2024", "American Association for Justice, Member"],
    practiceAreas: ["medical-malpractice", "workplace-injuries"],
  },
  {
    slug: "priya-sharma",
    name: "Priya Sharma",
    title: "Associate Attorney",
    barNumber: "IL #6334892",
    lawSchool: "DePaul University College of Law, J.D. 2017",
    yearsExperience: 7,
    specialties: ["Workers' Compensation", "Workplace Injuries", "Slip & Fall"],
    recovered: "$32M+",
    bio: "Priya Sharma joined Hargrove & Associates in 2018 after two years at an insurance defense firm — where, like James Hargrove before her, she learned from the inside how insurers evaluate and fight claims. That experience made her an exceptionally effective plaintiff's advocate. Priya leads the firm's workers' compensation and workplace injury practice, handling the intersection of workers' comp and third-party personal injury claims with a thoroughness that consistently maximizes total recovery for her clients. She is particularly adept at identifying third-party liability claims that workers' comp-only attorneys miss — claims that can add hundreds of thousands of dollars to a client's recovery. Known for her direct communication style and genuine care for her clients, Priya ensures that workers — many of whom are navigating the legal system for the first time and often don't speak English as a first language — fully understand their rights and their options at every stage.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop",
    education: ["DePaul University College of Law, J.D. 2017", "University of Illinois at Chicago, B.A. 2014"],
    admissions: ["Illinois State Bar", "Illinois Workers' Compensation Commission (Arbitrator Panel)"],
    awards: ["Illinois Super Lawyers Rising Star, 2021–2024", "Illinois State Bar Association, Workers' Compensation Section"],
    practiceAreas: ["workplace-injuries", "slip-and-fall"],
  },
];

export function getAttorney(slug: string): Attorney | undefined {
  return attorneys.find((a) => a.slug === slug);
}
