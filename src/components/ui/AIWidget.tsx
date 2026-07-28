"use client";

import React, { useState } from "react";
import { Sparkles, X, Send, ChevronRight, Bot, ArrowRight } from "lucide-react";

interface Message {
  id: number;
  sender: "ai" | "user";
  text: string;
  time: string;
  ctaAction?: { label: string; href: string };
}

export const AIWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "ai",
      text: "Welcome to UB Finance AI Advisory. How can I assist your financial growth today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const quickPrompts = [
    { label: "13.50% Fixed Deposit Rates", href: "/fixed-deposits" },
    { label: "Vehicle Lease 24h Approval", href: "/leasing" },
    { label: "Gold Loan Rs. 275k Advance", href: "/gold-loans" },
  ];

  const handleSend = (textToSend?: string, ctaHref?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    // Simulate Instant Response
    setTimeout(() => {
      let aiResponseText =
        "Thank you! Would you like us to connect you directly with a dedicated UB Finance wealth manager?";
      let action: { label: string; href: string } | undefined = undefined;

      const lower = query.toLowerCase();
      if (lower.includes("deposit") || lower.includes("fd") || lower.includes("rate")) {
        aiResponseText =
          "UB Finance offers market-leading Fixed Deposit rates up to 13.50% p.a. for 12-month tenure, backed by Central Bank of Sri Lanka guidelines.";
        action = { label: "OPEN FIXED DEPOSIT", href: "https://online.ubf.lk" };
      } else if (lower.includes("lease") || lower.includes("vehicle") || lower.includes("car")) {
        aiResponseText =
          "UB Finance Easy Lease provides up to 90% vehicle financing for cars, vans, and commercial trucks with rapid 24-hour approval!";
        action = { label: "APPLY FOR LEASING", href: "/leasing" };
      } else if (lower.includes("gold") || lower.includes("pawning")) {
        aiResponseText =
          "Our Gold Loans offer up to Rs. 275,000 per 24k sovereign with lowest interest rates and guaranteed vault security.";
        action = { label: "CALCULATE GOLD LOAN", href: "/gold-loans" };
      }

      const aiMsg: Message = {
        id: Date.now() + 1,
        sender: "ai",
        text: aiResponseText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        ctaAction: action,
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 500);
  };

  return (
    <>
      {/* Clean High-Contrast CTA Trigger Button - Bottom Center */}
      {!isOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="bg-[#F04E23] hover:bg-[#d83f17] text-white px-5 py-2.5 rounded-full shadow-2xl hover:scale-105 transition-all duration-200 flex items-center space-x-2 border border-white/30 cursor-pointer"
            title="UB Finance AI Assistant"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-xs font-extrabold uppercase tracking-wider font-sans">
              UB FINANCE AI ASSISTANT
            </span>
          </button>
        </div>
      )}

      {/* Clean Centered Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-sm h-[500px] bg-white border border-gray-200 border-t-4 border-t-[#F04E23] shadow-2xl rounded-none flex flex-col justify-between overflow-hidden">
            {/* Clean Header */}
            <div className="bg-[#0A2F6B] text-white p-3.5 flex items-center justify-between shadow-sm">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-none bg-[#F04E23] text-white flex items-center justify-center shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold font-sans leading-none">
                    UB Finance AI Advisor
                  </h4>
                  <span className="text-[10px] text-blue-200 block mt-0.5">Online & Ready</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-white transition-colors p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Stream */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-none leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#0A2F6B] text-white font-medium"
                        : "bg-white text-slate-800 border border-gray-200 shadow-xs"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Integrated CTA Action Button */}
                    {msg.ctaAction && (
                      <a
                        href={msg.ctaAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 bg-[#F04E23] hover:bg-[#d83f17] text-white text-[11px] font-extrabold px-3 py-1.5 rounded-none flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
                      >
                        <span>{msg.ctaAction.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 px-1">
                    {msg.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Direct CTA Prompt Badges */}
            <div className="p-2.5 bg-white border-t border-gray-100 flex flex-wrap gap-1.5">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(qp.label, qp.href)}
                  className="text-[10px] font-extrabold bg-slate-100 hover:bg-[#F04E23] hover:text-white text-slate-700 px-2.5 py-1 rounded-none transition-colors border border-gray-200 flex items-center space-x-1 cursor-pointer"
                >
                  <span>{qp.label}</span>
                  <ChevronRight className="w-3 h-3 text-[#F04E23]" />
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-white border-t border-gray-200 flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about rates, loans, leasing..."
                className="flex-1 text-xs px-3 py-2 border border-gray-300 rounded-none focus:outline-none focus:border-[#0A2F6B]"
              />
              <button
                type="submit"
                className="bg-[#F04E23] hover:bg-[#d83f17] text-white p-2 rounded-none transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
