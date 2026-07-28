import React from "react";
import { Calculator } from "@/components/ui/Calculator";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, FileText, ArrowRight } from "lucide-react";

export interface ProductPageProps {
  title: string;
  tagline: string;
  heroImage?: string;
  benefits: { title: string; description: string; iconName?: string }[];
  eligibility: string[];
  requiredDocuments: string[];
  showCalculator?: boolean;
  calculatorType?: "fd" | "loan";
  faqs: { question: string; answer: string }[];
}

export const ProductPageTemplate: React.FC<ProductPageProps> = ({
  title,
  tagline,
  benefits,
  eligibility,
  requiredDocuments,
  showCalculator = false,
  calculatorType = "fd",
  faqs,
}) => {
  return (
    <main className="min-h-screen pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 items-center">
          <div className={showCalculator ? "md:col-span-6" : "md:col-span-12 max-w-3xl"}>
            <span className="inline-block px-3 py-1 bg-[var(--color-accent)] text-white text-xs font-bold uppercase rounded tracking-wider mb-4">
              Financial Solutions
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">{tagline}</p>
            <div className="flex flex-wrap gap-4">
              <Button variant="accent" size="lg">Apply Online Now</Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Download Brochure
              </Button>
            </div>
          </div>
          {showCalculator && (
            <div className="md:col-span-6">
              <Calculator type={calculatorType} />
            </div>
          )}
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-7xl mx-auto py-16 px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-[var(--color-primary)] mb-3">Key Features & Benefits</h2>
          <p className="text-[var(--color-muted)] font-medium">Designed to deliver maximum value, flexibility, and security for your financial needs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="p-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center font-bold text-xl mb-6">
                0{i + 1}
              </div>
              <h3 className="text-xl font-bold mb-3 text-[var(--color-primary)]">{b.title}</h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Eligibility & Documents */}
      <section className="bg-[var(--color-bg)] py-16 px-4 md:px-8 border-y border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="bg-[var(--color-surface)] p-8 rounded-[var(--radius-card)] border border-[var(--color-border)] shadow-[var(--shadow-card)]">
            <h3 className="text-2xl font-bold mb-6 text-[var(--color-primary)] flex items-center space-x-2">
              <CheckCircle2 className="w-6 h-6 text-[var(--color-success)]" />
              <span>Eligibility Criteria</span>
            </h3>
            <ul className="space-y-4">
              {eligibility.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-[var(--color-text)] font-medium">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[var(--color-surface)] p-8 rounded-[var(--radius-card)] border border-[var(--color-border)] shadow-[var(--shadow-card)]">
            <h3 className="text-2xl font-bold mb-6 text-[var(--color-primary)] flex items-center space-x-2">
              <FileText className="w-6 h-6 text-[var(--color-secondary)]" />
              <span>Required Documentation</span>
            </h3>
            <ul className="space-y-4">
              {requiredDocuments.map((doc, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-[var(--color-text)] font-medium">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] mt-2 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto py-16 px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-[var(--color-primary)] mb-3">Frequently Asked Questions</h2>
          <p className="text-[var(--color-muted)] font-medium">Got questions? Find clear answers regarding requirements, rates, and approval processes.</p>
        </div>
        <Accordion items={faqs} />
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[var(--color-primary)] text-white rounded-[var(--radius-card)] p-10 md:p-14 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to Take the Next Step?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Apply online in minutes or talk to our financial advisors at any of our 25+ branches islandwide.
          </p>
          <div className="flex justify-center space-x-4">
            <Button variant="accent" size="lg" className="inline-flex items-center space-x-2">
              <span>Start Application</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};
