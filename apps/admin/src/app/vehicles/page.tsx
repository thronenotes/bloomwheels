// apps/admin/src/app/vehicles/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Car, Search, Star, MapPin, Anchor, Plane, Wind, Bus, Bike, Gem,
} from "lucide-react";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Anchor, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind, RV: Bus, MOTORCYCLE: Bike, SPECIALTY: Gem,
};

const tabs = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending Approval" },
  { value: "approved", label: "Approved" },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  APPROVED: { label: "Approved", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  PENDING: { label: "Pending", color: "text-amber-400", bgColor: "bg-amber-500/10" },
};

interface AdminVehicle {
  id: string;
  name: string;
  category: string;
  make: string;
  year: number;
  basePrice: number;
  rating: number;
  status: string;
  isAvailable: boolean;
  proName: string;
  location: string;
  bookings: number;
}

export default function VehiclesPage() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState<AdminVehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const loadVehicles = async () => {
    try {
      const res = await fetch("/api/vehicles", { credentials: "include" });
      if (res.status === 401) {
        router.replace("/auth/login");
        return;
      }
      const data = await res.json();
      if (res.ok) setVehicles(data.vehicles || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleAction = async (vehicleId: string, action: "APPROVE" | "REJECT") => {
    const res = await fetch("/api/vehicles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vehicleId, action }),
    });
    if (res.ok) {
      toast.success(action === "APPROVE" ? "Vehicle approved!" : "Vehicle rejected.");
      loadVehicles();
    } else {
      toast.error("Failed to update vehicle");
    }
  };

  const filtered = vehicles.filter((v) => {
    if (activeTab === "pending" && v.status !== "PENDING") return false;
    if (activeTab === "approved" && v.status !== "APPROVED") return false;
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
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total", value: vehicles.length.toString(), color: "text-white" },
          { label: "Approved", value: vehicles.filter((v) => v.status === "APPROVED").length.toString(), color: "text-emerald-400" },
          { label: "Pending", value: vehicles.filter((v) => v.status === "PENDING").length.toString(), color: "text-amber-400" },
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
      {loading ? (
        <div className="glass rounded-2xl p-12 text-center text-[#a0a0a0]">Loading vehicles...</div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-[#666]">No vehicles found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((vehicle, i) => {
            const status = statusConfig[vehicle.status] || statusConfig.PENDING;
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
                    <p className="text-white font-medium">${vehicle.basePrice.toLocaleString()}/day</p>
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

                {vehicle.status === "PENDING" && (
                  <div className="flex gap-2 pt-3 border-t border-[#2a2a2a]">
                    <button
                      onClick={() => handleAction(vehicle.id, "APPROVE")}
                      className="flex-1 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/20"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(vehicle.id, "REJECT")}
                      className="flex-1 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/20"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}