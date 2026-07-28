import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";

export default function RealEstatePage() {
  return (
    <ProductPageTemplate
      title="Real Estate & Land Projects"
      tagline="Invest in prime residential and commercial land developments across Sri Lanka with easy payment plans."
      benefits={[
        {
          title: "Prime Developed Land Plots",
          description: "Fully developed residential blocks with wide carpeted roads, electricity, and pipe-borne water.",
        },
        {
          title: "Clear Legal Titles",
          description: "All projects carry 100% legal title clearance vetted by leading legal counsel.",
        },
        {
          title: "In-House Interest-Free Installments",
          description: "Reserve your plot with a initial down payment and pay the balance over 12 to 24 months.",
        },
      ]}
      eligibility={[
        "Open to all individuals, families, investors, and corporate entities.",
      ]}
      requiredDocuments={[
        "Copy of NIC or Passport",
        "Completed Land Reservation Form",
      ]}
      faqs={[
        {
          question: "Can UB Finance arrange a land loan for my purchase?",
          answer: "Yes! We provide integrated land loans for up to 5 years for plots purchased through UB Finance real estate developments.",
        },
      ]}
    />
  );
}
