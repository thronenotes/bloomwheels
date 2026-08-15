"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  DollarSign, TrendingUp, TrendingDown, Wallet, ArrowUpRight,
  Download, Calendar
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";

const earningsData = [
  { month: "Jan", earnings: 12000, bookings: 8 },
  { month: "Feb", earnings: 15000, bookings: 12 },
  { month: "Mar", earnings: 18000, bookings: 15 },
  { month: "Apr", earnings: 14000, bookings: 10 },
  { month: "May", earnings: 22000, bookings: 18 },
  { month: "Jun", earnings: 25000, bookings: 22 },
];

const recentPayouts = [
  { id: "PO-001", amount: 15000, method: "Bank Transfer", status: "COMPLETED", date: "2024-06-30" },
  { id: "PO-002", amount: 22000, method: "Bank Transfer", status: "COMPLETED", date: "2024-05-31" },
  { id: "PO-003", amount: 14000, method: "Bank Transfer", status: "COMPLETED", date: "2024-04-30" },
];

export default function EarningsPage() {
  const totalEarnings = earningsData.reduce((sum, d) => sum + d.earnings, 0);
  const totalBookings = earningsData.reduce((sum, d) => sum + d.bookings, 0);
  const platformFees = totalEarnings * 0.15;
  const netEarnings = totalEarnings - platformFees;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Earnings</h1>
          <p className="text-[#a0a0a0]">Track your revenue and payouts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded-xl hover:bg-white/5 transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Earnings", value: `$${totalEarnings.toLocaleString()}`, icon: DollarSign, color: "text-[#d4af37]" },
          { label: "Net Earnings", value: `$${netEarnings.toLocaleString()}`, icon: Wallet, color: "text-emerald-400" },
          { label: "Platform Fees", value: `$${platformFees.toLocaleString()}`, icon: TrendingDown, color: "text-red-400" },
          { label: "Total Bookings", value: totalBookings.toString(), icon: Calendar, color: "text-blue-400" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center mb-4">
                <Icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-[#a0a0a0]">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Monthly Earnings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={earningsData}>
              <defs>
                <linearGradient id="earningsPro" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, "Earnings"]}
              />
              <Area type="monotone" dataKey="earnings" stroke="#d4af37" fill="url(#earningsPro)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Bookings vs Earnings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
              />
              <Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="earnings" fill="#d4af37" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Payout History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Payout History</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="pb-3 font-medium">Payout ID</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {recentPayouts.map((payout) => (
                <tr key={payout.id}>
                  <td className="py-4 text-sm text-[#d4af37] font-mono">{payout.id}</td>
                  <td className="py-4 text-sm text-white font-medium">${payout.amount.toLocaleString()}</td>
                  <td className="py-4 text-sm text-[#a0a0a0]">{payout.method}</td>
                  <td className="py-4 text-sm text-[#a0a0a0]">{payout.date}</td>
                  <td className="py-4">
                    <span className="px-2 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full">
                      {payout.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}