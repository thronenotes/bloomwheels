// apps/admin/src/app/transactions/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowDownLeft, ArrowUpRight, CreditCard, Shield,
  TrendingDown, AlertCircle, Search, Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All" },
  { value: "payments", label: "Payments" },
  { value: "withdrawals", label: "Payouts" },
  { value: "fees", label: "Platform Fees" },
];

const typeConfig: Record<string, { label: string; color: string; icon: any }> = {
  DEPOSIT: { label: "Deposit", color: "text-emerald-400", icon: ArrowDownLeft },
  WITHDRAWAL: { label: "Payout", color: "text-red-400", icon: ArrowUpRight },
  BOOKING_PAYMENT: { label: "Payment", color: "text-amber-400", icon: CreditCard },
  BOOKING_REFUND: { label: "Refund", color: "text-blue-400", icon: ArrowDownLeft },
  PLATFORM_FEE: { label: "Platform Fee", color: "text-purple-400", icon: TrendingDown },
  SECURITY_DEPOSIT_HOLD: { label: "Deposit Hold", color: "text-orange-400", icon: Shield },
  LATE_FEE: { label: "Late Fee", color: "text-red-400", icon: AlertCircle },
};

interface TransactionItem {
  id: string;
  type: string;
  amount: number;
  user: string;
  description: string;
  status: string;
  createdAt: string;
}

export default function TransactionsPage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [summary, setSummary] = useState({ totalVolume: 0, platformFees: 0, pendingPayouts: 0, totalCount: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/transactions", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.transactions) {
          setTransactions(data.transactions);
          if (data.summary) setSummary(data.summary);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  const filtered = transactions.filter((t) => {
    if (activeTab === "payments" && t.type !== "BOOKING_PAYMENT") return false;
    if (activeTab === "withdrawals" && t.type !== "WITHDRAWAL") return false;
    if (activeTab === "fees" && t.type !== "PLATFORM_FEE") return false;
    if (
      search &&
      !t.id.toLowerCase().includes(search.toLowerCase()) &&
      !t.user.toLowerCase().includes(search.toLowerCase()) &&
      !t.description.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const exportCsv = () => {
    const header = "id,type,user,description,amount,status,date\n";
    const rows = filtered
      .map((t) =>
        [t.id, t.type, t.user, t.description, t.amount, t.status, t.createdAt]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Transactions</h1>
          <p className="text-[#a0a0a0]">Monitor all financial transactions</p>
        </div>
        <button
          onClick={exportCsv}
          className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded-xl hover:bg-white/5 transition-colors"
        >
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Volume", value: `$${summary.totalVolume.toLocaleString()}`, color: "text-white" },
          { label: "Transactions", value: summary.totalCount.toString(), color: "text-emerald-400" },
          { label: "Platform Fees", value: `$${summary.platformFees.toLocaleString()}`, color: "text-purple-400" },
          { label: "Pending Payouts", value: `$${summary.pendingPayouts.toLocaleString()}`, color: "text-amber-400" },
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
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-sm text-[#666]">Loading transactions...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-sm text-[#666]">No transactions found.</td>
                </tr>
              ) : (
                filtered.map((tx) => {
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
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}