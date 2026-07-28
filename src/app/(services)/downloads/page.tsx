import React from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FileText, Download, ShieldCheck } from "lucide-react";

export default function DownloadsPage() {
  const documents = [
    { title: "Annual Report 2024 / 2025", category: "Annual Reports", size: "4.8 MB", date: "2025-06-30", link: "#" },
    { title: "Annual Report 2023 / 2024", category: "Annual Reports", size: "4.2 MB", date: "2024-06-30", link: "#" },
    { title: "Annual Report 2022 / 2023", category: "Annual Reports", size: "3.9 MB", date: "2023-06-30", link: "#" },
    { title: "Fixed Deposit Application Form", category: "Forms", size: "650 KB", date: "2026-01-01", link: "#" },
    { title: "Savings Account Mandate Form", category: "Forms", size: "520 KB", date: "2026-01-01", link: "#" },
    { title: "Leasing Facility Application Form", category: "Forms", size: "820 KB", date: "2026-01-01", link: "#" },
    { title: "Customer Complaints Handling Policy", category: "Governance", size: "310 KB", date: "2025-01-01", link: "#" },
    { title: "Financial Ombudsman Details", category: "Governance", size: "240 KB", date: "2025-01-01", link: "#" },
    { title: "Corporate Governance Policies 2024", category: "Governance", size: "1.1 MB", date: "2024-10-01", link: "#" },
  ];

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">Document Archive</Badge>
        <h1 className="text-4xl font-extrabold text-[var(--color-primary)]">
          Downloads & Public Governance
        </h1>
        <p className="text-[var(--color-muted)] text-base font-medium">
          Access official annual reports, financial disclosures, key fact documents, and application forms.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {documents.map((doc, idx) => (
          <Card key={idx} variant="interactive" className="flex flex-col justify-between p-6 space-y-4 border-l-4 border-l-[var(--color-secondary)]">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <FileText className="w-8 h-8 text-[var(--color-secondary)]" />
                <Badge variant="outline">{doc.category}</Badge>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-primary)] leading-snug">{doc.title}</h3>
              <p className="text-xs text-[var(--color-muted)]">Updated: {doc.date} • {doc.size}</p>
            </div>

            <a
              href={doc.link}
              download
              className="inline-flex items-center justify-center space-x-2 w-full py-2.5 px-4 bg-[var(--color-primary)] text-white text-sm font-semibold rounded-[var(--radius-control)] hover:bg-[var(--color-secondary)] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </Card>
        ))}
      </div>

      <div className="p-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] flex items-center space-x-4">
        <ShieldCheck className="w-8 h-8 text-[var(--color-success)] shrink-0" />
        <p className="text-xs text-[var(--color-muted)] font-medium">
          All publications comply with the guidelines issued by the Monetary Board of the Central Bank of Sri Lanka under the Finance Business Act No. 42 of 2011.
        </p>
      </div>
    </main>
  );
}
