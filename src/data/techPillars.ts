export interface TechComponent {
  name: string;
  spec: string;
}

export interface TechPillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  components: TechComponent[];
}

export const techPillars: TechPillar[] = [
  {
    id: "identity",
    title: "Identity Management",
    description:
      "A robust, multi-modal biometric framework that builds resilience against spoofing and ensures inclusive verification across all traveler demographics.",
    icon: "fingerprint",
    components: [
      {
        name: "Cogent Multi-Biometric System",
        spec: "Real-time face, fingerprint & iris matching with NIST-rated algorithms",
      },
      {
        name: "Gemalto Document Verification",
        spec: "Polycarbonate data pages, laser-engraved ghost images, tactile elements",
      },
      {
        name: "ABC eGates & Kiosks",
        spec: "<2s response time | ICAO, GDPR, EU-EES compliant",
      },
      {
        name: "AI Fraud Detection",
        spec: "Algorithmic defenses against AI-driven document forgery",
      },
    ],
  },
  {
    id: "surveillance",
    title: "Surveillance & Awareness",
    description:
      "Total situational awareness extending far beyond the terminal, closing the gaps that trafficking and smuggling rings exploit.",
    icon: "radar",
    components: [
      {
        name: "HORUS X",
        spec: "Distributed C3 architecture | Satellite, drone & ground sensor integration",
      },
      {
        name: "Gecko System",
        spec: "24/7 long-range thermal imaging & HD monitoring",
      },
      {
        name: "SOPHIE Handheld",
        spec: "Thermal detection & laser range-finding for mobile patrols",
      },
      {
        name: "Vortex Air",
        spec: "IMSI catcher for mobile device identification in sensitive areas",
      },
      {
        name: "AI Video Analytics",
        spec: "Thermal channel AI for unattended behavioral identification",
      },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure — The Plex",
    description:
      "A 40,000 sqm greenfield development designed to optimize security operations and maximize revenue-generating activities.",
    icon: "building",
    components: [
      {
        name: "Region 1 — Corporate Zone",
        spec: "10,000 sqm | Buildings A1 & A2 | Command & control center",
      },
      {
        name: "Region 2 — Tech Campus",
        spec: "30,000 sqm | B-Series buildings | Mixed-use technology hub",
      },
      {
        name: "Building B1 — Data Center",
        spec: "4.5m floor-to-floor height | Specialized cooling & cabling",
      },
      {
        name: "Revenue Zones",
        spec: "Expanded retail, duty-free & F&B concessions",
      },
    ],
  },
];
