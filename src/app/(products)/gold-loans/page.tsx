import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function GoldLoansPage() {
  return (
    <ProductPageTemplate
      title="UB Instant Gold Loans"
      tagline="Get instant cash against your 18K to 24K gold articles with maximum advance rates and utmost vault security."
      benefits={[
        {
          title: "Maximum Advance Value",
          description: "Highest advance amount per gold sovereign with transparent weight and karat evaluation.",
        },
        {
          title: "Instant Cash Disbursement",
          description: "Receive funds in hand within 10 minutes with zero hidden service charges.",
        },
        {
          title: "Insured Safe Storage",
          description: "Your gold is stored in high-security bank vaults fully protected by comprehensive insurance.",
        },
      ]}
      eligibility={[
        "Any Sri Lankan citizen aged 18 years or above presenting valid personal identification and owned gold articles.",
      ]}
      requiredDocuments={[
        "Valid National Identity Card (NIC), Driving License, or Passport",
      ]}
      faqs={[
        {
          question: "How quickly can I get cash for my gold?",
          answer: "Our evaluation process takes less than 10 minutes. Cash is handed over immediately upon agreement.",
        },
        {
          question: "Can I redeem my gold articles early?",
          answer: "Yes, you can settle your gold loan at any time without pre-termination penalties.",
        },
      ]}
    />
  );
}
