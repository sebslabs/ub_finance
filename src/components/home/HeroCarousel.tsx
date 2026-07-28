"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { QuickServicesBar } from "@/components/home/QuickServicesBar";

export const HeroCarousel: React.FC = () => {
  const banners = [
    {
      id: 1,
      title: "UB Finance Gold Loans",
      src: "/images/banners/gold-loan-banner.jpg",
      alt: "UB Finance Gold Loans Promotional Banner",
    },
    {
      id: 2,
      title: "UB Finance Vehicle Leasing",
      src: "/images/banners/vehicle-lease-banner.png",
      alt: "UB Finance Vehicle Leasing Promotional Banner",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="relative w-full overflow-hidden group bg-slate-950">
      {/* Naturally Proportioned Banner Canvas Container */}
      <div className="relative w-full aspect-[2.1/1] sm:aspect-[2.15/1] md:aspect-[2.2/1] min-h-[380px] md:min-h-[480px]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={banner.src}
              alt={banner.alt}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ))}

        {/* Prev / Next Navigation Controls */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-4 top-[40%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#F04E23] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-xl backdrop-blur-md cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-4 top-[40%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#F04E23] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-xl backdrop-blur-md cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute top-4 right-6 z-20 flex space-x-2">
          {banners.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex ? "w-8 bg-[#F04E23]" : "w-2.5 bg-white/60 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Glassmorphism Quick Services Overlay docked over the front bottom of the banner */}
        <div className="absolute bottom-0 left-0 right-0 z-30">
          <QuickServicesBar />
        </div>
      </div>
    </div>
  );
};
