"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Clock } from "lucide-react";

interface EventItem {
  id: number;
  title: string;
  category: string;
  dateDay: string;
  dateMonth: string;
  time: string;
  location: string;
  description: string;
  image: string;
  href: string;
}

const EVENTS: EventItem[] = [
  {
    id: 1,
    title: "Grand Opening of UB Finance State-of-the-Art Digital Branch Hub in Kandy",
    category: "Corporate News",
    dateDay: "05",
    dateMonth: "AUG",
    time: "09:30 AM - 12:30 PM",
    location: "Kandy City Center, Kandy",
    description: "Expanding nationwide financial accessibility with instant automated cash deposit kiosks and dedicated wealth managers.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    href: "/news/kandy-branch-opening",
  },
  {
    id: 2,
    title: "Annual CSR Drive: Empowering Rural Schools with Clean Water Infrastructure",
    category: "CSR & Community",
    dateDay: "18",
    dateMonth: "AUG",
    time: "10:00 AM - 03:00 PM",
    location: "Anuradhapura District",
    description: "UB Finance PLC donates filtration plants and modern computer lab equipment to rural schools in the Anuradhapura district.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    href: "/csr/clean-water-initiative",
  },
  {
    id: 3,
    title: "Mega Vehicle Leasing & Auto Fair 2026: Spot Loan Approvals & Rate Discounts",
    category: "Promotions & Fairs",
    dateDay: "02",
    dateMonth: "SEP",
    time: "09:00 AM - 06:00 PM",
    location: "BMICH Grounds, Colombo",
    description: "Join us for Sri Lanka's largest commercial and personal vehicle exhibition with 24-hour instant lease approvals.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    href: "/events/auto-fair-2026",
  },
];

export const EventsSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 lg:px-12 border-t border-gray-100">
      <div className="w-full max-w-[1440px] mx-auto space-y-12">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[#F04E23] text-xs font-extrabold uppercase tracking-widest block">
            LATEST UPDATES & CSR
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A2F6B] font-sans">
            Events & News
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Stay updated with our latest branch inaugurations, community initiatives, and financial fairs.
          </p>
        </div>

        {/* 3 Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENTS.map((evt) => (
            <div
              key={evt.id}
              className="group bg-white border border-gray-200 rounded-none overflow-hidden flex flex-col justify-between"
            >
              {/* Event Image */}
              <div className="relative w-full h-48 overflow-hidden">
                <img
                  src={evt.image}
                  alt={evt.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Floating Date Badge */}
                <div className="absolute top-3 left-3 bg-[#0A2F6B] text-white p-2 text-center min-w-[48px] shadow-sm rounded-none">
                  <span className="block text-base font-black leading-none font-sans text-[#F04E23]">
                    {evt.dateDay}
                  </span>
                  <span className="block text-[9px] font-bold tracking-widest uppercase mt-0.5">
                    {evt.dateMonth}
                  </span>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-3 text-xs text-slate-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#F04E23]" />
                      <span>{evt.time}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-[#F04E23]" />
                      <span>{evt.location}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0A2F6B] group-hover:text-[#F04E23] transition-colors leading-snug font-sans">
                    {evt.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <Link
                    href={evt.href}
                    className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-[#F04E23] group-hover:translate-x-1 transition-transform uppercase tracking-wider"
                  >
                    <span>READ DETAILS</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <div className="bg-[#0A2F6B] text-white p-8 border-t-2 border-t-[#F04E23] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-extrabold text-white font-sans">
              Stay Informed About Future Events
            </h3>
            <p className="text-white/90 text-xs max-w-xl font-normal">
              Subscribe to our corporate newsletter for priority invitations to investor forums, branch openings, and financial seminars.
            </p>
          </div>

          <Link
            href="/events"
            className="shrink-0 bg-[#F04E23] hover:bg-[#d83f17] text-white font-extrabold px-6 py-3 text-xs rounded-none transition-colors uppercase tracking-wider inline-flex items-center space-x-2"
          >
            <span>VIEW ALL MEDIA</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
