"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, Users, Car, DollarSign, Star, Calendar,
  MapPin, ArrowUpRight, ArrowDownRight
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import { cn } from "@/lib/utils";

const monthlyData = [
  { month: "Jan", revenue: 12000, bookings: 8, newClients: 5 },
  { month: "Feb", revenue: 15000, bookings: 12, newClients: 8 },
  { month: "Mar", revenue: 18000, bookings: 15, newClients: 10 },
  { month: "Apr", revenue: 14000, bookings: 10, newClients: 6 },
  { month: "May", revenue: 22000, bookings: 18, newClients: 12 },
  { month: "Jun", revenue: 25000, bookings: 22, newClients: 15 },
];

const vehiclePerformance = [
  { name: "Rolls-Royce Phantom", bookings: 47, revenue: 56400, rating: 4.9 },
  { name: "Lamborghini Huracán", bookings: 32, revenue: 30400, rating: 4.8 },
  { name: "Ferretti 780", bookings: 12, revenue: 42000, rating: 5.0 },
  { name: "Gulfstream G650", bookings: 8, revenue: 120000, rating: 5.0 },
  { name: "Airbus H160", bookings: 6, revenue: 51000, rating: 5.0 },
];

const clientSourceData = [
  { name: "Direct", value: 45, color: "#d4af37" },
  { name: "Referral", value: 25, color: "#3b82f6" },
  { name: "Social", value: 20, color: "#8b5cf6" },
  { name: "Ads", value: 10, color: "#10b981" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
        <p className="text-[#a0a0a0]">Deep insights into your fleet performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue (YTD)", value: "$106,000", change: "+24%", trend: "up", icon: DollarSign },
          { label: "Total Bookings", value: "85", change: "+18%", trend: "up", icon: Calendar },
          { label: "Avg Booking Value", value: "$1,247", change: "+5%", trend: "up", icon: TrendingUp },
          { label: "Client Retention", value: "68%", change: "+12%", trend: "up", icon: Users },
        ].map((stat, i) => {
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
                <span className={cn("flex items-center gap-1 text-xs font-medium", stat.trend === "up" ? "text-emerald-400" : "text-red-400")}>
                  {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-[#a0a0a0]">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue & Bookings Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#d4af37" fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Bookings vs New Clients</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }} />
              <Bar dataKey="bookings" fill="#d4af37" radius={[4, 4, 0, 0]} />
              <Bar dataKey="newClients" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Vehicle Performance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Vehicle Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="pb-3 font-medium">Vehicle</th>
                <th className="pb-3 font-medium">Bookings</th>
                <th className="pb-3 font-medium">Revenue</th>
                <th className="pb-3 font-medium">Rating</th>
                <th className="pb-3 font-medium">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {vehiclePerformance.map((vehicle) => (
                <tr key={vehicle.name} className="group">
                  <td className="py-4 text-sm text-white font-medium">{vehicle.name}</td>
                  <td className="py-4 text-sm text-[#a0a0a0]">{vehicle.bookings}</td>
                  <td className="py-4 text-sm text-[#d4af37] font-medium">${vehicle.revenue.toLocaleString()}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" />
                      <span className="text-sm text-white">{vehicle.rating}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="w-full h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#d4af37] rounded-full"
                        style={{ width: `${(vehicle.revenue / 120000) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Client Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Client Sources</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={clientSourceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
              >
                {clientSourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {clientSourceData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[#a0a0a0]">{item.name}</span>
                </div>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Top Locations</h3>
          <div className="space-y-4">
            {[
              { location: "Dubai, UAE", bookings: 45, revenue: 68000, growth: "+15%" },
              { location: "Monaco", bookings: 18, revenue: 52000, growth: "+22%" },
              { location: "London, UK", bookings: 12, revenue: 48000, growth: "+8%" },
              { location: "New York, USA", bookings: 8, revenue: 32000, growth: "+30%" },
              { location: "Los Angeles, USA", bookings: 6, revenue: 18000, growth: "+12%" },
            ].map((loc, i) => (
              <div key={loc.location} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-sm text-[#d4af37] font-bold">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white font-medium flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#a0a0a0]" /> {loc.location}
                    </span>
                    <span className="text-xs text-emerald-400">{loc.growth}</span>
                  </div>
                  <div className="w-full h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                    <div className="h-full bg-[#d4af37] rounded-full" style={{ width: `${(loc.bookings / 45) * 100}%` }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white font-medium">{loc.bookings} bookings</p>
                  <p className="text-xs text-[#666]">${loc.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}