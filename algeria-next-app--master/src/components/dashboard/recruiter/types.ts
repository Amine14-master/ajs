export interface CompanyProfile {
  companyName: string;
  status: string;
  location: string;
  description: string;
  sector?: string;
  website?: string;
  logoUrl?: string;
  contactName?: string;
  phone?: string;
  skills?: string[];
}

export interface JobPosting {
  id: string;
  title: string;
  location: string;
  contractType: string;
  description?: string;
  skills?: string[];
  createdAt: number;
  applicantCount: number;
}

export interface CandidateInfo {
  uid: string;
  firstName: string;
  lastName: string;
  title?: string;
  location?: string;
  skills?: string[];
  cvUrl?: string;
  photoUrl?: string;
  bio?: string;
}

export interface JobApplicant {
  applicationId: string;
  candidateId: string;
  status: string;
  appliedAt: number;
  candidate: CandidateInfo;
}

export type CompanyApplicant = JobApplicant & { jobTitle?: string; jobId?: string };

export type RecruiterTab =
  | "dashboard"
  | "postings"
  | "candidates"
  | "cvtheque"
  | "profile"
  | "notifications";
