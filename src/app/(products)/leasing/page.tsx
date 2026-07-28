import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function LeasingPage() {
  return (
    <ProductPageTemplate
      title="Vehicle & Commercial Leasing"
      tagline="Drive your dream vehicle or upgrade your business fleet with customized repayment terms and 24-hour approval."
      benefits={[
        {
          title: "Up to 80% Financing",
          description: "Flexible lease financing for brand new, reconditioned, and registered vehicles.",
        },
        {
          title: "24-Hour Fast Approval",
          description: "Minimal documentation with doorstep service from our dedicated leasing officers.",
        },
        {
          title: "Structured Repayments",
          description: "Tailored monthly rental plans aligned with your cash flow and business cycles.",
        },
      ]}
      eligibility={[
        "Salaried individuals with proof of regular employment income",
        "Self-employed business owners and entrepreneurs",
        "Sole proprietorships, partnerships, and limited liability companies",
      ]}
      requiredDocuments={[
        "NIC / Passport copy of applicant and guarantor",
        "Income proof (3 months salary slips or 6 months bank statements)",
        "Vehicle quotation / valuation report",
      ]}
      faqs={[
        {
          question: "What types of vehicles can be leased?",
          answer: "We finance dual-purpose cars, SUVs, vans, buses, lorries, light commercial vehicles, and agricultural machinery.",
        },
        {
          question: "What is the maximum lease period?",
          answer: "Flexible repayment terms are available from 1 to 5 years (up to 60 months).",
        },
      ]}
    />
  );
}
