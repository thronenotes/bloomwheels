"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, ArrowDownLeft, ArrowUpRight, CreditCard, Shield,
  TrendingDown, AlertCircle, Search, Filter, Download
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All" },
  { value: "deposits", label: "Deposits" },
  { value: "payments", label: "Payments" },
  { value: "refunds", label: "Refunds" },
  { value: "fees", label: "Platform Fees" },
];

const mockTransactions = [
  { id: "TXN-001", type: "DEPOSIT", amount: 5000, user: "James Wilson", description: "Wallet deposit via Stripe", status: "COMPLETED", createdAt: "2024-07-20T10:00:00Z" },
  { id: "TXN-002", type: "BOOKING_PAYMENT", amount: -8500, user: "James Wilson", description: "Booking BW-2024-0089", status: "COMPLETED", createdAt: "2024-07-20T10:05:00Z" },
  { id: "TXN-003", type: "PLATFORM_FEE", amount: 1275, user: "Prestige Motors", description: "Platform fee from BW-2024-0089", status: "COMPLETED", createdAt: "2024-07-20T10:05:00Z" },
  { id: "TXN-004", type: "BOOKING_REFUND", amount: 5000, user: "James Wilson", description: "Security deposit refund", status: "COMPLETED", createdAt: "2024-07-22T09:00:00Z" },
  { id: "TXN-005", type: "WITHDRAWAL", amount: -15000, user: "Prestige Motors", description: "Payout to bank account", status: "PENDING", createdAt: "2024-07-21T08:00:00Z" },
];

const typeConfig: Record<string, { label: string; color: string; icon: any }> = {
  DEPOSIT: { label: "Deposit", color: "text-emerald-400", icon: ArrowDownLeft },
  WITHDRAWAL: { label: "Withdrawal", color: "text-red-400", icon: ArrowUpRight },
  BOOKING_PAYMENT: { label: "Payment", color: "text-amber-400", icon: CreditCard },
  BOOKING_REFUND: { label: "Refund", color: "text-blue-400", icon: ArrowDownLeft },
  PLATFORM_FEE: { label: "Platform Fee", color: "text-purple-400", icon: TrendingDown },
  SECURITY_DEPOSIT_HOLD: { label: "Deposit Hold", color: "text-orange-400", icon: Shield },
  LATE_FEE: { label: "Late Fee", color: "text-red-400", icon: AlertCircle },
};

export default function TransactionsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = activeTab === "all"
    ? mockTransactions
    : mockTransactions.filter(t => t.type.toLowerCase().includes(activeTab.slice(0, -1)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Transactions</h1>
          <p className="text-[#a0a0a0]">Monitor all financial transactions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded-xl hover:bg-white/5 transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Volume", value: "$4.2M", color: "text-white" },
          { label: "Deposits", value: "$2.1M", color: "text-emerald-400" },
          { label: "Platform Fees", value: "$380K", color: "text-purple-400" },
          { label: "Pending", value: "$45K", color: "text-amber-400" },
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
            placeholder="Search transactions..."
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

      {/* Transactions Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="p-4 font-medium">Transaction ID</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">User</th>
                <th className="p-4 font-medium">Description</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {filtered.map((tx) => {
                const config = typeConfig[tx.type] || typeConfig.DEPOSIT;
                const Icon = config.icon;
                return (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 text-sm font-mono text-[#d4af37]">{tx.id}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Icon className={cn("w-4 h-4", config.color)} />
                        <span className={cn("text-sm", config.color)}>{config.label}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-white">{tx.user}</td>
                    <td className="p-4 text-sm text-[#a0a0a0]">{tx.description}</td>
                    <td className={cn("p-4 text-sm font-medium", tx.amount > 0 ? "text-emerald-400" : "text-amber-400")}>
                      {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span className={cn(
                        "px-2 py-1 text-xs font-medium rounded-full",
                        tx.status === "COMPLETED" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                      )}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-[#a0a0a0]">{new Date(tx.createdAt).toLocaleDateString()}</td>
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