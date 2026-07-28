import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function SavingsPage() {
  return (
    <ProductPageTemplate
      title="UB Ultra Savings Accounts"
      tagline="Enjoy daily interest calculation, instant ATM access, and high returns on your day-to-day liquid savings."
      benefits={[
        {
          title: "Daily Interest Calculation",
          description: "Interest is calculated on daily balances and credited monthly to maximize your savings velocity.",
        },
        {
          title: "Islandwide ATM Access",
          description: "Access your funds at any Union Bank or LankaPay connected ATM nationwide.",
        },
        {
          title: "Free Digital Banking",
          description: "Manage funds 24/7 with the UB Finance Internet & Mobile Banking portal.",
        },
      ]}
      eligibility={[
        "Sri Lankan Residents aged 18 and above",
        "Minor accounts available for children under 18 years (Parent/Guardian operated)",
      ]}
      requiredDocuments={[
        "Valid National Identity Card (NIC) or Passport copy",
        "Utility bill or bank statement confirming residence address",
      ]}
      faqs={[
        {
          question: "What is the initial deposit required for a Savings Account?",
          answer: "An initial deposit of LKR 1,000 is required to open a UB Ultra Savings Account.",
        },
        {
          question: "How is interest calculated?",
          answer: "Interest is calculated daily on your closing account balance and credited to your account on the last day of each calendar month.",
        },
      ]}
    />
  );
}
