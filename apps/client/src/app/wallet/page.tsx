"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Wallet, ArrowUpRight, ArrowDownLeft, CreditCard, Clock,
  Shield, AlertCircle, TrendingDown, Download,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";

interface TransactionItem {
  id: string;
  type: string;
  amount: string | number;
  balanceAfter: string | number;
  description: string;
  status: string;
  createdAt: string;
}

interface WalletData {
  id: string;
  balance: string | number;
  frozen: string | number;
  currency: string;
  transactions: TransactionItem[];
}

const transactionConfig: Record<string, { label: string; color: string; icon: any }> = {
  DEPOSIT: { label: "Deposit", color: "text-emerald-400", icon: ArrowDownLeft },
  WITHDRAWAL: { label: "Withdrawal", color: "text-red-400", icon: ArrowUpRight },
  BOOKING_PAYMENT: { label: "Booking Payment", color: "text-amber-400", icon: CreditCard },
  BOOKING_REFUND: { label: "Refund", color: "text-blue-400", icon: ArrowDownLeft },
  SECURITY_DEPOSIT_HOLD: { label: "Deposit Hold", color: "text-orange-400", icon: Shield },
  SECURITY_DEPOSIT_RELEASE: { label: "Deposit Released", color: "text-emerald-400", icon: Shield },
  PLATFORM_FEE: { label: "Platform Fee", color: "text-purple-400", icon: TrendingDown },
  LATE_FEE: { label: "Late Fee", color: "text-red-400", icon: AlertCircle },
};

