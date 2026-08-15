"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Key, Zap, Power, MapPin, Clock, AlertTriangle, CheckCircle,
  Car, Anchor, Plane, Wind, Filter, Download
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All Logs" },
  { value: "scheduled", label: "Scheduled" },
  { value: "executed", label: "Executed" },
  { value: "cancelled", label: "Cancelled" },
];

const mockLogs = [
  {
    id: "iot-1",
    vehicle: "Lamborghini Huracán",
    category: "CAR",
    deviceId: "IOT-002",
    action: "ENGINE_KILL",
    status: "EXECUTED",
    bookingId: "BW-2024-0084",
    executedBy: "Exotic Rentals",
    executedAt: "2024-07-18T20:00:00Z",
    reason: "Rental period expired",
    location: "Dubai Marina, UAE",
    countdownMinutes: 120,
  },
  {
    id: "iot-2",
    vehicle: "Rolls-Royce Phantom",
    category: "CAR",
    deviceId: "IOT-001",
    action: "ENGINE_KILL",
    status: "SCHEDULED",
    bookingId: "BW-2024-0089",
    executedBy: "System",
    scheduledAt: "2024-07-25T20:00:00Z",
    reason: "Rental period expires",
    location: "Downtown Dubai, UAE",
    countdownMinutes: 120,
  },
  {
    id: "iot-3",
    vehicle: "Ferretti 780",
    category: "YACHT",
    deviceId: "IOT-003",
    action: "ENGINE_KILL",
    status: "CANCELLED",
    bookingId: "BW-2024-0076",
    executedBy: "Ocean Elite",
    cancelledAt: "2024-07-19T10:00:00Z",
    reason: "Client extended rental",
    location: "Monaco Marina",
    countdownMinutes: 0,
  },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string; icon: any }> = {
  SCHEDULED: { label: "Scheduled", color: "text-amber-400", bgColor: "bg-amber-500/10", icon: Clock },
  EXECUTED: { label: "Executed", color: "text-red-400", bgColor: "bg-red-500/10", icon: Power },
  CANCELLED: { label: "Cancelled", color: "text-blue-400", bgColor: "bg-blue-500/10", icon: CheckCircle },
};

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Anchor, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind,
};

export default function IoTLogsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = activeTab === "all"
    ? mockLogs
    : mockLogs.filter(l => l.status.toLowerCase() === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">IoT Logs</h1>
          <p className="text-[#a0a0a0]">Track all engine kill and remote control events</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded-xl hover:bg-white/5 transition-colors">
          <Download className="w-4 h-4" /> Export Logs
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: "234", color: "text-white" },
          { label: "Executed", value: "198", color: "text-red-400" },
          { label: "Scheduled", value: "28", color: "text-amber-400" },
          { label: "Cancelled", value: "8", color: "text-blue-400" },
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
              {filtered.map((log) => {
                const status = statusConfig[log.status];
                const StatusIcon = status.icon;
                const CategoryIcon = categoryIcons[log.category] || Car;
                return (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 text-sm font-mono text-[#d4af37]">{log.id}</td>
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
                      <span className={cn("px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1", status.bgColor, status.color)}>
                        <StatusIcon className="w-3 h-3" /> {status.label}
                      </span>
                    </td>
                    <td className="p-4 text-sm font-mono text-[#a0a0a0]">{log.bookingId}</td>
                    <td className="p-4 text-sm text-[#a0a0a0]">{log.executedBy}</td>
                    <td className="p-4 text-sm text-[#a0a0a0]">
                      {log.executedAt ? new Date(log.executedAt).toLocaleString() : new Date(log.scheduledAt!).toLocaleString()}
                    </td>
                    <td className="p-4 text-sm text-[#a0a0a0]">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {log.location}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}