"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Lock, Globe, Menu, X, ChevronDown } from "lucide-react";
import { UBLogo } from "@/components/ui/UBLogo";

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-t-4 border-t-[#F04E23] border-b border-gray-200/80 shadow-md transition-all duration-200 font-sans w-full">
      <div className="w-full px-4 md:px-8 flex items-stretch">
        
        {/* 1. Left Logo Container: Snapped to Far Left Edge */}
        <div className="py-2.5 pr-6 md:pr-8 border-r border-[#F04E23]/30 flex items-center justify-start shrink-0">
          <Link href="/" className="flex items-center justify-start">
            <UBLogo size={82} showText={false} />
          </Link>
        </div>

        {/* 2. Right Navigation Panel */}
        <div className="flex-1 flex flex-col justify-between pl-6 md:pl-8 py-2">
          
          {/* Top Utility Row */}
          <div className="hidden lg:flex items-center justify-end space-x-6 text-[12px] text-gray-600 font-medium pb-2 border-b border-[#F04E23]/20">
            <div className="flex items-center space-x-6 border-r border-gray-200 pr-6">
              <Link href="/news" className="hover:text-[#F04E23] transition-colors">Announcements</Link>
              <Link href="/news" className="hover:text-[#F04E23] transition-colors">News</Link>
              <Link href="/news" className="hover:text-[#F04E23] transition-colors">Media</Link>
              <Link href="/careers" className="hover:text-[#F04E23] transition-colors">Careers</Link>
              <Link href="/downloads" className="hover:text-[#F04E23] font-semibold transition-colors">Downloads</Link>
            </div>

            <div className="flex items-center space-x-5">
              <span className="flex items-center space-x-1.5 font-bold text-[#0A2F6B]">
                <Phone className="w-3.5 h-3.5 text-[#F04E23]" />
                <span>0115 500 500</span>
              </span>

              <div className="flex items-center space-x-1.5 font-semibold text-[11px] text-gray-500">
                <Globe className="w-3.5 h-3.5 text-gray-400 mr-0.5" />
                <button type="button" className="hover:text-[#F04E23] font-bold text-gray-800">ENG</button>
                <span className="text-gray-300">|</span>
                <button type="button" className="hover:text-[#F04E23]">SIN</button>
                <span className="text-gray-300">|</span>
                <button type="button" className="hover:text-[#F04E23]">TAM</button>
              </div>
            </div>
          </div>

          {/* Main Navigation Row */}
          <div className="flex items-center justify-end">
            <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10 font-bold text-[15px] text-[#0A2F6B] py-1.5 tracking-tight">
              
              {/* Products & Services Dropdown (Border Curve 0px / rounded-none) */}
              <div className="relative group" onMouseEnter={() => setActiveDropdown("products")} onMouseLeave={() => setActiveDropdown(null)}>
                <button type="button" className="flex items-center space-x-1 py-1 hover:text-[#F04E23] transition-colors cursor-pointer">
                  <span>Products & Services</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#F04E23] transition-colors" />
                </button>
                {activeDropdown === "products" && (
                  <div className="absolute top-full right-0 w-[520px] bg-white/95 backdrop-blur-xl border border-gray-200 border-t-4 border-t-[#F04E23] rounded-none shadow-2xl p-6 grid grid-cols-2 gap-6 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-[#F04E23] tracking-wider mb-3">Investment Solutions</h4>
                      <ul className="space-y-2.5 text-sm font-semibold text-gray-700">
                        <li><Link href="/fixed-deposits" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Fixed Deposits (Up to 13.5%)</Link></li>
                        <li><Link href="/savings" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Ultra Savings Account</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase text-[#0A2F6B] tracking-wider mb-3">Financial Solutions</h4>
                      <ul className="space-y-2.5 text-sm font-semibold text-gray-700">
                        <li><Link href="/leasing" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Vehicle Leasing</Link></li>
                        <li><Link href="/easy-draft" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Easy Draft Facilities</Link></li>
                        <li><Link href="/mortgage-loans" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Mortgage Loans</Link></li>
                        <li><Link href="/gold-loans" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Gold Loans / Pawning</Link></li>
                        <li><Link href="/real-estate" className="block hover:text-[#F04E23] hover:translate-x-1 transition-all">Real Estate & Land</Link></li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Auto Deal (Border Curve 0px / rounded-none) */}
              <div className="relative group" onMouseEnter={() => setActiveDropdown("autodeal")} onMouseLeave={() => setActiveDropdown(null)}>
                <button type="button" className="flex items-center space-x-1 py-1 hover:text-[#F04E23] transition-colors cursor-pointer">
                  <span>Auto Deal</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#F04E23] transition-colors" />
                </button>
                {activeDropdown === "autodeal" && (
                  <div className="absolute top-full right-0 w-60 bg-white/95 backdrop-blur-xl border border-gray-200 border-t-4 border-t-[#F04E23] rounded-none shadow-2xl p-3 space-y-1 z-50 text-gray-700">
                    <Link href="/auto-deal" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Cars | Vans | SUVs</Link>
                    <Link href="/auto-deal" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Buses | Lorries | Trucks</Link>
                  </div>
                )}
              </div>

              {/* Investor Relations (Border Curve 0px / rounded-none) */}
              <div className="relative group" onMouseEnter={() => setActiveDropdown("investor")} onMouseLeave={() => setActiveDropdown(null)}>
                <button type="button" className="flex items-center space-x-1 py-1 hover:text-[#F04E23] transition-colors cursor-pointer">
                  <span>Investor Relations</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#F04E23] transition-colors" />
                </button>
                {activeDropdown === "investor" && (
                  <div className="absolute top-full right-0 w-64 bg-white/95 backdrop-blur-xl border border-gray-200 border-t-4 border-t-[#F04E23] rounded-none shadow-2xl p-3 space-y-1 z-50 text-gray-700">
                    <Link href="/downloads" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Annual Reports & Financials</Link>
                    <Link href="/downloads" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Fitch Rating BB(lka) Reports</Link>
                    <Link href="/downloads" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Corporate Governance</Link>
                  </div>
                )}
              </div>

              {/* About Us (Border Curve 0px / rounded-none) */}
              <div className="relative group" onMouseEnter={() => setActiveDropdown("about")} onMouseLeave={() => setActiveDropdown(null)}>
                <button type="button" className="flex items-center space-x-1 py-1 hover:text-[#F04E23] transition-colors cursor-pointer">
                  <span>About Us</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#F04E23] transition-colors" />
                </button>
                {activeDropdown === "about" && (
                  <div className="absolute top-full right-0 w-60 bg-white/95 backdrop-blur-xl border border-gray-200 border-t-4 border-t-[#F04E23] rounded-none shadow-2xl p-3 space-y-1 z-50 text-gray-700">
                    <Link href="/about" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Company Profile</Link>
                    <Link href="/about" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Board of Directors</Link>
                    <Link href="/branch-network" className="block px-4 py-2.5 hover:bg-orange-50 hover:text-[#F04E23] font-semibold transition-all">Branch Network</Link>
                  </div>
                )}
              </div>

              {/* Contact Us */}
              <Link href="/contact" className="py-1 hover:text-[#F04E23] transition-colors">
                Contact Us
              </Link>

              {/* Orange Primary CTA Button: Online Banking */}
              <Link
                href="https://online.ubf.lk"
                target="_blank"
                className="ml-2 inline-flex items-center space-x-2 bg-[#F04E23] hover:bg-[#D93D14] text-white px-5 py-2.5 rounded-lg font-bold text-[14px] shadow-md hover:shadow-lg transition-all"
              >
                <Lock className="w-4 h-4 text-white" />
                <span>Online Banking</span>
              </Link>
            </nav>

            {/* Mobile Toggle Button */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg text-[#0A2F6B] hover:bg-orange-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7 text-[#F04E23]" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>

        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t-2 border-[#F04E23] px-6 py-6 space-y-4 font-bold text-sm text-gray-900 rounded-none">
          <Link href="/fixed-deposits" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Fixed Deposits (13.5%)
          </Link>
          <Link href="/savings" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Savings Accounts
          </Link>
          <Link href="/leasing" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Vehicle Leasing
          </Link>
          <Link href="/auto-deal" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Auto Deal Vehicles
          </Link>
          <Link href="/downloads" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Investor Relations & Downloads
          </Link>
          <Link href="/careers" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Careers
          </Link>
          <Link href="/about" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            About Us
          </Link>
          <Link href="/contact" className="block py-2 text-[#0A2F6B] hover:text-[#F04E23]" onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </Link>

          <Link
            href="https://online.ubf.lk"
            target="_blank"
            className="flex items-center justify-center space-x-2 w-full mt-4 bg-[#F04E23] text-white py-3 font-bold shadow-md hover:bg-[#D93D14]"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Lock className="w-4 h-4 text-white" />
            <span>Online Banking</span>
          </Link>
        </div>
      )}
    </header>
  );
};
