import { InterestRateRecord } from "@/types/products";

export const FALLBACK_RATES: InterestRateRecord[] = [
  { id: "fd-3", productId: "fd-3", productName: "Fixed Deposit - 3 Months", tenureMonths: 3, interestRateAnnual: 10.5, effectiveDate: "2026-01-01" },
  { id: "fd-6", productId: "fd-6", productName: "Fixed Deposit - 6 Months", tenureMonths: 6, interestRateAnnual: 11.75, effectiveDate: "2026-01-01" },
  { id: "fd-12", productId: "fd-12", productName: "Fixed Deposit - 12 Months", tenureMonths: 12, interestRateAnnual: 13.5, effectiveDate: "2026-01-01" },
  { id: "fd-24", productId: "fd-24", productName: "Fixed Deposit - 24 Months", tenureMonths: 24, interestRateAnnual: 12.0, effectiveDate: "2026-01-01" },
  { id: "fd-36", productId: "fd-36", productName: "Fixed Deposit - 36 Months", tenureMonths: 36, interestRateAnnual: 11.5, effectiveDate: "2026-01-01" },
  { id: "sav-std", productId: "sav-std", productName: "UB Ultra Savings Account", tenureMonths: 1, interestRateAnnual: 8.5, effectiveDate: "2026-01-01" },
];

export function calculateFDReturns(amount: number, tenureMonths: number): { totalInterest: number; totalPayout: number; rate: number } {
  const matched = FALLBACK_RATES.find((r) => r.tenureMonths === tenureMonths) || FALLBACK_RATES[2];
  const rate = matched.interestRateAnnual;
  const totalInterest = (amount * (rate / 100) * tenureMonths) / 12;
  const totalPayout = amount + totalInterest;
  return { totalInterest, totalPayout, rate };
}

export function calculateLoanEMIReturns(amount: number, tenureMonths: number): { monthlyEMI: number; totalInterest: number; rate: number } {
  const rate = 14.5; // Annual loan rate %
  const monthlyRate = rate / 12 / 100;
  const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  const totalPayment = emi * tenureMonths;
  const totalInterest = totalPayment - amount;
  return { monthlyEMI: emi, totalInterest, rate };
}
