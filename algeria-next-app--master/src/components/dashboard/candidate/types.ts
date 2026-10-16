export interface CandidateProfile {
  firstName: string;
  lastName: string;
  title?: string;
  phone: string;
  location: string;
  skills: string[];
  cvUrl: string;
  photoUrl?: string;
  bio?: string;
}

export interface JobOffer {
  id: string;
  companyId?: string;
  companyName?: string;
  recruiterName?: string;
  title: string;
  description: string;
  contractType?: string;
  location?: string;
  sector?: string;
  remote?: boolean;
  salary?: string;
  requiredSkills?: string[];
  skills?: string[];
  logoBg?: string;
  logoUrl?: string;
  createdAt?: number;
}

export interface Application {
  id: string;
  candidateId?: string;
  jobId: string;
  jobTitle?: string;
  companyName?: string;
  appliedAt: number;
  status: string;
}

export type CandidateTab = "offers" | "applications" | "trainings" | "notifications" | "profile";
