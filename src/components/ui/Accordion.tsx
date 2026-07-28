"use client";

import React, { useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  question: string;
  answer: string;
}

export const Accordion: React.FC<{ items: AccordionItem[]; className?: string }> = ({
  items,
  className,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={idx}
            className="border border-[var(--color-border)] rounded-[var(--radius-control)] bg-[var(--color-surface)] overflow-hidden transition-all"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex justify-between items-center p-5 text-left font-semibold text-lg text-[var(--color-primary)] hover:bg-[var(--color-bg)] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-[var(--color-muted)] transition-transform duration-200",
                  isOpen && "transform rotate-180 text-[var(--color-secondary)]"
                )}
              />
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="p-5 pt-0 text-[var(--color-muted)] leading-relaxed border-t border-[var(--color-border)]/50 bg-[var(--color-surface)]"
              >
                <p className="mt-4">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
