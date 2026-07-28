import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ShieldCheck, Award, Building, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">About Us</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-primary)]">
          Legacy of Trust & Financial Strength
        </h1>
        <p className="text-[var(--color-muted)] text-lg font-medium leading-relaxed">
          UB Finance PLC was formed following the acquisition of The Finance Company PLC assets by Union Bank of Colombo PLC in 2012, marking the first licensed finance company in Sri Lanka to be backed by a premier private commercial bank.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 text-center">
        <Card variant="bordered" className="p-6">
          <Building className="w-10 h-10 text-[var(--color-primary)] mx-auto mb-3" />
          <h3 className="text-3xl font-extrabold text-[var(--color-primary)]">1961</h3>
          <p className="text-xs text-[var(--color-muted)] mt-1">Incorporation Heritage</p>
        </Card>
        <Card variant="bordered" className="p-6">
          <Award className="w-10 h-10 text-[var(--color-secondary)] mx-auto mb-3" />
          <h3 className="text-3xl font-extrabold text-[var(--color-primary)]">BB(lka)</h3>
          <p className="text-xs text-[var(--color-muted)] mt-1">Fitch Credit Rating</p>
        </Card>
        <Card variant="bordered" className="p-6">
          <Users className="w-10 h-10 text-[var(--color-accent)] mx-auto mb-3" />
          <h3 className="text-3xl font-extrabold text-[var(--color-primary)]">100k+</h3>
          <p className="text-xs text-[var(--color-muted)] mt-1">Satisfied Depositors</p>
        </Card>
        <Card variant="bordered" className="p-6">
          <ShieldCheck className="w-10 h-10 text-[var(--color-success)] mx-auto mb-3" />
          <h3 className="text-3xl font-extrabold text-[var(--color-primary)]">25+</h3>
          <p className="text-xs text-[var(--color-muted)] mt-1">Islandwide Branches</p>
        </Card>
      </div>
    </main>
  );
}
