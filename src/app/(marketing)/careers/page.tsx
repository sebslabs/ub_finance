import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Briefcase, CheckCircle2, ArrowRight } from "lucide-react";

export default function CareersPage() {
  const openings = [
    { title: "Branch Manager", location: "Kandy Branch", department: "Retail Banking", type: "Full-Time" },
    { title: "Relationship Officer - Leasing", location: "Colombo Head Office", department: "Leasing", type: "Full-Time" },
    { title: "Credit Analyst - SME", location: "Colombo Head Office", department: "Credit Risk", type: "Full-Time" },
    { title: "Gold Loan Officer", location: "Gampaha Branch", department: "Pawning", type: "Full-Time" },
  ];

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">Careers</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-primary)]">
          Build Your Career with UB Finance
        </h1>
        <p className="text-[var(--color-muted)] text-base font-medium">
          Join a dynamic team backed by Union Bank of Colombo PLC and CG Capital Partners Global. Explore current career opportunities.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {openings.map((job, idx) => (
          <Card key={idx} variant="interactive" className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-[var(--color-primary)]">{job.title}</h3>
                <Badge variant="secondary">{job.type}</Badge>
              </div>
              <p className="text-sm text-[var(--color-muted)] font-medium">
                {job.department} • {job.location}
              </p>
            </div>
            <Button variant="outline" size="sm" className="w-full justify-between">
              <span>View Job Details & Apply</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Card>
        ))}
      </div>
    </main>
  );
}
