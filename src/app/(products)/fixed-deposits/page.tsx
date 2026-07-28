import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function FixedDepositsPage() {
  return (
    <ProductPageTemplate
      title="High-Yield Fixed Deposits"
      tagline="Secure your investment with market-leading interest rates up to 13.5% p.a. backed by Union Bank of Colombo PLC."
      showCalculator={true}
      calculatorType="fd"
      benefits={[
        {
          title: "Market-Leading Rates",
          description: "Earn maximum returns with interest rates up to 13.5% p.a. tailored for short and long-term goals.",
        },
        {
          title: "Flexible Interest Payouts",
          description: "Choose between monthly interest income or compounding maturity payouts.",
        },
        {
          title: "CBSL Deposit Insurance",
          description: "Your deposits are protected under the Sri Lanka Deposit Insurance Scheme up to LKR 1,100,000.",
        },
      ]}
      eligibility={[
        "Sri Lankan citizens over 18 years of age",
        "Joint account options available for family members",
        "Registered Sri Lankan companies, partnerships, and sole proprietors",
        "Non-Resident Sri Lankans (NRFC/PFC account holders)",
      ]}
      requiredDocuments={[
        "Copy of National Identity Card (NIC) or valid Passport",
        "Proof of billing address (Utility bill within last 3 months)",
        "Completed and signed Fixed Deposit Application Form",
        "Tax Identification Number (TIN) declaration where applicable",
      ]}
      faqs={[
        {
          question: "What is the minimum deposit required to open a Fixed Deposit?",
          answer: "The minimum deposit required to open a UB Finance Fixed Deposit is LKR 10,000.",
        },
        {
          question: "Can I obtain a loan against my Fixed Deposit?",
          answer: "Yes, you can obtain an instant loan facility up to 90% of your total Fixed Deposit value at competitive interest rates.",
        },
        {
          question: "How are interest payments disbursed?",
          answer: "Interest can be credited directly to your UB Savings account or transferred to any commercial bank account in Sri Lanka monthly or at maturity.",
        },
      ]}
    />
  );
}
