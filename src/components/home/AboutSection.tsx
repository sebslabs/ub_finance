"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const AboutSection: React.FC = () => {
  const highlights = [
    "Backed by Union Bank of Colombo PLC & CG Capital Partners Global",
    "Fitch Rating BB(lka) representing high national financial stability",
    "Licensed by the Monetary Board of the Central Bank of Sri Lanka",
    "Nationwide network of digital hubs, branches, and service points",
  ];

  const metrics = [
    { value: "Rs. 25B+", label: "Asset Base", sub: "Strong balance sheet" },
    { value: "BB(lka)", label: "Fitch Credit Rating", sub: "Stable Outlook" },
    { value: "30+", label: "Branch Touchpoints", sub: "Islandwide presence" },
    { value: "100%", label: "CBSL Regulated", sub: "Full compliance" },
  ];

  return (
    <section className="w-full bg-white py-24 md:py-28 px-4 md:px-8 lg:px-12">
      <div className="w-full max-w-[1440px] mx-auto space-y-16">
        {/* Main 2-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clean Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-none">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
                alt="UB Finance Corporate Headquarters"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2F6B]/80 via-transparent to-transparent" />

              {/* Image Overlay Label */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[#F04E23] text-xs font-black uppercase tracking-widest block">
                  A UNION BANK COMPANY
                </span>
                <p className="text-base md:text-lg font-bold leading-snug font-sans">
                  Empowering Sri Lankan enterprises and households with secure, growth-oriented financial solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-[#F04E23] text-xs font-extrabold uppercase tracking-widest block">
                ABOUT UB FINANCE PLC
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A2F6B] leading-tight font-sans">
                A Legacy of Trust, Innovation & Financial Strength
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                UB Finance PLC combines premier commercial banking heritage with customer-focused financial solutions. As a subsidiary of Union Bank of Colombo PLC and backed by CG Capital Partners Global, we offer high-yield fixed deposits, vehicle leasing, gold loans, and property financing.
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F04E23] shrink-0 mt-1" />
                  <span className="text-xs md:text-sm font-semibold text-slate-700 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Clean CTA Link */}
            <div className="pt-3">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 bg-[#0A2F6B] hover:bg-[#F04E23] text-white font-extrabold px-6 py-3.5 text-xs rounded-none transition-colors duration-200 uppercase tracking-wider"
              >
                <span>DISCOVER OUR JOURNEY</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Clean Metric Cards without heavy boxes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-gray-100">
          {metrics.map((m, idx) => (
            <div key={idx} className="text-center space-y-1">
              <div className="text-3xl md:text-4xl font-extrabold text-[#0A2F6B] font-sans">
                {m.value}
              </div>
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                {m.label}
              </div>
              <div className="text-xs text-slate-500 font-medium">
                {m.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
