"use client";

import React from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export const FloatingSocialBar: React.FC = () => {
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/ubfinance",
      bgColor: "bg-[#1877F2]",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/ubfinance",
      bgColor: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
      icon: (
        <Instagram className="w-5 h-5" />
      ),
    },
    {
      name: "X (Twitter)",
      href: "https://twitter.com/ubfinance",
      bgColor: "bg-black",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/ubfinance",
      bgColor: "bg-[#0A66C2]",
      icon: (
        <Linkedin className="w-5 h-5" />
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@ubfinance",
      bgColor: "bg-[#FF0000]",
      icon: (
        <Youtube className="w-5 h-5" />
      ),
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@ubfinance",
      bgColor: "bg-black",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.96-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.56-1.35 1.5-1.4 2.49-.09 1.25.5 2.5 1.54 3.12.94.57 2.15.58 3.08.08.97-.5 1.61-1.5 1.66-2.59.02-4.5.01-9 .01-13.5z"/>
        </svg>
      ),
    },
    {
      name: "Pinterest",
      href: "https://www.pinterest.com/ubfinance",
      bgColor: "bg-[#BD081C]",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C24.007 5.367 18.624 0 12.017 0z"/>
        </svg>
      ),
    },
  ];

  return (
    <aside
      aria-label="Social Media Links"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col space-y-2 p-1.5 bg-white/95 backdrop-blur-md border border-r-0 border-gray-200 shadow-2xl rounded-l-2xl"
    >
      {socialLinks.map((social, idx) => (
        <a
          key={idx}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
          className={`w-9 h-9 rounded-full ${social.bgColor} text-white flex items-center justify-center shadow-md hover:scale-115 transition-transform duration-200`}
        >
          {social.icon}
        </a>
      ))}
    </aside>
  );
};
