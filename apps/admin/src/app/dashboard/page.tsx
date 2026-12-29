"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, Car, Calendar, DollarSign, Clock } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";

interface DashboardResponse {
  stats: {
    totalUsers: number;
    totalVehicles: number;
    activeBookings: number;
    totalRevenue: number;
  };
  userDistribution: { name: string; value: number }[];
  recentActivity: { type: string; desc: string; time: string }[];
}

const PIE_COLORS = ["#d4af37", "#3b82f6", "#ef4444", "#f59e0b", "#10b981"];

export default function AdminDashboard() {
  const router = useRouter();
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json?.stats) setData(json);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const stats = [
    { label: "Total Users", value: (data?.stats.totalUsers ?? 0).toLocaleString(), icon: Users },
    { label: "Total Vehicles", value: (data?.stats.totalVehicles ?? 0).toLocaleString(), icon: Car },
    { label: "Active Bookings", value: (data?.stats.activeBookings ?? 0).toLocaleString(), icon: Calendar },
    { label: "Platform Revenue", value: `$${(data?.stats.totalRevenue ?? 0).toLocaleString()}`, icon: DollarSign },
  ];

  const userTypeData = (data?.userDistribution ?? []).map((item, idx) => ({
    ...item,
    color: PIE_COLORS[idx % PIE_COLORS.length],
  }));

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
              </div>
              <p className="text-2xl font-bold text-white">{loading ? "—" : stat.value}</p>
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
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Revenue Overview</h3>
          <div className="h-[280px] flex items-center justify-center text-sm text-[#666]">
            {loading ? (
              "Loading chart..."
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={[
                    { label: "Current", revenue: data?.stats.totalRevenue ?? 0 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                  <XAxis dataKey="label" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip
                    contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#d4af37" fill="#d4af37" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">User Distribution</h3>
          {userTypeData.length === 0 ? (
            <p className="text-sm text-[#666] py-12 text-center">No user records yet.</p>
          ) : (
            <>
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
            </>
          )}
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
        {(data?.recentActivity ?? []).length === 0 ? (
          <p className="text-sm text-[#666]">No audit log entries recorded yet.</p>
        ) : (
          <div className="space-y-4">
            {data!.recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-[#1a1a1a]/50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">{activity.desc}</p>
                  <p className="text-xs text-[#666]">{new Date(activity.time).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}