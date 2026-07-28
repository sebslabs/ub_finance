export interface InterestRateRecord {
  id: string;
  productId: string;
  productName: string;
  tenureMonths: number;
  interestRateAnnual: number;
  effectiveDate: string;
}

export interface FinancialProduct {
  id: string;
  title: string;
  tagline: string;
  slug: string;
  category: "investment" | "loan" | "property";
  summary: string;
  heroImage?: string;
  benefits: { title: string; description: string; iconName: string }[];
  eligibility: string[];
  requiredDocuments: string[];
  faqs: { question: string; answer: string }[];
}
