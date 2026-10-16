export interface PendingRecruiter {
  uid: string;
  companyName: string;
  email: string;
  location: string;
  description: string;
  sector?: string;
  status?: "pending" | "approved" | "rejected";
}

export interface AdminJob {
  id: string;
  title?: string;
  companyName?: string;
  location?: string;
  contractType?: string;
  sector?: string;
  skills?: string[];
  createdAt?: number;
  isHighlighted?: boolean;
}

export interface AdminCandidate {
  uid: string;
  firstName?: string;
  lastName?: string;
  title?: string;
  location?: string;
  skills?: string[];
  cvUrl?: string;
}

export interface AdminApplication {
  id: string;
  jobId: string;
  status?: string;
}

export type AdminTab =
  | "approvals"
  | "training_centers"
  | "advertisements"
  | "jobs"
  | "candidates"
  | "analytics";
