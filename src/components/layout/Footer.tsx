"use client";

import React from "react";
import Link from "next/link";
import { UBLogo } from "@/components/ui/UBLogo";
import { ShieldCheck, MapPin, Phone, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const regulatoryBadges = [
    {
      name: "Sri Lanka Deposit Insurance Scheme",
      src: "/images/badges/sldis-badge.png",
      href: "/downloads",
    },
    {
      name: "Fitch Ratings Credit Rating Reports",
      src: "/images/badges/fitch-ratings-badge.png",
      href: "/downloads",
    },
    {
      name: "Sri Lanka Deposit Insurance Scheme FAQ",
      src: "/images/badges/sldis-faq-badge.png",
      href: "/downloads",
    },
  ];

  return (
    <footer className="relative w-full text-white pt-16 pb-12 border-t-4 border-t-[#F04E23] overflow-hidden bg-[#0A2F6B]">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
          alt="UB Finance Corporate Headquarters"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2F6B]/95 via-[#072454]/95 to-[#051838]/98 backdrop-blur-xs" />
      </div>

      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 md:px-8 lg:px-12 space-y-10">
        {/* Main Footer Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/20">
          {/* Column 1: Official Logo & Brand Info */}
          <div className="space-y-4">
            {/* High-Res Official Logo Image in White Badge Container */}
            <div className="bg-white p-2.5 rounded-none inline-block shadow-lg">
              <UBLogo size={50} />
            </div>

            <p className="text-sm text-white/90 leading-relaxed font-normal">
              Sri Lanka’s premier financial institution backed by Union Bank of Colombo PLC and CG Capital Partners Global.
            </p>

            <div className="flex items-center space-x-2 text-xs text-white bg-white/10 p-2.5 border border-white/20 rounded-none inline-flex font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#F04E23] shrink-0" />
              <span>Fitch Rating: BB(lka) | CBSL Registered</span>
            </div>
          </div>

          {/* Column 2: Investment Solutions */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#F04E23] mb-4 font-sans border-b border-white/20 pb-2">
              Investment Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/90 font-medium">
              <li>
                <Link href="/fixed-deposits" className="hover:text-[#F04E23] transition-colors">
                  Fixed Deposits
                </Link>
              </li>
              <li>
                <Link href="/savings" className="hover:text-[#F04E23] transition-colors">
                  Savings Accounts
                </Link>
              </li>
              <li>
                <Link href="/fixed-deposits" className="hover:text-[#F04E23] transition-colors">
                  Senior Citizen FD Plans
                </Link>
              </li>
              <li>
                <Link href="/downloads" className="hover:text-[#F04E23] transition-colors">
                  FD Rates Schedule
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Financial Solutions */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#F04E23] mb-4 font-sans border-b border-white/20 pb-2">
              Financial Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/90 font-medium">
              <li>
                <Link href="/leasing" className="hover:text-[#F04E23] transition-colors">
                  Vehicle Leasing
                </Link>
              </li>
              <li>
                <Link href="/easy-draft" className="hover:text-[#F04E23] transition-colors">
                  Easy Draft
                </Link>
              </li>
              <li>
                <Link href="/mortgage-loans" className="hover:text-[#F04E23] transition-colors">
                  Mortgage Loans
                </Link>
              </li>
              <li>
                <Link href="/gold-loans" className="hover:text-[#F04E23] transition-colors">
                  Gold Loans / Pawning
                </Link>
              </li>
              <li>
                <Link href="/real-estate" className="hover:text-[#F04E23] transition-colors">
                  Real Estate & Property
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#F04E23] mb-4 font-sans border-b border-white/20 pb-2">
              Head Office
            </h4>
            <ul className="space-y-3 text-sm text-white/90 font-normal">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#F04E23] shrink-0 mt-1" />
                <span>No. 10, Daisy Villa Avenue, Colombo 04, Sri Lanka</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#F04E23] shrink-0" />
                <span>+94 115 500 500</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#F04E23] shrink-0" />
                <span>info@ubf.lk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Trust Badges Row */}
        <div className="pb-6 border-b border-white/20">
          <span className="text-xs font-extrabold uppercase tracking-wider text-white block mb-3">
            Official Regulatory & Credit Rating Credentials
          </span>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            {regulatoryBadges.map((badge, idx) => (
              <Link
                key={idx}
                href={badge.href}
                className="bg-white p-2 border border-white/30 shadow-md hover:scale-105 transition-transform duration-200 inline-block"
              >
                <img
                  src={badge.src}
                  alt={badge.name}
                  className="h-10 md:h-11 w-auto object-contain"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Regulatory Disclosures & Copyright */}
        <div className="text-xs text-white/90 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div>
            <p className="font-bold text-white">© 2012 - 2026 UB Finance PLC. All Rights Reserved.</p>
            <p className="text-[11px] text-white/80 mt-1">
              Licensed by the Monetary Board of the Central Bank of Sri Lanka under the Finance Business Act No. 42 of 2011. Co. Reg No: PQ 00283806.
            </p>
          </div>
          <div className="flex space-x-6 text-xs text-white font-medium">
            <Link href="/downloads" className="hover:text-[#F04E23] underline">
              Privacy Policy
            </Link>
            <Link href="/downloads" className="hover:text-[#F04E23] underline">
              Key Fact Documents
            </Link>
            <Link href="/downloads" className="hover:text-[#F04E23] underline">
              Ombudsman Details
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
