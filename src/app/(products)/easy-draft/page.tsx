import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function EasyDraftPage() {
  return (
    <ProductPageTemplate
      title="Easy Draft Revolving Facility"
      tagline="A revolving working capital line designed to bridge your short-term cash flow gaps and business operational expenses."
      benefits={[
        {
          title: "Revolving Working Capital",
          description: "Withdraw and repay funds as your business requires within an approved credit limit.",
        },
        {
          title: "Interest on Used Amount Only",
          description: "Interest is charged only on the exact funds utilized, not on the total limit granted.",
        },
        {
          title: "Speedy Renewal",
          description: "Hassle-free annual renewal based on transaction performance.",
        },
      ]}
      eligibility={[
        "Registered SME businesses, traders, manufacturers, and corporate entities.",
      ]}
      requiredDocuments={[
        "Business Registration Certificate",
        "Audited Financial Statements (Last 2 Years)",
        "Bank statements for the past 6 months",
      ]}
      faqs={[
        {
          question: "How is interest calculated on Easy Draft?",
          answer: "Interest is calculated daily based on your end-of-day utilized balance and debited monthly.",
        },
      ]}
    />
  );
}
