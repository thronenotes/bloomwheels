"use client";

import { motion } from "framer-motion";
import {
  Users, Car, Calendar, DollarSign, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Clock, Star
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from "recharts";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total Users", value: "1,247", change: "+89", trend: "up", icon: Users },
  { label: "Total Vehicles", value: "342", change: "+23", trend: "up", icon: Car },
  { label: "Active Bookings", value: "156", change: "+12", trend: "up", icon: Calendar },
  { label: "Total Revenue", value: "$2.4M", change: "+18.2%", trend: "up", icon: DollarSign },
];

const revenueData = [
  { month: "Jan", revenue: 180000, bookings: 45 },
  { month: "Feb", revenue: 220000, bookings: 58 },
  { month: "Mar", revenue: 280000, bookings: 72 },
  { month: "Apr", revenue: 250000, bookings: 65 },
  { month: "May", revenue: 350000, bookings: 89 },
  { month: "Jun", revenue: 420000, bookings: 102 },
];

const userTypeData = [
  { name: "Clients", value: 1047, color: "#d4af37" },
  { name: "Pro Hosts", value: 156, color: "#3b82f6" },
  { name: "Admins", value: 8, color: "#ef4444" },
  { name: "Pending KYC", value: 36, color: "#f59e0b" },
];

const recentActivity = [
  { type: "BOOKING", desc: "New booking: Rolls-Royce Phantom by James Wilson", time: "2 min ago", icon: Calendar, color: "emerald" },
  { type: "USER", desc: "New Pro registration: Ocean Elite Yachts", time: "15 min ago", icon: Users, color: "blue" },
  { type: "DISPUTE", desc: "Dispute opened: BW-2024-0084 - Engine kill triggered", time: "1 hour ago", icon: AlertTriangle, color: "red" },
  { type: "KYC", desc: "KYC approved: Prestige Motors", time: "2 hours ago", icon: CheckCircle, color: "emerald" },
  { type: "PAYMENT", desc: "Payout processed: $15,000 to Prestige Motors", time: "3 hours ago", icon: DollarSign, color: "gold" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
        <p className="text-[#a0a0a0]">Platform overview and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#d4af37]" />
                </div>
                <span className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  stat.trend === "up" ? "text-emerald-400" : "text-red-400"
                )}>
                  {stat.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-[#a0a0a0]">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                labelStyle={{ color: "#fff" }}
                itemStyle={{ color: "#d4af37" }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#d4af37" fillOpacity={1} fill="url(#revenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">User Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={userTypeData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
              >
                {userTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                itemStyle={{ color: "#fff" }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {userTypeData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[#a0a0a0]">{item.name}</span>
                </div>
                <span className="text-white font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, i) => {
            const Icon = activity.icon;
            return (
              <div key={i} className="flex items-center gap-4 p-3 bg-[#1a1a1a]/50 rounded-xl">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  `bg-${activity.color}-500/10`
                )}>
                  <Icon className={cn("w-5 h-5", `text-${activity.color}-400`)} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">{activity.desc}</p>
                  <p className="text-xs text-[#666]">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}