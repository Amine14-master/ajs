export interface LiveJob {
  id: string;
  title: string;
  companyName?: string;
  company?: string;
  location: string;
  contractType?: string;
  type?: string;
  salary?: string;
  createdAt?: number;
  posted?: string;
  skills?: string[];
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
