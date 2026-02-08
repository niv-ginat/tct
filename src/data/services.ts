export interface ServiceSegment {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  icon: string;
  items: string[];
  color: string;
}

export const services: ServiceSegment[] = [
  {
    id: "identity",
    label: "Identity Management & Biometrics",
    shortLabel: "Identity",
    description:
      "Multi-modal biometric framework integrating face, fingerprint, and iris recognition with automated document verification for uncompromising border defense.",
    icon: "fingerprint",
    items: [
      "Cogent Multi-Biometric System",
      "Gemalto Document Verification",
      "ABC eGates & Kiosks (<2s response)",
    ],
    color: "#2dd4bf",
  },
  {
    id: "surveillance",
    label: "Surveillance & Domain Awareness",
    shortLabel: "Surveillance",
    description:
      "Total situational awareness across regulated checkpoints and non-regulated border stretches using distributed C3 architecture.",
    icon: "eye",
    items: [
      "HORUS X Smart Surveillance",
      "Gecko & SOPHIE Optronics",
      "Vortex Air IMSI Detection",
      "AI Video Analytics",
    ],
    color: "#22d3ee",
  },
  {
    id: "infrastructure",
    label: "Smart Infrastructure — The Plex",
    shortLabel: "Infrastructure",
    description:
      "40,000 sqm greenfield development optimizing the relationship between security operations and commercial viability.",
    icon: "building",
    items: [
      "Corporate & Administrative Zone (10,000 sqm)",
      "Technology & Mixed-Use Campus (30,000 sqm)",
      "High-Tech Data Center (4.5m floor height)",
    ],
    color: "#009B3A",
  },
  {
    id: "security",
    label: "National Security",
    shortLabel: "Security",
    description:
      "Zero-Trust biometric core preventing identity fraud, human trafficking, and cyberattacks while ensuring sovereign border integrity.",
    icon: "shield",
    items: [
      "Zero-Trust Architecture",
      "Anti-Spoofing & Fraud Prevention",
      "Cyber-Resilient Design",
    ],
    color: "#E41E20",
  },
  {
    id: "passenger",
    label: "Passenger Experience & Throughput",
    shortLabel: "Experience",
    description:
      "Targeting 95% of passengers cleared in under 5 minutes, preventing national economic bottlenecks as carrier capacity grows.",
    icon: "users",
    items: [
      "95% Clearance in <5 Minutes",
      "Automated Low-Risk Processing",
      "Premium Traveler Amenities",
    ],
    color: "#FCDD09",
  },
  {
    id: "revenue",
    label: "Ancillary Revenue Generation",
    shortLabel: "Revenue",
    description:
      "Transforming the terminal into a profit center using hyper-personalization and data analytics for 10M+ annual transit passengers.",
    icon: "chart",
    items: [
      "Hyper-Personalized Retail",
      "Duty-Free & F&B Concessions",
      "70% Non-Aeronautical Revenue Target",
    ],
    color: "#a78bfa",
  },
  {
    id: "tourism",
    label: "Tourism & Regional Integration",
    shortLabel: "Tourism",
    description:
      "Converting transit traffic into active visitors and establishing a Pan-African center of excellence for technological innovation.",
    icon: "globe",
    items: [
      "AI-Powered Tourism Conversion",
      "AI Academy & Training Center",
      "Pan-African Tech Hub",
    ],
    color: "#f97316",
  },
];
