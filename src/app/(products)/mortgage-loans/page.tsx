import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function MortgageLoansPage() {
  return (
    <ProductPageTemplate
      title="Mortgage & Housing Loans"
      tagline="Realize your home ownership dreams or unlock the equity in your property with flexible long-term loan solutions."
      benefits={[
        {
          title: "Up to 15 Years Tenure",
          description: "Long repayment tenures designed to keep your monthly commitments manageable.",
        },
        {
          title: "Property Purchase or Renovation",
          description: "Finance land purchase, house construction, home extension, or commercial property.",
        },
        {
          title: "Competitive Fixed & Floating Rates",
          description: "Transparent interest rate structures with no hidden early-settlement penalties.",
        },
      ]}
      eligibility={[
        "Salaried professionals, business owners, and non-resident Sri Lankans.",
      ]}
      requiredDocuments={[
        "Title Deed and approved Survey Plan of property",
        "Local authority documents (Extracts, Street Line, Certificate of Ownership)",
        "Income verification documents (Salary slips / Tax returns)",
      ]}
      faqs={[
        {
          question: "Can I use property owned by a family member as collateral?",
          answer: "Yes, property belonging to a spouse, parent, or child can be offered as security subject to legal consent.",
        },
      ]}
    />
  );
}
