"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle, MessageSquare, CheckCircle, XCircle, Clock,
  Car, Anchor, Plane, Shield, FileText, User, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "open", label: "Open" },
  { value: "resolved", label: "Resolved" },
  { value: "escalated", label: "Escalated" },
];

const mockDisputes = [
  {
    id: "DISP-001",
    bookingId: "BW-2024-0084",
    vehicle: "Lamborghini Huracán",
    category: "CAR",
    client: "Alex Rivera",
    pro: "Exotic Rentals",
    reason: "Engine kill triggered unexpectedly",
    description: "Client claims engine was disabled 3 hours before rental period ended. Host disputes this.",
    status: "OPEN",
    priority: "HIGH",
    createdAt: "2024-07-18T14:00:00Z",
    amount: 2850,
    evidence: ["photo1.jpg", "photo2.jpg"],
  },
  {
    id: "DISP-002",
    bookingId: "BW-2024-0076",
    vehicle: "Ferretti 780",
    category: "YACHT",
    client: "Mohammed Al-Rashid",
    pro: "Ocean Elite",
    reason: "Vehicle condition mismatch",
    description: "Client reported yacht was not in described condition. Missing amenities.",
    status: "OPEN",
    priority: "MEDIUM",
    createdAt: "2024-07-15T09:00:00Z",
    amount: 10500,
    evidence: ["photo3.jpg"],
  },
  {
    id: "DISP-003",
    bookingId: "BW-2024-0065",
    vehicle: "Rolls-Royce Phantom",
    category: "CAR",
    client: "James Wilson",
    pro: "Prestige Motors",
    reason: "Security deposit not returned",
    description: "Client claims security deposit was not refunded 48 hours after return.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2024-07-10T11:00:00Z",
    amount: 5000,
    resolution: "Deposit refunded. Host warned.",
    evidence: [],
  },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  OPEN: { label: "Open", color: "text-red-400", bgColor: "bg-red-500/10" },
  RESOLVED: { label: "Resolved", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  ESCALATED: { label: "Escalated", color: "text-purple-400", bgColor: "bg-purple-500/10" },
};

const priorityConfig: Record<string, { color: string }> = {
  HIGH: { color: "text-red-400" },
  MEDIUM: { color: "text-amber-400" },
  LOW: { color: "text-blue-400" },
};

export default function DisputesPage() {
  const [activeTab, setActiveTab] = useState("open");

  const filtered = mockDisputes.filter(d => d.status.toLowerCase() === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Disputes</h1>
        <p className="text-[#a0a0a0]">Manage and resolve booking disputes</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Open", value: "12", color: "text-red-400" },
          { label: "Resolved", value: "89", color: "text-emerald-400" },
          { label: "Escalated", value: "3", color: "text-purple-400" },
          { label: "Avg Resolution", value: "2.3 days", color: "text-blue-400" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-4"
          >
            <p className={cn("text-2xl font-bold", stat.color)}>{stat.value}</p>
            <p className="text-sm text-[#a0a0a0]">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
              activeTab === tab.value
                ? "bg-[#d4af37] text-[#0a0a0a]"
                : "bg-[#1a1a1a] text-[#a0a0a0] border border-[#2a2a2a]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Disputes List */}
      <div className="space-y-4">
        {filtered.map((dispute, i) => {
          const status = statusConfig[dispute.status];
          const priority = priorityConfig[dispute.priority];
          return (
            <motion.div
              key={dispute.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-[#d4af37]">{dispute.id}</span>
                    <span className={cn("px-2 py-0.5 text-xs font-medium rounded-full", status.bgColor, status.color)}>
                      {status.label}
                    </span>
                    <span className={cn("text-xs font-medium", priority.color)}>
                      {dispute.priority} Priority
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{dispute.reason}</h3>
                  <p className="text-sm text-[#a0a0a0]">{dispute.vehicle} · {dispute.bookingId}</p>
                </div>
                <p className="text-xl font-bold text-[#d4af37]">${dispute.amount.toLocaleString()}</p>
              </div>

              <p className="text-sm text-[#a0a0a0] bg-[#1a1a1a] p-4 rounded-xl">{dispute.description}</p>

              <div className="flex items-center gap-6 text-sm text-[#a0a0a0]">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /> Client: {dispute.client}</span>
                <span className="flex items-center gap-1"><Car className="w-4 h-4" /> Host: {dispute.pro}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {new Date(dispute.createdAt).toLocaleDateString()}</span>
              </div>

              {dispute.status === "OPEN" && (
                <div className="flex gap-3 pt-3 border-t border-[#2a2a2a]">
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20">
                    <CheckCircle className="w-4 h-4" /> Resolve in Client Favor
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-500/20">
                    <CheckCircle className="w-4 h-4" /> Resolve in Host Favor
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 rounded-lg text-sm font-medium hover:bg-purple-500/20">
                    <ChevronRight className="w-4 h-4" /> Escalate
                  </button>
                </div>
              )}

              {dispute.status === "RESOLVED" && dispute.resolution && (
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                  <p className="text-sm text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" /> {dispute.resolution}
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}