// apps/admin/src/app/iot-logs/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Zap, Power, MapPin, Clock, CheckCircle,
  Car, Anchor, Plane, Wind, Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All Logs" },
  { value: "scheduled", label: "Scheduled" },
  { value: "executed", label: "Executed" },
  { value: "cancelled", label: "Cancelled" },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string; icon: any }> = {
  SCHEDULED: { label: "Scheduled", color: "text-amber-400", bgColor: "bg-amber-500/10", icon: Clock },
  EXECUTED: { label: "Executed", color: "text-red-400", bgColor: "bg-red-500/10", icon: Power },
  CANCELLED: { label: "Cancelled", color: "text-blue-400", bgColor: "bg-blue-500/10", icon: CheckCircle },
};

const categoryIcons: Record<string, any> = {
  CAR: Car,
  BOAT: Anchor,
  YACHT: Anchor,
  AIRCRAFT: Plane,
  HELICOPTER: Wind,
};

interface IoTLogItem {
  id: string;
  vehicle: string;
  category: string;
  deviceId: string;
  action: string;
  status: string;
  bookingId: string;
  executedBy: string;
  timestamp: string;
  reason: string;
  location: string;
}

export default function IoTLogsPage() {
  const router = useRouter();
  const [logs, setLogs] = useState<IoTLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    fetch("/api/iot-logs", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.logs) setLogs(data.logs);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const filtered =
    activeTab === "all" ? logs : logs.filter((l) => l.status.toLowerCase() === activeTab);

  const exportCsv = () => {
    const header = "id,vehicle,deviceId,action,status,bookingId,executedBy,timestamp,location\n";
    const rows = filtered
      .map((l) =>
        [l.id, l.vehicle, l.deviceId, l.action, l.status, l.bookingId, l.executedBy, l.timestamp, l.location]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "iot-logs.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">IoT Logs</h1>
          <p className="text-[#a0a0a0]">Track all engine kill and remote control events</p>
        </div>
        <button
          onClick={exportCsv}
          className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded-xl hover:bg-white/5 transition-colors"
        >
          <Download className="w-4 h-4" /> Export Logs
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: logs.length.toString(), color: "text-white" },
          { label: "Executed", value: logs.filter((l) => l.status === "EXECUTED").length.toString(), color: "text-red-400" },
          { label: "Scheduled", value: logs.filter((l) => l.status === "SCHEDULED").length.toString(), color: "text-amber-400" },
          { label: "Cancelled", value: logs.filter((l) => l.status === "CANCELLED").length.toString(), color: "text-blue-400" },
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

      {/* Logs Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="p-4 font-medium">Event ID</th>
                <th className="p-4 font-medium">Vehicle</th>
                <th className="p-4 font-medium">Action</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Booking</th>
                <th className="p-4 font-medium">Triggered By</th>
                <th className="p-4 font-medium">Time</th>
                <th className="p-4 font-medium">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-sm text-[#666]">Loading IoT logs...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-sm text-[#666]">No IoT control events found.</td>
                </tr>
              ) : (
                filtered.map((log) => {
                  const status = statusConfig[log.status] || statusConfig.SCHEDULED;
                  const StatusIcon = status.icon;
                  const CategoryIcon = categoryIcons[log.category] || Car;
                  return (
                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-sm font-mono text-[#d4af37]">{log.id.slice(0, 8)}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <CategoryIcon className="w-4 h-4 text-[#a0a0a0]" />
                          <span className="text-sm text-white">{log.vehicle}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-sm text-white flex items-center gap-1">
                          <Zap className="w-3 h-3 text-red-400" /> {log.action.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={cn("px-2 py-1 text-xs font-medium rounded-full inline-flex items-center gap-1", status.bgColor, status.color)}>
                          <StatusIcon className="w-3 h-3" /> {status.label}
                        </span>
                      </td>
                      <td className="p-4 text-sm font-mono text-[#a0a0a0]">{log.bookingId}</td>
                      <td className="p-4 text-sm text-[#a0a0a0]">{log.executedBy}</td>
                      <td className="p-4 text-sm text-[#a0a0a0]">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="p-4 text-sm text-[#a0a0a0]">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {log.location}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}