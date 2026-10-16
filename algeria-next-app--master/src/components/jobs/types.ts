import { ALGERIA_WILAYAS } from "@/lib/searchUtils";

export interface Job {
  id: string;
  title: string;
  description: string;
  companyId: string;
  location: string;
  contractType: string;
  createdAt: number;
  companyName?: string;
  logoUrl?: string;
  companyLogo?: string;
  salary?: string;
  sector?: string;
  logoBg?: string;
  skills?: string[];
}

export const ALL_WILAYAS = [
  "Toutes les wilayas",
  ...ALGERIA_WILAYAS.map((w) => `${w.code} - ${w.name}`),
  "Remote",
];

export const ALL_CONTRACTS = ["Tous les contrats", "CDI", "CDD", "Freelance", "Stage"];
