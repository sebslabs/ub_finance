import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { AboutSection } from "@/components/home/AboutSection";
import { FDCalculator } from "@/components/home/FDCalculator";
import { EventsSection } from "@/components/home/EventsSection";
import { TrendingUp } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {/* 1. Full-Width Hero Carousel with Glass Overlay Services Bar */}
      <section className="w-full relative overflow-hidden">
        <HeroCarousel />
      </section>

      {/* 2. White Background Rate Ticker Bar with Orange Accents */}
      <section className="w-full bg-white text-[#0A2F6B] border-y border-[var(--color-border)] py-3.5 px-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm font-medium">
          {/* Label Badge */}
          <div className="flex items-center space-x-2 bg-[#F04E23] text-white px-3 py-1 rounded-none shadow-sm font-bold uppercase tracking-wider text-xs">
            <TrendingUp className="w-3.5 h-3.5 animate-pulse" />
            <span>Latest Rates</span>
          </div>

          {/* Key Rates Ticker */}
          <div className="flex flex-wrap items-center gap-6 md:gap-8 font-sans">
            <div className="flex items-center space-x-2">
              <span className="text-[#0A2F6B] font-semibold">12-Month Fixed Deposit:</span>
              <strong className="text-[#F04E23] font-extrabold text-sm md:text-base">13.50% p.a.</strong>
            </div>

            <div className="hidden sm:block w-px h-4 bg-gray-300" />

            <div className="flex items-center space-x-2">
              <span className="text-[#0A2F6B] font-semibold">24-Month Fixed Deposit:</span>
              <strong className="text-[#F04E23] font-extrabold text-sm md:text-base">12.00% p.a.</strong>
            </div>

            <div className="hidden md:block w-px h-4 bg-gray-300" />

            <div className="flex items-center space-x-2">
              <span className="text-[#0A2F6B] font-semibold">Ultra Savings Account:</span>
              <strong className="text-[#F04E23] font-extrabold text-sm md:text-base">8.50% p.a.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Us Section (Replaces Financial Solutions Section) */}
      <AboutSection />

      {/* 4. Interactive Fixed Deposit Calculator Section */}
      <FDCalculator />

      {/* 5. Corporate Events, News & CSR Section */}
      <EventsSection />
    </main>
  );
}
