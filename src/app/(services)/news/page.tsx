import React from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Calendar, ArrowRight } from "lucide-react";

export default function NewsPage() {
  const articles = [
    {
      title: "CG Capital Partners Global Strengthens Stake in UB Finance PLC",
      date: "2025-11-15",
      summary: "Strategic investment partner CG Capital Partners reinforces commitment to financial sector expansion in Sri Lanka.",
      category: "Corporate",
    },
    {
      title: "UB Finance Expands Islandwide Branch Network to 25 Locations",
      date: "2025-08-20",
      summary: "Opening of state-of-the-art branch facilities in Gampaha and Kurunegala to serve growing retail customer demand.",
      category: "Network",
    },
    {
      title: "Fitch Ratings Affirms UB Finance National Long-Term Rating at BB(lka)",
      date: "2025-04-10",
      summary: "Fitch Ratings re-affirms rating reflecting strong capital backing and institutional support from Union Bank.",
      category: "Ratings",
    },
  ];

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">Newsroom</Badge>
        <h1 className="text-4xl font-extrabold text-[var(--color-primary)]">
          News, Media & Corporate Reviews
        </h1>
        <p className="text-[var(--color-muted)] text-base font-medium">
          Stay informed with the latest announcements, quarterly reviews, and corporate milestones.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {articles.map((item, idx) => (
          <Card key={idx} variant="interactive" className="p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                  <span>{item.date}</span>
                </span>
                <Badge variant="secondary">{item.category}</Badge>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-primary)] leading-snug">{item.title}</h3>
              <p className="text-sm text-[var(--color-muted)]">{item.summary}</p>
            </div>
            <button type="button" className="inline-flex items-center space-x-2 text-sm font-bold text-[var(--color-secondary)] hover:translate-x-1 transition-transform cursor-pointer">
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
    </main>
  );
}
