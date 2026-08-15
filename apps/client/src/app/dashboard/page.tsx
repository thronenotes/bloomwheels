"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Calendar, Wallet, Star, Car, Clock, MapPin, ChevronRight,
  Heart, TrendingUp, AlertTriangle, Shield, Zap, RotateCcw
} from "lucide-react";

/* ─────────────── Mock Data ─────────────── */
const stats = [
  { label: "Total Spent", value: "$24,850", change: "+15%", icon: Wallet, color: "text-[#d4af37]" },
  { label: "Active Bookings", value: "2", change: "1 ending soon", icon: Calendar, color: "text-emerald-400" },
  { label: "Favorites", value: "8", change: "3 available now", icon: Heart, color: "text-red-400" },
  { label: "Loyalty Points", value: "2,450", change: "Gold Tier", icon: Star, color: "text-amber-400" },
];

const upcomingTrips = [
  {
    id: "bw-101",
    vehicle: "Rolls-Royce Phantom",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800",
    startDate: "2024-08-15T09:00:00Z",
    endDate: "2024-08-18T18:00:00Z",
    pickupLocation: "Downtown Dubai, UAE",
    status: "CONFIRMED",
    totalAmount: 3600,
    serviceType: "WITH_DRIVER",
  },
  {
    id: "bw-102",
    vehicle: "Ferretti 780 Yacht",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800",
    startDate: "2024-09-10T10:00:00Z",
    endDate: "2024-09-12T18:00:00Z",
    pickupLocation: "Monaco Marina",
    status: "CONFIRMED",
    totalAmount: 10500,
    serviceType: "WITH_CAPTAIN",
  },
];

const recentActivity = [
  { id: 1, type: "booking", message: "Booking confirmed for Rolls-Royce Phantom", date: "2 hours ago", icon: Calendar },
  { id: 2, type: "payment", message: "Wallet topped up — $5,000", date: "1 day ago", icon: Wallet },
  { id: 3, type: "review", message: "You rated Gulfstream G650 5 stars", date: "3 days ago", icon: Star },
  { id: 4, type: "alert", message: "Your Lamborghini booking ends in 4 hours", date: "5 days ago", icon: AlertTriangle },
];

const quickActions = [
  { label: "Browse Fleet", href: "/vehicles", icon: Car, color: "bg-[#d4af37] text-[#0a0a0a]" },
  { label: "My Bookings", href: "/bookings", icon: Calendar, color: "bg-emerald-500/10 text-emerald-400" },
  { label: "Wallet", href: "/wallet", icon: Wallet, color: "bg-blue-500/10 text-blue-400" },
  { label: "Support", href: "/support", icon: Shield, color: "bg-violet-500/10 text-violet-400" },
];

/* ─────────────── Page ─────────────── */
export default function ClientDashboard() {
  const [walletBalance] = useState(12500);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-[#d4af37] to-[#f4e4ba] bg-clip-text text-transparent">
                James
              </span>
            </h1>
            <p className="text-[#a0a0a0]">Here&apos;s what&apos;s happening with your luxury rentals</p>
          </div>
          <div className="flex items-center gap-3 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl px-5 py-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center">
              <Wallet className="w-5 h-5 text-[#0a0a0a]" />
            </div>
            <div>
              <p className="text-xs text-[#666]">Wallet Balance</p>
              <p className="text-lg font-bold text-white">${walletBalance.toLocaleString()}</p>
            </div>
            <Link
              href="/wallet"
              className="ml-2 px-3 py-1.5 text-xs font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-lg hover:bg-[#f4e4ba] transition-colors"
            >
              Top Up
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6 hover:border-[#d4af37]/30 transition-colors"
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

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <Link
                  href={action.href}
                  className="flex flex-col items-center gap-3 p-5 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl hover:border-[#d4af37]/30 transition-all group text-center"
                >
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", action.color)}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-[#a0a0a0] group-hover:text-white transition-colors">
                    {action.label}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Trips */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Upcoming Trips</h2>
              <Link href="/bookings" className="text-sm text-[#d4af37] hover:text-[#f4e4ba] flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingTrips.map((trip, i) => (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#d4af37]/30 transition-all"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-48 h-40 sm:h-auto relative overflow-hidden shrink-0">
                      <img
                        src={trip.image}
                        alt={trip.vehicle}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="px-2 py-1 text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full">
                          {trip.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{trip.vehicle}</h3>
                        <div className="flex items-center gap-4 text-sm text-[#a0a0a0] mb-3 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(trip.startDate).toLocaleDateString()} — {new Date(trip.endDate).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {trip.pickupLocation}
                          </span>
                          <span className="flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 text-[#d4af37]" />
                            {trip.serviceType.replace(/_/g, " ")}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2a]">
                        <p className="text-[#d4af37] font-bold text-lg">
                          ${trip.totalAmount.toLocaleString()}
                        </p>
                        <Link
                          href={`/bookings/${trip.id}`}
                          className="px-4 py-2 text-sm bg-[#d4af37] text-[#0a0a0a] font-semibold rounded-xl hover:bg-[#f4e4ba] transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {upcomingTrips.length === 0 && (
                <div className="text-center py-12 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl">
                  <Car className="w-10 h-10 text-[#2a2a2a] mx-auto mb-3" />
                  <p className="text-[#a0a0a0] mb-4">No upcoming trips</p>
                  <Link
                    href="/vehicles"
                    className="px-5 py-2.5 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
                  >
                    Book a Vehicle
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity Sidebar */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
            <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-5 space-y-4">
              {recentActivity.map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                      activity.type === "alert" ? "bg-red-500/10 text-red-400" :
                      activity.type === "payment" ? "bg-emerald-500/10 text-emerald-400" :
                      activity.type === "review" ? "bg-amber-500/10 text-amber-400" :
                      "bg-blue-500/10 text-blue-400"
                    )}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white leading-snug">{activity.message}</p>
                      <p className="text-xs text-[#666] mt-0.5">{activity.date}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Loyalty Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="relative overflow-hidden rounded-2xl p-6 border border-[#d4af37]/30"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)",
              }}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-[#d4af37] fill-[#d4af37]" />
                  <span className="text-sm font-semibold text-[#d4af37]">Gold Member</span>
                </div>
                <p className="text-white font-bold text-lg mb-1">2,450 Points</p>
                <p className="text-xs text-[#a0a0a0] mb-4">550 points until Platinum</p>
                <div className="w-full h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#d4af37] to-[#f4e4ba] rounded-full" style={{ width: "82%" }} />
                </div>
              </div>
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-3xl" />
            </motion.div>

            {/* Need Help */}
            <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white mb-2">Need Help?</h3>
              <p className="text-xs text-[#a0a0a0] mb-3">
                Our concierge team is available 24/7 for any assistance with your rentals.
              </p>
              <Link
                href="/support"
                className="block w-full text-center py-2.5 text-sm font-medium border border-[#2a2a2a] text-[#a0a0a0] rounded-xl hover:bg-white/5 transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}