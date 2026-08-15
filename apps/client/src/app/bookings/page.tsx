"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar, Clock, Star, ChevronRight, AlertTriangle,
  CheckCircle, XCircle, RotateCcw, Key, Car, Ship,
  Plane, Anchor, Wind, Bus, Bike, Gem, Timer,
  Shield, MessageSquare, FileWarning, MapPin
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { value: "active", label: "Active", statuses: ["ACTIVE", "EXTENDED"] },
  { value: "upcoming", label: "Upcoming", statuses: ["CONFIRMED"] },
  { value: "past", label: "Past", statuses: ["COMPLETED", "CANCELLED"] },
  { value: "issues", label: "Issues", statuses: ["ENGINE_KILLED", "OVERDUE", "DISPUTED"] },
];

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Ship, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind, RV: Bus, MOTORCYCLE: Bike, SPECIALTY: Gem,
};

const statusConfig: Record<string, { label: string; color: string; icon: any; bgColor: string }> = {
  CONFIRMED: { label: "Confirmed", color: "text-blue-400", icon: CheckCircle, bgColor: "bg-blue-500/10" },
  ACTIVE: { label: "Active Now", color: "text-emerald-400", icon: Key, bgColor: "bg-emerald-500/10" },
  EXTENDED: { label: "Extended", color: "text-violet-400", icon: RotateCcw, bgColor: "bg-violet-500/10" },
  COMPLETED: { label: "Completed", color: "text-green-400", icon: Star, bgColor: "bg-green-500/10" },
  CANCELLED: { label: "Cancelled", color: "text-red-400", icon: XCircle, bgColor: "bg-red-500/10" },
  ENGINE_KILLED: { label: "Engine Disabled", color: "text-red-400", icon: AlertTriangle, bgColor: "bg-red-500/10" },
  OVERDUE: { label: "Overdue", color: "text-red-400", icon: Timer, bgColor: "bg-red-500/10" },
  DISPUTED: { label: "In Dispute", color: "text-amber-400", icon: FileWarning, bgColor: "bg-amber-500/10" },
};

