import React from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Phone, Clock } from "lucide-react";

export default function BranchNetworkPage() {
  const branches = [
    { name: "Colombo Head Office", address: "No. 10, Daisy Villa Avenue, Colombo 04", phone: "0115 500 500", hours: "8:30 AM - 4:30 PM (Mon-Fri)" },
    { name: "Kandy Branch", address: "No. 142, Dalada Veediya, Kandy", phone: "0815 500 500", hours: "8:30 AM - 4:30 PM (Mon-Fri)" },
    { name: "Galle Branch", address: "No. 54, Wakwella Road, Galle", phone: "0915 500 500", hours: "8:30 AM - 4:30 PM (Mon-Fri)" },
    { name: "Kurunegala Branch", address: "No. 18, Colombo Road, Kurunegala", phone: "0375 500 500", hours: "8:30 AM - 4:30 PM (Mon-Fri)" },
    { name: "Gampaha Branch", address: "No. 88, Bauddhaloka Mawatha, Gampaha", phone: "0335 500 500", hours: "8:30 AM - 4:30 PM (Mon-Fri)" },
    { name: "Jaffna Branch", address: "No. 65, Stanley Road, Jaffna", phone: "0215 500 500", hours: "8:30 AM - 4:30 PM (Mon-Fri)" },
  ];

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">Locations</Badge>
        <h1 className="text-4xl font-extrabold text-[var(--color-primary)]">
          Islandwide Branch & ATM Network
        </h1>
        <p className="text-[var(--color-muted)] text-base font-medium">
          Visit any of our 25+ branches or access funds via LankaPay connected ATMs islandwide.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {branches.map((b, idx) => (
          <Card key={idx} variant="interactive" className="p-6 space-y-4">
            <h3 className="text-xl font-bold text-[var(--color-primary)]">{b.name}</h3>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <span>{b.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
                <span>{b.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[var(--color-muted)] shrink-0" />
                <span>{b.hours}</span>
              </li>
            </ul>
          </Card>
        ))}
      </div>
    </main>
  );
}
