export interface LiveJob {
  id: string;
  title: string;
  companyId?: string;
  companyName?: string;
  company?: string;
  logoUrl?: string;
  location: string;
  contractType?: string;
  type?: string;
  salary?: string;
  createdAt?: number;
  posted?: string;
  skills?: string[];
  workMode?: string;
  experience?: string;
  education?: string;
  category?: string;
  badge?: string;
  monogram?: string;
  monogramBg?: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
  bg: string;
  color: string;
}

export interface CategoryItem {
  icon: string;
  label: string;
  count: string;
  bg: string;
  iconColor: string;
}

export interface PartnerItem {
  name: string;
  tag: string;
}