const mockBookings = [
  {
    id: "bw-1",
    vehicle: {
      name: "Rolls-Royce Phantom",
      make: "Rolls-Royce",
      year: 2024,
      category: "CAR",
      images: ["https://images.unsplash.com/photo-1563720223185-11003d516935?w=800"]
    },
    status: "ACTIVE",
    startDate: "2024-01-20T09:00:00Z",
    endDate: "2024-01-25T18:00:00Z",
    originalEndDate: "2024-01-25T18:00:00Z",
    totalAmount: 8500,
    countdownStarted: false,
    timeRemaining: { days: 2, hours: 14, minutes: 32 },
    serviceType: "SELF_DRIVE",
    pickupLocation: "Downtown Dubai, UAE",
    proName: "Prestige Motors"
  },
  {
    id: "bw-2",
    vehicle: {
      name: "Ferretti 780 Yacht",
      make: "Ferretti",
      year: 2022,
      category: "YACHT",
      images: ["https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800"]
    },
    status: "CONFIRMED",
    startDate: "2024-02-01T10:00:00Z",
    endDate: "2024-02-03T18:00:00Z",
    totalAmount: 10500,
    countdownStarted: false,
    serviceType: "WITH_CAPTAIN",
    pickupLocation: "Monaco Marina",
    proName: "Ocean Elite"
  },
  {
    id: "bw-3",
    vehicle: {
      name: "Gulfstream G650",
      make: "Gulfstream",
      year: 2023,
      category: "AIRCRAFT",
      images: ["https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800"]
    },
    status: "COMPLETED",
    startDate: "2024-01-10T08:00:00Z",
    endDate: "2024-01-10T16:00:00Z",
    totalAmount: 15000,
    countdownStarted: false,
    serviceType: "WITH_PILOT",
    pickupLocation: "London Heathrow",
    proName: "SkyLux Aviation",
    rated: true
  },
  {
    id: "bw-4",
    vehicle: {
      name: "Lamborghini Huracán",
      make: "Lamborghini",
      year: 2023,
      category: "CAR",
      images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800"]
    },
    status: "ENGINE_KILLED",
    startDate: "2024-01-15T09:00:00Z",
    endDate: "2024-01-17T18:00:00Z",
    totalAmount: 2850,
    countdownStarted: true,
    killTime: "2024-01-17T20:00:00Z",
    serviceType: "SELF_DRIVE",
    pickupLocation: "Dubai, UAE",
    proName: "Exotic Rentals"
  },
];

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("active");

  const filtered = mockBookings.filter((b) =>
    tabs.find((t) => t.value === activeTab)?.statuses.includes(b.status)
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">
          My{" "}
          <span className="bg-gradient-to-r from-[#d4af37] to-[#f4e4ba] bg-clip-text text-transparent">
            Bookings
          </span>
        </h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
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

        {/* Bookings List */}
        <div className="space-y-4">
          {filtered.map((booking) => {
            const status = statusConfig[booking.status];
            const StatusIcon = status.icon;
            const CategoryIcon = categoryIcons[booking.vehicle.category] || Car;
            const isActive = ["ACTIVE", "EXTENDED"].includes(booking.status);
            const isIssue = ["ENGINE_KILLED", "OVERDUE", "DISPUTED"].includes(booking.status);

            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "bg-[#111111]/80 backdrop-blur-md border rounded-2xl overflow-hidden transition-all hover:ring-1",
                  isIssue
                    ? "border-red-500/20 hover:ring-red-500/30"
                    : "border-[#2a2a2a] hover:ring-[#d4af37]/30"
                )}
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Vehicle Image */}
                    <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden shrink-0 relative">
                      <img
                        src={booking.vehicle.images[0]}
                        alt={booking.vehicle.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="px-2 py-1 text-[10px] font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-full flex items-center gap-1">
                          <CategoryIcon className="w-3 h-3" />
                          {booking.vehicle.category}
                        </span>
                      </div>
                    </div>

                    {/* Booking Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-white">{booking.vehicle.name}</h3>
                          <p className="text-sm text-[#666]">
                            {booking.vehicle.make} {booking.vehicle.year}
                          </p>
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
                            status.bgColor,
                            status.color
                          )}
                        >
                          <StatusIcon className="w-3.5 h-3.5" />
                          {status.label}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-[#a0a0a0] mb-3 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(booking.startDate).toLocaleDateString()} —{" "}
                          {new Date(booking.endDate).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {booking.pickupLocation}
                        </span>
                        <span className="flex items-center gap-1">
                          <Shield className="w-4 h-4" />
                          {booking.serviceType.replace(/_/g, " ")}
                        </span>
                      </div>

                      {/* Active Booking Timer */}
                      {isActive && booking.timeRemaining && (
                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                            <Clock className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-medium text-emerald-400">
                              {booking.timeRemaining.days}d {booking.timeRemaining.hours}h {booking.timeRemaining.minutes}m remaining
                            </span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                            <Timer className="w-4 h-4 text-amber-400" />
                            <span className="text-xs text-amber-400">Engine kill in 2h after expiry</span>
                          </div>
                        </div>
                      )}

                      {/* Engine Killed Warning */}
                      {booking.status === "ENGINE_KILLED" && (
                        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg mb-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-red-400">Engine Remotely Disabled</p>
                            <p className="text-xs text-[#a0a0a0]">
                              Vehicle engine was disabled at{" "}
                              {new Date(booking.killTime!).toLocaleString()} due to expired rental period. Contact support to resolve.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2a]">
                        <div className="text-sm">
                          <span className="text-[#666]">Total: </span>
                          <span className="text-[#d4af37] font-bold">
                            ${booking.totalAmount.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/messages?booking=${booking.id}`}
                            className="flex items-center gap-1 px-3 py-2 text-sm text-[#a0a0a0] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" /> Chat
                          </Link>
                          <Link
                            href={`/bookings/${booking.id}`}
                            className="flex items-center gap-1 px-4 py-2 text-sm bg-[#d4af37] text-[#0a0a0a] font-medium rounded-lg hover:bg-[#f4e4ba] transition-colors"
                          >
                            Details <ChevronRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Calendar className="w-12 h-12 text-[#2a2a2a] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No {activeTab} bookings</h3>
            <p className="text-[#a0a0a0] mb-6">
              You don&apos;t have any {activeTab} bookings at the moment
            </p>
            <Link
              href="/vehicles"
              className="px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
            >
              Browse Vehicles
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}