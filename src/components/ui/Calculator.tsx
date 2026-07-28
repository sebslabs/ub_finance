"use client";

import React, { useState, useId } from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { calculateFDReturns, calculateLoanEMIReturns } from "@/lib/rates";

export interface CalculatorProps {
  title?: string;
  type?: "fd" | "loan";
  minAmount?: number;
  maxAmount?: number;
  defaultAmount?: number;
  stepAmount?: number;
  tenureMonths?: number[];
  defaultTenure?: number;
}

export const Calculator: React.FC<CalculatorProps> = ({
  title = "Calculate Fixed Deposit Returns",
  type = "fd",
  minAmount = 100000,
  maxAmount = 10000000,
  defaultAmount = 1000000,
  stepAmount = 100000,
  tenureMonths = [3, 6, 12, 24],
  defaultTenure = 12,
}) => {
  const amountId = useId();
  const [amount, setAmount] = useState(defaultAmount);
  const [tenure, setTenure] = useState(defaultTenure);

  const result = type === "fd" 
    ? calculateFDReturns(amount, tenure)
    : { totalInterest: calculateLoanEMIReturns(amount, tenure).totalInterest, totalPayout: calculateLoanEMIReturns(amount, tenure).monthlyEMI * tenure, rate: calculateLoanEMIReturns(amount, tenure).rate };

  return (
    <Card className="p-6 md:p-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-[var(--shadow-card)]">
      <h3 className="text-2xl font-bold mb-6 text-[var(--color-primary)]">{title}</h3>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor={amountId} className="font-semibold text-[var(--color-text)]">
              Amount (LKR)
            </label>
            <span className="text-xl font-bold text-[var(--color-secondary)]">
              LKR {amount.toLocaleString()}
            </span>
          </div>
          <input
            id={amountId}
            type="range"
            min={minAmount}
            max={maxAmount}
            step={stepAmount}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full h-2 bg-[var(--color-border)] rounded-lg appearance-none cursor-pointer accent-[var(--color-secondary)]"
          />
        </div>

        <div>
          <span className="block font-semibold text-[var(--color-text)] mb-2">
            Tenure (Months)
          </span>
          <div className="grid grid-cols-4 gap-2">
            {tenureMonths.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setTenure(m)}
                className={`py-2 px-3 text-sm font-semibold rounded-[var(--radius-control)] border transition-all cursor-pointer ${
                  tenure === m
                    ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-sm"
                    : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:bg-[var(--color-bg)]"
                }`}
              >
                {m} M
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 bg-[var(--color-bg)] rounded-[var(--radius-control)] space-y-2 border border-[var(--color-border)]">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-muted)]">Applicable Interest Rate:</span>
            <span className="font-bold text-[var(--color-success)]">{result.rate}% p.a.</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-muted)]">Estimated Total Interest:</span>
            <span className="font-bold">LKR {Math.round(result.totalInterest).toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-2 border-[var(--color-border)]">
            <span className="text-[var(--color-primary)]">{type === "fd" ? "Total Value at Maturity:" : "Estimated Total Payout:"}</span>
            <span className="text-[var(--color-secondary)]">LKR {Math.round(result.totalPayout).toLocaleString()}</span>
          </div>
        </div>

        <Button variant="accent" size="lg" className="w-full">
          Open Account Online Now
        </Button>
      </div>
    </Card>
  );
};
