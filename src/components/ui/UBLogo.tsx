"use client";

import React from "react";

export interface UBLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const UBLogo: React.FC<UBLogoProps> = ({
  className = "",
  size = 82,
}) => {
  return (
    <div className={`inline-flex items-center justify-start shrink-0 cursor-pointer group ${className}`}>
      {/* Exact Uploaded UB Finance Emblem Image - Left Aligned */}
      <img
        src="/images/ub-logo-exact.png"
        alt="UB Finance Official Logo"
        width={size}
        height={size}
        className="rounded-full drop-shadow-md group-hover:scale-105 transition-transform duration-200 object-contain"
        style={{ width: `${size}px`, height: `${size}px` }}
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/images/ub-logo-exact.jpg";
        }}
      />
    </div>
  );
};
