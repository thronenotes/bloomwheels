"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar, CheckCircle, XCircle, Clock, Star, MessageSquare,
  Car, Anchor, Plane, Wind, MapPin, DollarSign, AlertTriangle,
  ChevronDown, Filter, Search
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All Bookings" },
  { value: "pending", label: "Pending Approval" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "issues", label: "Issues" },
];

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Anchor, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind,
};

const mockBookings = [
  { id: "BW-2024-0089", vehicle: "Rolls-Royce Phantom", category: "CAR", client: "James Wilson", clientPhone: "+1-555-0123", startDate: "2024-07-20T09:00:00Z", endDate: "2024-07-25T18:00:00Z", amount: 8500, status: "ACTIVE", serviceType: "SELF_DRIVE", pickupLocation: "Downtown Dubai", daysRemaining: 2 },
  { id: "BW-2024-0090", vehicle: "Lamborghini Huracán", category: "CAR", client: "Sarah Chen", clientPhone: "+1-555-0456", startDate: "2024-07-22T10:00:00Z", endDate: "2024-07-24T18:00:00Z", amount: 2850, status: "PENDING", serviceType: "SELF_DRIVE", pickupLocation: "Dubai Marina", daysRemaining: null },
  { id: "BW-2024-0091", vehicle: "Ferretti 780", category: "YACHT", client: "Mohammed Al-Rashid", clientPhone: "+971-50-7890", startDate: "2024-07-18T09:00:00Z", endDate: "2024-07-21T18:00:00Z", amount: 10500, status: "COMPLETED", serviceType: "WITH_CAPTAIN", pickupLocation: "Monaco Marina", daysRemaining: null },
  { id: "BW-2024-0092", vehicle: "Gulfstream G650", category: "AIRCRAFT", client: "Emma Thompson", clientPhone: "+44-7700-9001", startDate: "2024-07-15T08:00:00Z", endDate: "2024-07-15T16:00:00Z", amount: 15000, status: "COMPLETED", serviceType: "WITH_PILOT", pickupLocation: "London Heathrow", daysRemaining: null },
  { id: "BW-2024-0093", vehicle: "Bugatti Chiron", category: "CAR", client: "Alex Rivera", clientPhone: "+1-555-0789", startDate: "2024-07-19T09:00:00Z", endDate: "2024-07-19T21:00:00Z", amount: 3500, status: "OVERDUE", serviceType: "SELF_DRIVE", pickupLocation: "Monaco", daysRemaining: -1 },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string; icon: any }> = {
  PENDING: { label: "Pending Approval", color: "text-amber-400", bgColor: "bg-amber-500/10", icon: Clock },
  ACTIVE: { label: "Active", color: "text-emerald-400", bgColor: "bg-emerald-500/10", icon: CheckCircle },
  COMPLETED: { label: "Completed", color: "text-blue-400", bgColor: "bg-blue-500/10", icon: CheckCircle },
  CANCELLED: { label: "Cancelled", color: "text-red-400", bgColor: "bg-red-500/10", icon: XCircle },
  OVERDUE: { label: "Overdue", color: "text-red-400", bgColor: "bg-red-500/10", icon: AlertTriangle },
};

export default function ProBookingsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);

  const filtered = activeTab === "all"
    ? mockBookings
    : activeTab === "issues"
    ? mockBookings.filter(b => b.status === "OVERDUE" || b.status === "DISPUTED")
    : mockBookings.filter(b => b.status.toLowerCase() === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Bookings</h1>
        <p className="text-[#a0a0a0]">Manage all your rental requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: "3", color: "text-amber-400" },
          { label: "Active", value: "8", color: "text-emerald-400" },
          { label: "Completed", value: "142", color: "text-blue-400" },
          { label: "Issues", value: "1", color: "text-red-400" },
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

      {/* Bookings List */}
      <div className="space-y-3">
        {filtered.map((booking, i) => {
          const status = statusConfig[booking.status];
          const StatusIcon = status.icon;
          const CategoryIcon = categoryIcons[booking.category] || Car;

          return (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-5 hover:ring-1 hover:ring-[#d4af37]/20 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-[#d4af37]">{booking.id}</span>
                    <span className={cn("px-2 py-0.5 text-xs font-medium rounded-full flex items-center gap-1", status.bgColor, status.color)}>
                      <StatusIcon className="w-3 h-3" /> {status.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{booking.vehicle}</h3>
                  <div className="flex items-center gap-4 text-sm text-[#a0a0a0] flex-wrap">
                    <span className="flex items-center gap-1"><CategoryIcon className="w-4 h-4" /> {booking.serviceType.replace("_", " ")}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(booking.startDate).toLocaleDateString()} — {new Date(booking.endDate).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {booking.pickupLocation}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xl font-bold text-[#d4af37]">${booking.amount.toLocaleString()}</p>
                    <p className="text-xs text-[#666]">{booking.client}</p>
                  </div>
                  <div className="flex gap-2">
                    {booking.status === "PENDING" && (
                      <>
                        <button className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20 transition-colors">
                          Approve
                        </button>
                        <button className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/20 transition-colors">
                          Reject
                        </button>
                      </>
                    )}
                    {booking.status === "ACTIVE" && (
                      <button className="px-4 py-2 bg-amber-500/10 text-amber-400 rounded-lg text-sm font-medium hover:bg-amber-500/20 transition-colors">
                        <AlertTriangle className="w-4 h-4 inline mr-1" /> Kill Engine
                      </button>
                    )}
                    <button className="p-2 bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a]">
                      <MessageSquare className="w-4 h-4 text-[#a0a0a0]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}