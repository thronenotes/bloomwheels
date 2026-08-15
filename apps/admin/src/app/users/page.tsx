"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, Search, Filter, Shield, CheckCircle, XCircle,
  Clock, Mail, Phone, Crown, Car, MoreVertical, Ban
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "all", label: "All Users" },
  { value: "clients", label: "Clients" },
  { value: "pros", label: "Pro Hosts" },
  { value: "pending", label: "Pending KYC" },
  { value: "suspended", label: "Suspended" },
];

const mockUsers = [
  { id: "u1", firstName: "James", lastName: "Wilson", email: "james@example.com", phone: "+1-555-0123", role: "CLIENT", status: "ACTIVE", kycStatus: "VERIFIED", joinedAt: "2024-01-15", bookings: 12, totalSpent: 45000 },
  { id: "u2", firstName: "Sarah", lastName: "Chen", email: "sarah@example.com", phone: "+1-555-0456", role: "CLIENT", status: "ACTIVE", kycStatus: "VERIFIED", joinedAt: "2024-02-01", bookings: 8, totalSpent: 28000 },
  { id: "u3", firstName: "Prestige", lastName: "Motors", email: "prestige@example.com", phone: "+971-50-123-4567", role: "PRO", status: "ACTIVE", kycStatus: "VERIFIED", joinedAt: "2023-11-20", vehicles: 24, totalEarned: 142500 },
  { id: "u4", firstName: "Ocean", lastName: "Elite", email: "ocean@example.com", phone: "+377-98-765-4321", role: "PRO", status: "PENDING", kycStatus: "PENDING", joinedAt: "2024-07-10", vehicles: 0, totalEarned: 0 },
  { id: "u5", firstName: "Alex", lastName: "Rivera", email: "alex@example.com", phone: "+1-555-0789", role: "CLIENT", status: "SUSPENDED", kycStatus: "VERIFIED", joinedAt: "2024-01-20", bookings: 3, totalSpent: 8500 },
];

const roleConfig: Record<string, { label: string; color: string; bgColor: string; icon: any }> = {
  CLIENT: { label: "Client", color: "text-blue-400", bgColor: "bg-blue-500/10", icon: Users },
  PRO: { label: "Pro Host", color: "text-[#d4af37]", bgColor: "bg-[rgba(212,175,55,0.1)]", icon: Car },
  ADMIN: { label: "Admin", color: "text-red-400", bgColor: "bg-red-500/10", icon: Crown },
};

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  ACTIVE: { label: "Active", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  PENDING: { label: "Pending", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  SUSPENDED: { label: "Suspended", color: "text-red-400", bgColor: "bg-red-500/10" },
  BANNED: { label: "Banned", color: "text-red-400", bgColor: "bg-red-500/10" },
};

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = mockUsers.filter(u => {
    if (activeTab === "clients" && u.role !== "CLIENT") return false;
    if (activeTab === "pros" && u.role !== "PRO") return false;
    if (activeTab === "pending" && u.kycStatus !== "PENDING") return false;
    if (activeTab === "suspended" && u.status !== "SUSPENDED") return false;
    if (search && !u.email.toLowerCase().includes(search.toLowerCase()) && !u.firstName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Users</h1>
        <p className="text-[#a0a0a0]">Manage all platform users</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: "1,247", color: "text-white" },
          { label: "Clients", value: "1,047", color: "text-blue-400" },
          { label: "Pro Hosts", value: "156", color: "text-[#d4af37]" },
          { label: "Pending KYC", value: "36", color: "text-amber-400" },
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
            placeholder="Search users..."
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

      {/* Users Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-[#666] uppercase tracking-wider border-b border-[#2a2a2a]">
                <th className="p-4 font-medium">User</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">KYC</th>
                <th className="p-4 font-medium">Joined</th>
                <th className="p-4 font-medium">Activity</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {filtered.map((user) => {
                const role = roleConfig[user.role];
                const RoleIcon = role.icon;
                const status = statusConfig[user.status];
                return (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
                          {user.firstName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{user.firstName} {user.lastName}</p>
                          <p className="text-xs text-[#666]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={cn("px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1", role.bgColor, role.color)}>
                        <RoleIcon className="w-3 h-3" /> {role.label}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={cn("px-2 py-1 text-xs font-medium rounded-full", status.bgColor, status.color)}>
                        {status.label}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={cn(
                        "px-2 py-1 text-xs font-medium rounded-full",
                        user.kycStatus === "VERIFIED" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                      )}>
                        {user.kycStatus}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-[#a0a0a0]">{user.joinedAt}</td>
                    <td className="p-4">
                      <p className="text-sm text-white">
                        {user.role === "PRO" ? `$${user.totalEarned?.toLocaleString()} earned` : `$${user.totalSpent?.toLocaleString()} spent`}
                      </p>
                      <p className="text-xs text-[#666]">
                        {user.role === "PRO" ? `${user.vehicles} vehicles` : `${user.bookings} bookings`}
                      </p>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                          <Shield className="w-4 h-4 text-[#a0a0a0]" />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                          <Ban className="w-4 h-4 text-red-400" />
                        </button>
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-[#a0a0a0]" />
                        </button>
                      </div>
                    </td>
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