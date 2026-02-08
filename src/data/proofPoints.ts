export interface ProofPoint {
  country: string;
  flag: string;
  project: string;
  client: string;
  description: string;
}

export const proofPoints: ProofPoint[] = [
  {
    country: "United States",
    flag: "🇺🇸",
    project: "IDENT US",
    client: "Department of Homeland Security",
    description:
      "Implementation of the world's largest Automated Biometric Identification System (ABIS), proving the ability to manage biometric data at massive scale.",
  },
  {
    country: "Tajikistan",
    flag: "🇹🇯",
    project: "IBVMS",
    client: "Government of Tajikistan",
    description:
      "Delivery of the Integrated Border and Visa Management System, providing a total solution from visa issuance to physical eGates.",
  },
  {
    country: "Spain",
    flag: "🇪🇸",
    project: "EU-EES Compliance",
    client: "AENA (Airport Authority)",
    description:
      "Implementation of EU Entry/Exit System regulations across major airports, proving complex biometric mandates can be met without disrupting traveler flow.",
  },
  {
    country: "France",
    flag: "🇫🇷",
    project: "PARAFE eGates",
    client: "Aéroports de Paris (ADP)",
    description:
      "Eight years of unmatched eGate performance, handling millions of travelers with zero downtime across Paris airports.",
  },
];
