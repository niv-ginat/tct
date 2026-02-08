export interface Benefit {
  level: number;
  title: string;
  description: string;
  metric: string;
  icon: string;
}

export const benefits: Benefit[] = [
  {
    level: 1,
    title: "National Security",
    description:
      "Establishes a Zero-Trust biometric core that prevents identity fraud, human trafficking, and cyberattacks while ensuring the integrity of the sovereign border.",
    metric: "Zero-Trust Architecture",
    icon: "shield",
  },
  {
    level: 2,
    title: "Passenger Experience & Throughput",
    description:
      "Provides the necessary throughput to prevent national economic bottlenecks as carrier capacity grows, with premium traveler amenities including purpose-built facilities.",
    metric: "95% cleared in <5 min",
    icon: "clock",
  },
  {
    level: 3,
    title: "Ancillary Revenue",
    description:
      "Transforms the terminal into a profit center using hyper-personalization and data analytics, treating 10M+ annual transit passengers as a captured retail audience.",
    metric: "70% non-aero revenue target",
    icon: "chart",
  },
  {
    level: 4,
    title: "Tourism & Regional Integration",
    description:
      "Acts as a catalyst for tourism using AI tools to convert transit traffic into active visitors, while the AI Academy establishes the nation as a Pan-African center of excellence.",
    metric: "Pan-African AI Academy",
    icon: "globe",
  },
];
