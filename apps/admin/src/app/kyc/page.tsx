"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield, CheckCircle, XCircle, Clock, FileText, User,
  Car, Mail, Phone, MapPin, Eye, Check, X
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "pending", label: "Pending Review" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
];

const mockKyc = [
  {
    id: "kyc-1",
    userId: "u4",
    name: "Ocean Elite",
    email: "ocean@example.com",
    phone: "+377-98-765-4321",
    role: "PRO",
    status: "PENDING",
    submittedAt: "2024-07-10T08:00:00Z",
    documents: [
      { type: "ID", name: "passport.pdf", status: "PENDING" },
      { type: "Business License", name: "license.pdf", status: "PENDING" },
      { type: "Insurance", name: "insurance.pdf", status: "PENDING" },
    ],
    vehicleCount: 4,
    location: "Monaco",
  },
  {
    id: "kyc-2",
    userId: "u6",
    name: "SkyLux Aviation",
    email: "skylux@example.com",
    phone: "+44-7700-9001",
    role: "PRO",
    status: "PENDING",
    submittedAt: "2024-07-12T10:00:00Z",
    documents: [
      { type: "ID", name: "passport.pdf", status: "PENDING" },
      { type: "AOC", name: "aoc.pdf", status: "PENDING" },
      { type: "Insurance", name: "insurance.pdf", status: "PENDING" },
    ],
    vehicleCount: 2,
    location: "London, UK",
  },
  {
    id: "kyc-3",
    userId: "u3",
    name: "Prestige Motors",
    email: "prestige@example.com",
    phone: "+971-50-123-4567",
    role: "PRO",
    status: "VERIFIED",
    submittedAt: "2023-11-15T09:00:00Z",
    verifiedAt: "2023-11-18T14:00:00Z",
    documents: [
      { type: "ID", name: "passport.pdf", status: "VERIFIED" },
      { type: "Business License", name: "license.pdf", status: "VERIFIED" },
      { type: "Insurance", name: "insurance.pdf", status: "VERIFIED" },
    ],
    vehicleCount: 24,
    location: "Dubai, UAE",
  },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  PENDING: { label: "Pending", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  VERIFIED: { label: "Verified", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  REJECTED: { label: "Rejected", color: "text-red-400", bgColor: "bg-red-500/10" },
};

export default function KycPage() {
  const [activeTab, setActiveTab] = useState("pending");

  const filtered = mockKyc.filter(k => k.status.toLowerCase() === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">KYC Verifications</h1>
        <p className="text-[#a0a0a0]">Review and approve Pro host verifications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: "36", color: "text-amber-400" },
          { label: "Verified", value: "120", color: "text-emerald-400" },
          { label: "Rejected", value: "8", color: "text-red-400" },
          { label: "Avg Review Time", value: "1.2 days", color: "text-blue-400" },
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

      {/* KYC List */}
      <div className="space-y-4">
        {filtered.map((kyc, i) => {
          const status = statusConfig[kyc.status];
          return (
            <motion.div
              key={kyc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
                    {kyc.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{kyc.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-[#a0a0a0]">
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {kyc.email}</span>
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {kyc.phone}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {kyc.location}</span>
                    </div>
                  </div>
                </div>
                <span className={cn("px-3 py-1 text-xs font-medium rounded-full", status.bgColor, status.color)}>
                  {status.label}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {kyc.documents.map((doc) => (
                  <div key={doc.type} className="p-3 bg-[#1a1a1a] rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-[#d4af37]" />
                      <span className="text-sm text-white">{doc.type}</span>
                    </div>
                    <p className="text-xs text-[#666]">{doc.name}</p>
                    <span className={cn(
                      "text-xs mt-1 inline-block",
                      doc.status === "VERIFIED" ? "text-emerald-400" : "text-amber-400"
                    )}>{doc.status}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-sm text-[#a0a0a0]">
                <span className="flex items-center gap-1"><Car className="w-4 h-4" /> {kyc.vehicleCount} vehicles planned</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Submitted {new Date(kyc.submittedAt).toLocaleDateString()}</span>
              </div>

              {kyc.status === "PENDING" && (
                <div className="flex gap-3 pt-3 border-t border-[#2a2a2a]">
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20">
                    <Check className="w-4 h-4" /> Approve
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/20">
                    <X className="w-4 h-4" /> Reject
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] text-[#a0a0a0] rounded-lg text-sm font-medium hover:bg-[#2a2a2a]">
                    <Eye className="w-4 h-4" /> View Documents
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}