export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  industry: string;
  client: string;
  description: string;
  beforeStats: {
    conversionRate: string;
    cpa: string; // Cost Per Acquisition
    monthlyLeads: number;
    bounceRate: string;
  };
  afterStats: {
    conversionRate: string;
    cpa: string;
    monthlyLeads: number;
    bounceRate: string;
  };
  image: string;
  keyFeatures: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
  benefits: string[];
  badge?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'tecnico' | 'pagos' | 'ads';
}

export interface AuditDiagnostic {
  url: string;
  budget: number;
  overallScore: number;
  speedScore: number;
  mobileScore: number;
  copyScore: number;
  trackingScore: number;
  estimatedLostLeads: number;
  estimatedWastedBudget: number;
  potentialNewLeads: number;
  recommendations: string[];
}

export interface OrderFormData {
  businessName: string;
  websiteUrl: string;
  industry: string;
  contactName: string;
  email: string;
  whatsapp: string;
  monthlyAdsBudget: string;
  mainGoal: string;
  billingFrequency: 'annual' | 'semi-annual';
  paymentMethod: 'card' | 'spei' | 'oxxo' | 'paypal';
  needCampaignSetup: boolean;
  notes?: string;
}
