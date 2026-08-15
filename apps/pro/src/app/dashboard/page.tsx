"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Car, Calendar, DollarSign, Star, TrendingUp, TrendingDown,
  Users, Clock, AlertTriangle, CheckCircle, ArrowUpRight
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const stats = [
  { label: "Total Vehicles", value: "24", change: "+3", trend: "up", icon: Car },
  { label: "Active Bookings", value: "8", change: "+2", trend: "up", icon: Calendar },
  { label: "Total Earnings", value: "$142,500", change: "+12.5%", trend: "up", icon: DollarSign },
  { label: "Avg Rating", value: "4.9", change: "+0.2", trend: "up", icon: Star },
];

const earningsData = [
  { month: "Jan", earnings: 12000 },
  { month: "Feb", earnings: 15000 },
  { month: "Mar", earnings: 18000 },
  { month: "Apr", earnings: 14000 },
  { month: "May", earnings: 22000 },
  { month: "Jun", earnings: 25000 },
];

const vehicleTypeData = [
  { name: "Luxury Cars", value: 12, color: "#d4af37" },
  { name: "Yachts", value: 4, color: "#3b82f6" },
  { name: "Jets", value: 2, color: "#8b5cf6" },
  { name: "Helicopters", value: 3, color: "#10b981" },
  { name: "RVs", value: 3, color: "#f59e0b" },
];

const recentBookings = [
  { id: "BW-2024-0089", vehicle: "Rolls-Royce Phantom", client: "James Wilson", dates: "Jul 20-25", amount: 8500, status: "ACTIVE" },
  { id: "BW-2024-0088", vehicle: "Lamborghini Huracán", client: "Sarah Chen", dates: "Jul 22-24", amount: 2850, status: "CONFIRMED" },
  { id: "BW-2024-0087", vehicle: "Ferretti 780", client: "Mohammed Al-Rashid", dates: "Jul 18-21", amount: 10500, status: "COMPLETED" },
  { id: "BW-2024-0086", vehicle: "Bugatti Chiron", client: "Emma Thompson", dates: "Jul 15-17", amount: 10500, status: "COMPLETED" },
];

export default function ProDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-[#a0a0a0]">Welcome back, Prestige Motors</p>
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
              className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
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
        {/* Earnings Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Earnings Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={earningsData}>
              <defs>
                <linearGradient id="earnings" x1="0" y1="0" x2="0" y2="1">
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
                formatter={(value: number) => [`$${value.toLocaleString()}`, "Earnings"]}
              />
              <Area type="monotone" dataKey="earnings" stroke="#d4af37" fillOpacity={1} fill="url(#earnings)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Vehicle Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Fleet Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={vehicleTypeData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {vehicleTypeData.map((entry, index) => (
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
            {vehicleTypeData.map((item) => (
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

      {/* Recent Bookings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Recent Bookings</h3>
          <button className="text-sm text-[#d4af37] hover:text-[#f4e4ba]">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="pb-3 font-medium">Booking ID</th>
                <th className="pb-3 font-medium">Vehicle</th>
                <th className="pb-3 font-medium">Client</th>
                <th className="pb-3 font-medium">Dates</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="group">
                  <td className="py-4 text-sm text-[#d4af37] font-mono">{booking.id}</td>
                  <td className="py-4 text-sm text-white">{booking.vehicle}</td>
                  <td className="py-4 text-sm text-[#a0a0a0]">{booking.client}</td>
                  <td className="py-4 text-sm text-[#a0a0a0]">{booking.dates}</td>
                  <td className="py-4 text-sm text-white font-medium">${booking.amount.toLocaleString()}</td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-1 text-xs font-medium rounded-full",
                      booking.status === "ACTIVE" ? "bg-emerald-500/10 text-emerald-400" :
                      booking.status === "CONFIRMED" ? "bg-blue-500/10 text-blue-400" :
                      "bg-[#1a1a1a] text-[#a0a0a0]"
                    )}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <button className="text-sm text-[#d4af37] hover:text-[#f4e4ba] opacity-0 group-hover:opacity-100 transition-opacity">
                      Details <ArrowUpRight className="w-3 h-3 inline" />
                    </button>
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