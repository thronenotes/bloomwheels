"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Car, Search, Filter, CheckCircle, XCircle, AlertTriangle,
  Star, MapPin, Eye, Edit, Ban, Anchor, Plane, Wind, Bus, Bike, Gem
} from "lucide-react";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Anchor, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind, RV: Bus, MOTORCYCLE: Bike, SPECIALTY: Gem,
};

const tabs = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending Approval" },
  { value: "approved", label: "Approved" },
  { value: "flagged", label: "Flagged" },
];

const mockVehicles = [
  { id: "v1", name: "Rolls-Royce Phantom", category: "CAR", make: "Rolls-Royce", year: 2024, basePrice: 1200, rating: 4.9, status: "APPROVED", isAvailable: true, proName: "Prestige Motors", location: "Dubai, UAE", bookings: 47 },
  { id: "v2", name: "Lamborghini Huracán", category: "CAR", make: "Lamborghini", year: 2023, basePrice: 950, rating: 4.8, status: "APPROVED", isAvailable: true, proName: "Prestige Motors", location: "Dubai, UAE", bookings: 32 },
  { id: "v3", name: "Ferretti 780 Yacht", category: "YACHT", make: "Ferretti", year: 2022, basePrice: 3500, rating: 5.0, status: "APPROVED", isAvailable: true, proName: "Ocean Elite", location: "Monaco", bookings: 12 },
  { id: "v4", name: "Budget Boat Rental", category: "BOAT", make: "Unknown", year: 2010, basePrice: 50, rating: 2.1, status: "FLAGGED", isAvailable: false, proName: "Suspicious Host", location: "Unknown", bookings: 2 },
  { id: "v5", name: "Gulfstream G650", category: "AIRCRAFT", make: "Gulfstream", year: 2023, basePrice: 15000, rating: 5.0, status: "PENDING", isAvailable: false, proName: "SkyLux Aviation", location: "London, UK", bookings: 0 },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  APPROVED: { label: "Approved", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  PENDING: { label: "Pending", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  FLAGGED: { label: "Flagged", color: "text-red-400", bgColor: "bg-red-500/10" },
  REJECTED: { label: "Rejected", color: "text-red-400", bgColor: "bg-red-500/10" },
};

export default function VehiclesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = mockVehicles.filter(v => {
    if (activeTab === "pending" && v.status !== "PENDING") return false;
    if (activeTab === "approved" && v.status !== "APPROVED") return false;
    if (activeTab === "flagged" && v.status !== "FLAGGED") return false;
    if (search && !v.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Vehicles</h1>
        <p className="text-[#a0a0a0]">Manage and approve vehicle listings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total", value: "342", color: "text-white" },
          { label: "Approved", value: "298", color: "text-emerald-400" },
          { label: "Pending", value: "24", color: "text-amber-400" },
          { label: "Flagged", value: "8", color: "text-red-400" },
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
            placeholder="Search vehicles..."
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

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vehicle, i) => {
          const status = statusConfig[vehicle.status];
          const CategoryIcon = categoryIcons[vehicle.category] || Car;
          return (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
                    <CategoryIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{vehicle.name}</h3>
                    <p className="text-xs text-[#666]">{vehicle.year} {vehicle.make}</p>
                  </div>
                </div>
                <span className={cn("px-2 py-1 text-xs font-medium rounded-full", status.bgColor, status.color)}>
                  {status.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="p-2 bg-[#1a1a1a] rounded-lg">
                  <p className="text-xs text-[#666]">Price</p>
                  <p className="text-white font-medium">${vehicle.basePrice}/day</p>
                </div>
                <div className="p-2 bg-[#1a1a1a] rounded-lg">
                  <p className="text-xs text-[#666]">Rating</p>
                  <p className="text-white font-medium flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#d4af37] fill-[#d4af37]" /> {vehicle.rating}
                  </p>
                </div>
                <div className="p-2 bg-[#1a1a1a] rounded-lg">
                  <p className="text-xs text-[#666]">Host</p>
                  <p className="text-white font-medium truncate">{vehicle.proName}</p>
                </div>
                <div className="p-2 bg-[#1a1a1a] rounded-lg">
                  <p className="text-xs text-[#666]">Bookings</p>
                  <p className="text-white font-medium">{vehicle.bookings}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#a0a0a0]">
                <MapPin className="w-3 h-3" /> {vehicle.location}
              </div>

              <div className="flex gap-2 pt-3 border-t border-[#2a2a2a]">
                {vehicle.status === "PENDING" && (
                  <>
                    <button className="flex-1 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20">
                      Approve
                    </button>
                    <button className="flex-1 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/20">
                      Reject
                    </button>
                  </>
                )}
                {vehicle.status === "FLAGGED" && (
                  <button className="flex-1 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/20">
                    Remove Listing
                  </button>
                )}
                <button className="p-2 bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a]">
                  <Eye className="w-4 h-4 text-[#a0a0a0]" />
                </button>
                <button className="p-2 bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a]">
                  <Edit className="w-4 h-4 text-[#a0a0a0]" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}