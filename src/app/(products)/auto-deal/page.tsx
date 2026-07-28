import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function AutoDealPage() {
  return (
    <ProductPageTemplate
      title="UB Auto Deal — Car, Van, Lorry & Bus Sales"
      tagline="Browse verified pre-owned vehicles and repossessed assets with pre-approved leasing packages from UB Finance."
      benefits={[
        {
          title: "Pre-Approved Leasing",
          description: "Instant lease approval on all vehicles listed in the Auto Deal inventory.",
        },
        {
          title: "Verified Vehicle History",
          description: "All vehicles undergo comprehensive technical inspection and legal title clearance.",
        },
        {
          title: "Commercial & Private Fleet",
          description: "Wide selection of dual-purpose cars, SUVs, vans, buses, and commercial trucks.",
        },
      ]}
      eligibility={[
        "Sri Lankan citizens and registered business entities looking for affordable vehicle purchases with instant lease financing.",
      ]}
      requiredDocuments={[
        "NIC / Passport Copy",
        "Proof of Income / 3 Months Bank Statements",
        "Vehicle Reservation Form",
      ]}
      faqs={[
        {
          question: "Can I test drive a vehicle before purchase?",
          answer: "Yes, test drives and physical inspections can be arranged at our central yard facility in Colombo.",
        },
      ]}
    />
  );
}
