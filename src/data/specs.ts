export interface Spec {
  category: string;
  component: string;
  specs: string;
  compliance: string;
}

export const specs: Spec[] = [
  {
    category: "Biometrics",
    component: "ABC eGates / Kiosks",
    specs: "<2s response time; Face/Iris/Fingerprint",
    compliance: "ICAO, GDPR, EU-EES",
  },
  {
    category: "Identity",
    component: "Cogent Multi-Biometric",
    specs: "Real-time matching; NIST-rated algorithms",
    compliance: "Zero-Trust Architecture",
  },
  {
    category: "Surveillance",
    component: "HORUS X",
    specs: "Distributed C3; Maritime & Drone Detection",
    compliance: "National Command Standards",
  },
  {
    category: "Optronics",
    component: "Gecko / SOPHIE",
    specs: "Thermal channel AI; Laser range finder",
    compliance: "24/7 All-weather ops",
  },
  {
    category: "Infrastructure",
    component: "Building B1",
    specs: "Data Center; 4.5m height for cooling/cabling",
    compliance: "Cyber-resilient Design",
  },
  {
    category: "Identity",
    component: "Document Reader",
    specs: "Polycarbonate & Laser-engraved ghost images",
    compliance: "ICAO Document 9303",
  },
];
