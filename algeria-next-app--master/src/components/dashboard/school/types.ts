export type SchoolTab = "overview" | "requests" | "courses" | "advertising" | "profile";

export interface SchoolStats {
  totalCourses: number;
  totalRequests: number;
  pendingRequests: number;
  acceptedRequests: number;
  declinedRequests: number;
  activeAds: number;
}
