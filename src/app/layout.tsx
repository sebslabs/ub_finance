import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingSocialBar } from "@/components/layout/FloatingSocialBar";
import { AIWidget } from "@/components/ui/AIWidget";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UB Finance PLC | A Union Bank Company - Sri Lanka",
  description: "Sri Lanka's premier financial institution offering market-leading Fixed Deposit interest rates, Savings Accounts, Vehicle Leasing, Gold Loans, and Real Estate investments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className={`${outfit.className} min-h-screen flex flex-col antialiased bg-[var(--color-bg)] text-[var(--color-text)]`}>
        <Header />
        <div className="flex-1">{children}</div>
        <FloatingSocialBar />
        <AIWidget />
        <WhatsAppWidget />
        <Footer />
      </body>
    </html>
  );
}
