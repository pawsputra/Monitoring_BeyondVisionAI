"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Mail, Phone, HelpCircle, ChevronDown, ExternalLink,
  Shield, Zap, MapPin, Battery, Wifi, AlertTriangle,
} from "lucide-react";
import { cn } from "@/utils";

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "WhatsApp",
    description: "Message us on WhatsApp for quick support from our team.",
    action: "Open WhatsApp",
    color: "text-green-600",
    bg: "bg-green-100 dark:bg-green-950/40",
    border: "border-green-200 dark:border-green-800",
    onClick: () => window.open("https://wa.me/your-number", "_blank"),
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Send us an email and we will respond within 24 hours.",
    action: "Send Email",
    color: "text-blue-600",
    bg: "bg-blue-100 dark:bg-blue-950/40",
    border: "border-blue-200 dark:border-blue-800",
    onClick: () => window.open("mailto:support@gredprime.com", "_blank"),
  },
];

const FAQ_ITEMS = [
  {
    icon: Shield,
    category: "Safety and Alerts",
    question: "How does the dangerous object detection work?",
    answer:
      "Beyond Vision AI uses ultrasonic sensors and AI-powered object recognition to detect objects within a 1.5-meter radius. When an object is detected, the device immediately triggers a WARNING or DANGER alert depending on the proximity and the nature of the detected object. The detection runs continuously in real time.",
  },
  {
    icon: AlertTriangle,
    category: "Fall Detection",
    question: "How accurate is the fall detection?",
    answer:
      "The fall detection system uses a 6-axis IMU (accelerometer + gyroscope) combined with AI classification to distinguish between normal activity and actual falls. The system achieves over 95% accuracy in controlled conditions and classifies falls as minor, moderate, or severe to provide context-appropriate alerts.",
  },
  {
    icon: MapPin,
    category: "Location",
    question: "How does GPS tracking work on the dashboard?",
    answer:
      "The device transmits GPS coordinates (latitude and longitude) to the server at regular intervals. The dashboard displays the last known position on an OpenStreetMap view and shows the timestamp of the last update. When WebSocket integration is active, location updates will appear in real time.",
  },
  {
    icon: Battery,
    category: "Battery",
    question: "What does Battery Health mean?",
    answer:
      "Battery Health reflects the current capacity of the battery relative to its original design capacity. Good means 80 to 100% capacity, Fair is 60 to 79%, Poor is 40 to 59%, and Critical means the battery should be replaced. Voltage is also monitored to detect charging anomalies.",
  },
  {
    icon: Wifi,
    category: "Connectivity",
    question: "What does Offline status mean?",
    answer:
      "Offline means the device has not communicated with the server within the expected heartbeat interval (typically 60 seconds). This could mean the device is powered off, out of cellular or Wi-Fi range, or experiencing a connectivity issue. The Last Seen timestamp shows when the device was last active.",
  },
  {
    icon: Zap,
    category: "General",
    question: "How often does the dashboard refresh data?",
    answer:
      "The dashboard polls for new data every 30 seconds by default. When WebSocket support is fully integrated, data will update in real time with no polling delay. You can also manually refresh the dashboard using the Refresh button in the page header.",
  },
];

function FAQItem({ item }: { item: typeof FAQ_ITEMS[0] }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;

  return (
    <div className={cn(
      "rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all",
      open ? "shadow-sm" : ""
    )}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center flex-shrink-0">
            <Icon className="w-4 h-4 text-[#6C4CF1]" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium mb-0.5">
              {item.category}
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white text-left">
              {item.question}
            </p>
          </div>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <div className="px-5 pb-5 bg-slate-50 dark:bg-slate-800/30">
          <div className="pl-11">
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HelpPage() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Help Center</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Support, documentation, and frequently asked questions
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* Contact cards */}
        <div>
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
            Customer Service
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONTACT_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={cn("rounded-2xl border p-5 bg-white dark:bg-slate-900 fade-in", card.border)}
                >
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", card.bg)}>
                    <Icon className={cn("w-5 h-5", card.color)} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{card.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">{card.description}</p>
                  <button
                    onClick={card.onClick}
                    className={cn("flex items-center gap-1.5 text-xs font-semibold transition-colors hover:opacity-70", card.color)}
                  >
                    {card.action}
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle className="w-4 h-4 text-[#6C4CF1]" />
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-2">
            {FAQ_ITEMS.map((item) => (
              <FAQItem key={item.question} item={item} />
            ))}
          </div>
        </div>

        {/* Bottom banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#6C4CF1] to-[#8A6EFF] p-6 text-white fade-in">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg mb-1">Still need help?</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Our GRED | PRIME support team is available Monday to Friday, 09:00 to 17:00 WIB.
                For urgent device issues, contact us via WhatsApp for the fastest response.
              </p>
            </div>
            <Shield className="w-12 h-12 text-white/30 flex-shrink-0" />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => window.open("mailto:support@gredprime.com")}
              className="flex items-center gap-1.5 px-4 py-2 bg-white/15 hover:bg-white/25 rounded-xl text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </button>
            <button
              onClick={() => window.open("https://wa.me/your-number")}
              className="flex items-center gap-1.5 px-4 py-2 bg-white/15 hover:bg-white/25 rounded-xl text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
