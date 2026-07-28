"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

interface TenureOption {
  months: number;
  label: string;
  rateAtMaturity: number;
  rateMonthly: number;
}

const TENURES: TenureOption[] = [
  { months: 3, label: "3 Months", rateAtMaturity: 10.5, rateMonthly: 10.0 },
  { months: 6, label: "6 Months", rateAtMaturity: 11.75, rateMonthly: 11.25 },
  { months: 12, label: "12 Months", rateAtMaturity: 13.5, rateMonthly: 13.0 },
  { months: 24, label: "24 Months", rateAtMaturity: 12.0, rateMonthly: 11.5 },
  { months: 36, label: "36 Months", rateAtMaturity: 11.5, rateMonthly: 11.0 },
  { months: 60, label: "60 Months", rateAtMaturity: 10.5, rateMonthly: 10.0 },
];

export const FDCalculator: React.FC = () => {
  const [amount, setAmount] = useState<number>(500000);
  const [selectedTenure, setSelectedTenure] = useState<TenureOption>(TENURES[2]); // Default 12 Months
  const [payoutType, setPayoutType] = useState<"maturity" | "monthly">("maturity");

  const activeRate = payoutType === "maturity" ? selectedTenure.rateAtMaturity : selectedTenure.rateMonthly;

  const totalInterest = (amount * activeRate * (selectedTenure.months / 12)) / 100;
  const monthlyPayout = (amount * activeRate) / 100 / 12;
  const totalMaturityAmount = amount + totalInterest;

  const quickAmounts = [100000, 500000, 1000000, 2500000, 5000000];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      maximumFractionDigits: 0,
    })
      .format(val)
      .replace("LKR", "Rs.");
  };

  return (
    <section className="w-full bg-slate-50 py-24 md:py-28 px-4 md:px-8 lg:px-12 border-t border-gray-100">
      <div className="w-full max-w-[1440px] mx-auto space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[#F04E23] text-xs font-extrabold uppercase tracking-widest block">
            INVESTMENT CALCULATOR
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A2F6B] font-sans">
            Fixed Deposit Returns
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Calculate your returns with Sri Lanka's leading high-yield interest rates.
          </p>
        </div>

        {/* Clean 2-Column Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white border border-gray-200 shadow-sm rounded-none overflow-hidden">
          {/* Left Inputs (7 Cols) */}
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-8">
            {/* Amount Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Deposit Amount (LKR)
                </label>
                <div className="text-2xl font-extrabold text-[#F04E23] font-sans">
                  {formatCurrency(amount)}
                </div>
              </div>

              <input
                type="range"
                min={50000}
                max={10000000}
                step={50000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-none appearance-none cursor-pointer accent-[#F04E23]"
              />

              <div className="flex flex-wrap gap-2 pt-1">
                {quickAmounts.map((qVal) => (
                  <button
                    key={qVal}
                    type="button"
                    onClick={() => setAmount(qVal)}
                    className={`px-3 py-1 text-xs font-bold rounded-none border transition-colors cursor-pointer ${
                      amount === qVal
                        ? "bg-[#0A2F6B] text-white border-[#0A2F6B]"
                        : "bg-gray-50 text-slate-700 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    Rs. {(qVal / 1000).toLocaleString()}k
                  </button>
                ))}
              </div>
            </div>

            {/* Tenure Options */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Tenure
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TENURES.map((tenure) => {
                  const isSelected = selectedTenure.months === tenure.months;
                  return (
                    <button
                      key={tenure.months}
                      type="button"
                      onClick={() => setSelectedTenure(tenure)}
                      className={`p-3 text-left border rounded-none transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#0A2F6B] text-white border-[#0A2F6B]"
                          : "bg-white text-slate-800 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-xs font-bold">{tenure.label}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          isSelected ? "text-[#F04E23] font-bold" : "text-slate-500"
                        }`}
                      >
                        {payoutType === "maturity" ? tenure.rateAtMaturity : tenure.rateMonthly}% p.a.
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payout Options */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Payout Frequency
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPayoutType("maturity")}
                  className={`p-3.5 border text-left rounded-none transition-colors cursor-pointer ${
                    payoutType === "maturity"
                      ? "border-[#F04E23] bg-[#F04E23]/5 text-[#0A2F6B] font-bold"
                      : "border-gray-200 bg-white text-slate-600"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        payoutType === "maturity" ? "text-[#F04E23]" : "text-gray-300"
                      }`}
                    />
                    <span className="text-xs font-bold">At Maturity</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPayoutType("monthly")}
                  className={`p-3.5 border text-left rounded-none transition-colors cursor-pointer ${
                    payoutType === "monthly"
                      ? "border-[#F04E23] bg-[#F04E23]/5 text-[#0A2F6B] font-bold"
                      : "border-gray-200 bg-white text-slate-600"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        payoutType === "monthly" ? "text-[#F04E23]" : "text-gray-300"
                      }`}
                    />
                    <span className="text-xs font-bold">Monthly Payout</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Panel */}
          <div className="lg:col-span-5 bg-[#0A2F6B] text-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  Estimated Summary
                </span>
                <span className="bg-[#F04E23] text-white text-xs font-bold px-2.5 py-0.5 rounded-none">
                  {activeRate}% p.a.
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-blue-200 font-medium">
                  {payoutType === "maturity" ? "Total Interest Income" : "Total Interest Earned"}
                </span>
                <div className="text-3xl md:text-4xl font-extrabold text-[#F04E23] font-sans">
                  {formatCurrency(totalInterest)}
                </div>
              </div>

              <div className="space-y-1 bg-white/5 p-3.5 border border-white/10">
                <span className="text-xs text-blue-200 font-medium">
                  {payoutType === "monthly" ? "Monthly Interest Payout" : "Total Maturity Payout"}
                </span>
                <div className="text-lg font-bold text-white font-sans">
                  {payoutType === "monthly" ? formatCurrency(monthlyPayout) : formatCurrency(totalMaturityAmount)}
                </div>
              </div>

              <div className="flex items-center space-x-2 text-xs text-blue-100 bg-white/5 p-3 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#F04E23] shrink-0" />
                <span>Deposits guaranteed under Central Bank Sri Lanka regulations.</span>
              </div>
            </div>

            <div className="pt-8 space-y-2">
              <a
                href="https://online.ubf.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F04E23] hover:bg-[#d83f17] text-white py-3.5 px-6 font-extrabold rounded-none flex items-center justify-center space-x-2 transition-colors text-center text-xs uppercase tracking-wider"
              >
                <span>OPEN FIXED DEPOSIT NOW</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-center text-blue-200">
                Hotline: <strong className="text-white">0115 500 500</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
