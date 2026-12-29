// apps/admin/src/app/kyc/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { Clock, Car, Mail, Phone, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "pending", label: "Pending Review" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  PENDING: { label: "Pending", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  VERIFIED: { label: "Verified", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  REJECTED: { label: "Rejected", color: "text-red-400", bgColor: "bg-red-500/10" },
};

interface KycRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  submittedAt: string;
  vehicleCount: number;
}

export default function KycPage() {
  const router = useRouter();
  const [records, setRecords] = useState<KycRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");

  const loadRecords = async () => {
    try {
      const res = await fetch("/api/kyc", { credentials: "include" });
      if (res.status === 401) {
        router.replace("/auth/login");
        return;
      }
      const data = await res.json();
      if (res.ok) setRecords(data.records || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleAction = async (userId: string, action: "APPROVE" | "REJECT") => {
    const res = await fetch("/api/kyc", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, action }),
    });
    if (res.ok) {
      toast.success(action === "APPROVE" ? "Host approved!" : "Host rejected.");
      loadRecords();
    } else {
      toast.error("Failed to update host status");
    }
  };

  const filtered = records.filter((k) => k.status.toLowerCase() === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">KYC Verifications</h1>
        <p className="text-[#a0a0a0]">Review and approve Pro host verifications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Pending", value: records.filter((r) => r.status === "PENDING").length.toString(), color: "text-amber-400" },
          { label: "Verified", value: records.filter((r) => r.status === "VERIFIED").length.toString(), color: "text-emerald-400" },
          { label: "Rejected", value: records.filter((r) => r.status === "REJECTED").length.toString(), color: "text-red-400" },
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
      {loading ? (
        <div className="glass rounded-2xl p-12 text-center text-[#a0a0a0]">Loading hosts...</div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-[#666]">No {activeTab} host applications.</div>
      ) : (
        <div className="space-y-4">
          {filtered.map((kyc, i) => {
            const status = statusConfig[kyc.status] || statusConfig.PENDING;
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
                      <div className="flex flex-wrap items-center gap-3 text-sm text-[#a0a0a0]">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {kyc.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {kyc.phone}</span>
                      </div>
                    </div>
                  </div>
                  <span className={cn("px-3 py-1 text-xs font-medium rounded-full", status.bgColor, status.color)}>
                    {status.label}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-[#a0a0a0]">
                  <span className="flex items-center gap-1"><Car className="w-4 h-4" /> {kyc.vehicleCount} vehicles</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Joined {new Date(kyc.submittedAt).toLocaleDateString()}</span>
                </div>

                {kyc.status === "PENDING" && (
                  <div className="flex gap-3 pt-3 border-t border-[#2a2a2a]">
                    <button
                      onClick={() => handleAction(kyc.id, "APPROVE")}
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20"
                    >
                      <Check className="w-4 h-4" /> Approve
                    </button>
                    <button
                      onClick={() => handleAction(kyc.id, "REJECT")}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/20"
                    >
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}