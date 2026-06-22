export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  iconName: 'Wrench' | 'Droplet' | 'Flame' | 'AlertTriangle' | 'Shield' | 'Settings' | 'CheckCircle' | 'TrendingDown' | 'Hammer' | 'Workflow' | 'Activity' | 'Sparkles';
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  dateStr?: string;
}

export interface StatItem {
  id: string;
  value: string;
  numericValue: number;
  label: string;
  suffix: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}

export interface LeadFormData {
  fullName: string;
  phoneNumber: string;
  issueType: string;
  message: string;
}
