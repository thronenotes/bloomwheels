// apps/admin/src/app/bookings/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Car, Anchor, Plane, Wind } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "issues", label: "Issues" },
];

const categoryIcons: Record<string, any> = {
  CAR: Car,
  BOAT: Anchor,
  YACHT: Anchor,
  AIRCRAFT: Plane,
  HELICOPTER: Wind,
};

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  PENDING: { label: "Pending", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  CONFIRMED: { label: "Confirmed", color: "text-blue-400", bgColor: "bg-blue-500/10" },
  ACTIVE: { label: "Active", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  COMPLETED: { label: "Completed", color: "text-green-400", bgColor: "bg-green-500/10" },
  CANCELLED: { label: "Cancelled", color: "text-red-400", bgColor: "bg-red-500/10" },
  ENGINE_KILLED: { label: "Engine Killed", color: "text-red-400", bgColor: "bg-red-500/10" },
  OVERDUE: { label: "Overdue", color: "text-red-400", bgColor: "bg-red-500/10" },
};

interface AdminBooking {
  id: string;
  bookingNumber: string;
  vehicle: string;
  category: string;
  client: string;
  pro: string;
  startDate: string;
  endDate: string;
  amount: number;
  status: string;
}

export default function BookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/bookings", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.bookings) setBookings(data.bookings);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const filtered = bookings.filter((b) => {
    if (activeTab === "issues") {
      if (b.status !== "ENGINE_KILLED" && b.status !== "OVERDUE" && b.status !== "DISPUTED") return false;
    } else if (activeTab !== "all" && b.status.toLowerCase() !== activeTab) {
      return false;
    }
    if (
      search &&
      !b.bookingNumber.toLowerCase().includes(search.toLowerCase()) &&
      !b.vehicle.toLowerCase().includes(search.toLowerCase()) &&
      !b.client.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Bookings</h1>
        <p className="text-[#a0a0a0]">Monitor all platform bookings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total", value: bookings.length.toString(), color: "text-white" },
          { label: "Active", value: bookings.filter((b) => b.status === "ACTIVE").length.toString(), color: "text-emerald-400" },
          { label: "Pending", value: bookings.filter((b) => b.status === "PENDING").length.toString(), color: "text-amber-400" },
          { label: "Completed", value: bookings.filter((b) => b.status === "COMPLETED").length.toString(), color: "text-green-400" },
          { label: "Issues", value: bookings.filter((b) => b.status === "OVERDUE" || b.status === "ENGINE_KILLED").length.toString(), color: "text-red-400" },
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

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666]" />
          <input
            type="text"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
          />
        </div>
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
      </div>

      {/* Bookings Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="p-4 font-medium">Booking ID</th>
                <th className="p-4 font-medium">Vehicle</th>
                <th className="p-4 font-medium">Client</th>
                <th className="p-4 font-medium">Host</th>
                <th className="p-4 font-medium">Dates</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-sm text-[#666]">Loading bookings...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-sm text-[#666]">No bookings found.</td>
                </tr>
              ) : (
                filtered.map((booking) => {
                  const status = statusConfig[booking.status] || statusConfig.PENDING;
                  const CategoryIcon = categoryIcons[booking.category] || Car;
                  return (
                    <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-sm font-mono text-[#d4af37]">{booking.bookingNumber}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <CategoryIcon className="w-4 h-4 text-[#a0a0a0]" />
                          <span className="text-sm text-white">{booking.vehicle}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-white">{booking.client}</td>
                      <td className="p-4 text-sm text-[#a0a0a0]">{booking.pro}</td>
                      <td className="p-4 text-sm text-[#a0a0a0]">
                        {new Date(booking.startDate).toLocaleDateString()} — {new Date(booking.endDate).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-sm text-white font-medium">${booking.amount.toLocaleString()}</td>
                      <td className="p-4">
                        <span className={cn("px-2 py-1 text-xs font-medium rounded-full", status.bgColor, status.color)}>
                          {status.label}
                        </span>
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