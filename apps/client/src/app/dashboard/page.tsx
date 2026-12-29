"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Calendar, Wallet, Star, Car, Shield, Heart } from "lucide-react";

interface DashboardUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  status: string;
  wallet: { balance: number; currency: string } | null;
}

const quickActions = [
  { label: "Browse Fleet", href: "/vehicles", icon: Car, color: "bg-[#d4af37] text-[#0a0a0a]" },
  { label: "My Bookings", href: "/bookings", icon: Calendar, color: "bg-emerald-500/10 text-emerald-400" },
  { label: "Wallet", href: "/wallet", icon: Wallet, color: "bg-blue-500/10 text-blue-400" },
  { label: "Support", href: "/support", icon: Shield, color: "bg-violet-500/10 text-violet-400" },
];

export default function ClientDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<DashboardUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[#a0a0a0]">
        Loading your account...
      </div>
    );
  }

  if (!user) return null;

  const walletBalance = Number(user.wallet?.balance ?? 0);
  const currency = user.wallet?.currency ?? "USD";

  const stats = [
    { label: "Wallet Balance", value: `${currency} ${walletBalance.toLocaleString()}`, change: "Live", icon: Wallet, color: "text-[#d4af37]" },
    { label: "Active Bookings", value: "0", change: "None active", icon: Calendar, color: "text-emerald-400" },
    { label: "Favorites", value: "0", change: "Browse fleet", icon: Heart, color: "text-red-400" },
    { label: "Loyalty Points", value: "0", change: "Member", icon: Star, color: "text-amber-400" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20 pt-24">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-[#d4af37] to-[#f4e4ba] bg-clip-text text-transparent">
                {user.firstName}
              </span>
            </h1>
            <p className="text-[#a0a0a0]">{user.email}</p>
          </div>
          <div className="flex items-center gap-3 bg-[#111111]/80 border border-[#2a2a2a] rounded-2xl px-5 py-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center">
              <Wallet className="w-5 h-5 text-[#0a0a0a]" />
            </div>
            <div>
              <p className="text-xs text-[#666]">Wallet Balance</p>
              <p className="text-lg font-bold text-white">
                {currency} {walletBalance.toLocaleString()}
              </p>
            </div>
            <Link
              href="/wallet"
              className="ml-2 px-3 py-1.5 text-xs font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-lg hover:bg-[#f4e4ba] transition-colors"
            >
              Top Up
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#111111]/80 border border-[#2a2a2a] rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
                    <Icon className={cn("w-5 h-5", stat.color)} />
                  </div>
                  <span className="text-xs text-[#666]">{stat.change}</span>
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-[#a0a0a0]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-center gap-3 p-5 bg-[#111111]/80 border border-[#2a2a2a] rounded-2xl hover:border-[#d4af37]/30 transition-all group text-center"
              >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", action.color)}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-[#a0a0a0] group-hover:text-white transition-colors">
                  {action.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="text-center py-12 bg-[#111111]/80 border border-[#2a2a2a] rounded-2xl">
          <Car className="w-10 h-10 text-[#2a2a2a] mx-auto mb-3" />
          <p className="text-[#a0a0a0] mb-4">No upcoming trips yet</p>
          <Link
            href="/vehicles"
            className="px-5 py-2.5 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
          >
            Browse Fleet
          </Link>
        </div>
      </div>
    </div>
  );
}