import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">Get In Touch</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-primary)]">
          Contact UB Finance
        </h1>
        <p className="text-[var(--color-muted)] text-base font-medium">
          Have a question regarding Fixed Deposits, Loans, or Account opening? Reach our customer care team today.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-12 items-start">
        {/* Contact Info */}
        <div className="md:col-span-5 space-y-6">
          <Card variant="bordered" className="p-6 space-y-4">
            <h3 className="text-xl font-bold text-[var(--color-primary)]">Head Office Details</h3>
            <ul className="space-y-4 text-sm text-[var(--color-muted)]">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <span>No. 10, Daisy Villa Avenue, Colombo 04, Sri Lanka</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[var(--color-secondary)] shrink-0" />
                <span>+94 115 500 500 (Hotline)</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[var(--color-primary)] shrink-0" />
                <span>info@ubf.lk</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Form */}
        <div className="md:col-span-7">
          <Card variant="elevated" className="p-8 space-y-6">
            <h3 className="text-2xl font-bold text-[var(--color-primary)]">Send Us a Message</h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-[var(--color-text)]">Full Name</label>
                  <input type="text" placeholder="Enter your full name" className="w-full h-11 px-4 border border-[var(--color-border)] rounded-[var(--radius-control)] bg-[var(--color-bg)]" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-[var(--color-text)]">Phone Number</label>
                  <input type="tel" placeholder="07X XXXXXXX" className="w-full h-11 px-4 border border-[var(--color-border)] rounded-[var(--radius-control)] bg-[var(--color-bg)]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-[var(--color-text)]">Email Address</label>
                <input type="email" placeholder="name@example.com" className="w-full h-11 px-4 border border-[var(--color-border)] rounded-[var(--radius-control)] bg-[var(--color-bg)]" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-[var(--color-text)]">Inquiry Message</label>
                <textarea rows={4} placeholder="How can we assist you today?" className="w-full p-4 border border-[var(--color-border)] rounded-[var(--radius-control)] bg-[var(--color-bg)]" />
              </div>
              <Button variant="accent" size="lg" className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Submit Inquiry
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
