"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, DollarSign, Calendar, Star } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";

interface AnalyticsResponse {
  kpis: {
    totalRevenue: number;
    platformFees: number;
    totalBookings: number;
    activeUsers: number;
    avgRating: string;
  };
  categoryDistribution: { name: string; count: number; value: number }[];
  disputeTrends: { month: string; disputes: number }[];
}

const PIE_COLORS = ["#d4af37", "#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444"];

export default function AnalyticsPage() {
  const router = useRouter();
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analytics", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json?.kpis) setData(json);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const kpis = [
    {
      label: "Total Volume",
      value: `$${(data?.kpis.totalRevenue ?? 0).toLocaleString()}`,
      icon: DollarSign,
    },
    {
      label: "Total Bookings",
      value: (data?.kpis.totalBookings ?? 0).toLocaleString(),
      icon: Calendar,
    },
    {
      label: "Active Users",
      value: (data?.kpis.activeUsers ?? 0).toLocaleString(),
      icon: Users,
    },
    {
      label: "Avg Rating",
      value: data?.kpis.avgRating ?? "0.0",
      icon: Star,
    },
  ];

  const categoryData = (data?.categoryDistribution ?? []).map((item, idx) => ({
    ...item,
    color: PIE_COLORS[idx % PIE_COLORS.length],
  }));

  const volumeSeries = [
    {
      label: "Current",
      revenue: data?.kpis.totalRevenue ?? 0,
      fees: data?.kpis.platformFees ?? 0,
      bookings: data?.kpis.totalBookings ?? 0,
      users: data?.kpis.activeUsers ?? 0,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Platform Analytics</h1>
        <p className="text-[#a0a0a0]">Deep insights into platform performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((stat, i) => {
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Volume & Platform Fees</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={volumeSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="label" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }} />
              <Area type="monotone" dataKey="revenue" stroke="#d4af37" fill="#d4af37" fillOpacity={0.25} />
              <Area type="monotone" dataKey="fees" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Bookings vs Active Users</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={volumeSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="label" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }} />
              <Bar dataKey="bookings" fill="#d4af37" radius={[4, 4, 0, 0]} />
              <Bar dataKey="users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Category Distribution & Dispute Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Vehicle Categories</h3>
          {categoryData.length === 0 ? (
            <p className="text-sm text-[#666] py-12 text-center">No vehicles listed yet.</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[#a0a0a0]">{item.name}</span>
                    </div>
                    <span className="text-white font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Dispute Trends</h3>
          {(data?.disputeTrends ?? []).length === 0 ? (
            <p className="text-sm text-[#666] py-12 text-center">No disputes recorded yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={data!.disputeTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="month" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }} />
                <Line type="monotone" dataKey="disputes" stroke="#ef4444" strokeWidth={2} dot={{ fill: "#ef4444" }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>
    </div>
  );
}