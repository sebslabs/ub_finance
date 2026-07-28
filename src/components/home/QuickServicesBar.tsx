import React from "react";
import Link from "next/link";
import { Percent, Wallet, Car, Zap, Home, Coins, Building2 } from "lucide-react";

export const QuickServicesBar: React.FC = () => {
  const services = [
    {
      name: "Fixed Deposits",
      sub: "Up to 13.5% p.a.",
      icon: Percent,
      href: "/fixed-deposits",
    },
    {
      name: "Savings Accounts",
      sub: "Ultra Savings",
      icon: Wallet,
      href: "/savings",
    },
    {
      name: "Vehicle Leasing",
      sub: "Auto Financing",
      icon: Car,
      href: "/leasing",
    },
    {
      name: "Easy Draft",
      sub: "Instant Liquidity",
      icon: Zap,
      href: "/easy-draft",
    },
    {
      name: "Mortgage Loans",
      sub: "Home Loans",
      icon: Home,
      href: "/mortgage-loans",
    },
    {
      name: "Gold Loans",
      sub: "Pawning Advance",
      icon: Coins,
      href: "/gold-loans",
    },
    {
      name: "Real Estate",
      sub: "Property & Land",
      icon: Building2,
      href: "/real-estate",
    },
  ];

  return (
    <div className="w-full bg-slate-900/75 backdrop-blur-xl border-t border-t-white/30 border-b border-white/10 shadow-2xl">
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 divide-x divide-white/20">
        {services.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group flex flex-col items-center justify-between p-4 md:p-5 hover:bg-white/15 transition-all duration-200 text-center cursor-pointer min-h-[110px] md:min-h-[125px]"
            >
              {/* Top Clean White Line Icon */}
              <div className="text-white group-hover:text-[#F04E23] group-hover:scale-110 transition-all duration-200 mb-2">
                <Icon className="w-7 h-7 md:w-8 md:h-8 stroke-[1.5]" />
              </div>

              {/* Bottom Title Text & Subtitle */}
              <div className="flex flex-col items-center">
                <span className="text-xs md:text-sm font-bold text-white group-hover:text-[#F04E23] transition-colors leading-tight font-sans">
                  {item.name}
                </span>
                <span className="text-[10px] text-blue-100 font-medium mt-0.5 group-hover:text-white transition-colors">
                  {item.sub}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
