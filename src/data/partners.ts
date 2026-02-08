export interface Partner {
  name: string;
  logo: string;
  description: string;
  role: string;
}

export const partners: Partner[] = [
  {
    name: "Thales",
    logo: "/tct/logos/thales.svg",
    description:
      "Global aerospace and defense leader providing advanced sensors, surveillance, biometrics, and security systems across 68 countries.",
    role: "Primary Security Technology & Systems Integration",
  },
  {
    name: "Equinix",
    logo: "/tct/logos/equinix.svg",
    description:
      "World's largest digital infrastructure and data center company, operating 270+ interconnected data centers globally.",
    role: "Digital Infrastructure & Data Center Backbone",
  },
  {
    name: "Salesforce",
    logo: "/tct/logos/salesforce.svg",
    description:
      "World's #1 AI-powered CRM platform enabling enterprise operations, workflow automation, and cross-agency data coordination.",
    role: "Operations & Coordination Platform",
  },
  {
    name: "Zenlayer",
    logo: "/tct/logos/zenlayer.svg",
    description:
      "Global edge cloud platform with 250+ Points of Presence worldwide, delivering ultra-low latency computing at the network edge.",
    role: "Edge Computing & Hyperconnectivity",
  },
  {
    name: "Nadel",
    logo: "/tct/logos/nadel.svg",
    description:
      "Top-ranked US architecture and engineering firm specializing in master planning, infrastructure design, and complex facility development since 1973.",
    role: "Physical Infrastructure Design & Master Planning",
  },
];