export default function WalletPage() {
  const router = useRouter();
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/wallet", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.wallet) setWallet(data.wallet);
      })
      .catch(() => {
        toast.error("Failed to load wallet");
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[#a0a0a0]">
        Loading wallet...
      </div>
    );
  }

  const balance = Number(wallet?.balance ?? 0);
  const heldBalance = Number(wallet?.frozen ?? 0);
  const currency = wallet?.currency ?? "USD";
  const transactions = wallet?.transactions ?? [];

  const totalDeposited = transactions
    .filter((t) => t.type === "DEPOSIT" && t.status === "COMPLETED")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalSpent = transactions
    .filter((t) => t.type === "BOOKING_PAYMENT" && t.status === "COMPLETED")
    .reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);

  const totalRefunds = transactions
    .filter((t) => t.type === "BOOKING_REFUND" && t.status === "COMPLETED")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  const getIcon = (type: string) => {
    const config = transactionConfig[type] || transactionConfig.DEPOSIT;
    const Icon = config.icon;
    return <Icon className={cn("w-5 h-5", config.color)} />;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20 pt-24">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">
          My <span className="text-gold-gradient">Wallet</span>
        </h1>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-gold rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[#f4e4ba] text-sm mb-1">Available Balance</p>
              <h2 className="text-5xl font-bold text-gold-gradient">
                ${balance.toLocaleString()}
              </h2>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs text-[#d4af37]/60">{currency} · Active</span>
                {heldBalance > 0 && (
                  <span className="text-xs text-amber-400 flex items-center gap-1">
                    <Shield className="w-3 h-3" /> ${heldBalance.toLocaleString()} held in deposits
                  </span>
                )}
              </div>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-[#d4af37]/20 flex items-center justify-center">
              <Wallet className="w-8 h-8 text-[#d4af37]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-[#0a0a0a]/30 rounded-xl">
              <p className="text-xs text-[#f4e4ba]/60 mb-1">Total Deposited</p>
              <p className="text-lg font-bold text-white">${totalDeposited.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-[#0a0a0a]/30 rounded-xl">
              <p className="text-xs text-[#f4e4ba]/60 mb-1">Total Spent</p>
              <p className="text-lg font-bold text-white">${totalSpent.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-[#0a0a0a]/30 rounded-xl">
              <p className="text-xs text-[#f4e4ba]/60 mb-1">Refunds</p>
              <p className="text-lg font-bold text-emerald-400">${totalRefunds.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowDeposit(true)}
              className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] flex items-center justify-center gap-2 transition-colors"
            >
              <ArrowDownLeft className="w-5 h-5" /> Deposit
            </button>
            <button
              onClick={() => setShowWithdraw(true)}
              className="flex-1 py-3 border border-[#d4af37]/30 text-[#d4af37] font-bold rounded-xl hover:bg-[#d4af37]/10 flex items-center justify-center gap-2 transition-colors"
            >
              <ArrowUpRight className="w-5 h-5" /> Withdraw
            </button>
          </div>
        </motion.div>

        {/* Quick Deposit Amounts */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {[500, 1000, 5000, 10000].map((amount) => (
            <button
              key={amount}
              onClick={() => {
                setDepositAmount(amount.toString());
                setShowDeposit(true);
              }}
              className="py-3 glass rounded-xl text-white font-medium hover:bg-[#d4af37]/10 hover:border-[#d4af37]/30 transition-all border border-transparent"
            >
              ${amount.toLocaleString()}
            </button>
          ))}
        </div>

        {/* Transactions */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Transaction History</h3>
            <div className="flex items-center gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:border-[#d4af37]/50"
              >
                <option value="all">All Types</option>
                <option value="DEPOSIT">Deposits</option>
                <option value="BOOKING_PAYMENT">Payments</option>
                <option value="BOOKING_REFUND">Refunds</option>
              </select>
              <button className="p-2 bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a]">
                <Download className="w-4 h-4 text-[#a0a0a0]" />
              </button>
            </div>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="text-center py-12 text-[#a0a0a0]">
              No transactions yet.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTransactions.map((tx) => {
                const amt = Number(tx.amount);
                return (
                  <div
                    key={tx.id}
                    className="flex items-center gap-4 p-4 bg-[#1a1a1a]/50 rounded-xl hover:bg-[#1a1a1a] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#141414] flex items-center justify-center">
                      {getIcon(tx.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{tx.description}</p>
                      <div className="flex items-center gap-2 text-xs text-[#666]">
                        <span>{new Date(tx.createdAt).toLocaleDateString()}</span>
                        <span>·</span>
                        <span
                          className={cn(
                            tx.status === "COMPLETED"
                              ? "text-emerald-400"
                              : tx.status === "PENDING"
                              ? "text-amber-400"
                              : "text-[#666]"
                          )}
                        >
                          {tx.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={cn("font-semibold", amt > 0 ? "text-emerald-400" : "text-amber-400")}>
                        {amt > 0 ? "+" : ""}${Math.abs(amt).toLocaleString()}
                      </p>
                      <p className="text-xs text-[#666]">
                        ${Number(tx.balanceAfter).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Deposit Modal */}
      {showDeposit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Deposit Funds</h2>
            <p className="text-[#a0a0a0] text-sm mb-6">Add money to your wallet to book luxury vehicles</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Amount ({currency})</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37] font-bold text-lg">$</span>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white text-lg font-semibold focus:outline-none focus:border-[#d4af37]/50"
                    placeholder="0.00"
                  />
                </div>
                <p className="text-xs text-[#666] mt-1">Min: $100 · Max: $50,000</p>
              </div>
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <p className="text-xs text-emerald-400 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Deposits are processed securely.
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeposit(false)}
                className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => toast("Connect your Stripe/Paystack deposit API route to enable live top-ups.")}
                className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba]"
              >
                Deposit ${depositAmount || "0"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Withdraw Funds</h2>
            <p className="text-[#a0a0a0] text-sm mb-6">Transfer money from your wallet</p>
            <div className="space-y-4">
              <div className="p-4 bg-[#1a1a1a] rounded-xl">
                <p className="text-xs text-[#666] mb-1">Available for withdrawal</p>
                <p className="text-2xl font-bold text-white">${balance.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                <p className="text-xs text-amber-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Withdrawals processed within 1-3 business days
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowWithdraw(false)}
                className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => toast("Connect your withdrawal API route to enable payouts.")}
                className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba]"
              >
                Request Withdrawal
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}