"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Plus, Search, Car, Anchor, Plane, Wind, Bus, Bike, Gem,
  Star, MapPin, Edit, Trash2, Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "ALL", label: "All", icon: null },
  { id: "CAR", label: "Cars", icon: Car },
  { id: "BOAT", label: "Boats", icon: Anchor },
  { id: "YACHT", label: "Yachts", icon: Anchor },
  { id: "AIRCRAFT", label: "Jets", icon: Plane },
  { id: "HELICOPTER", label: "Helicopters", icon: Wind },
  { id: "RV", label: "RVs", icon: Bus },
  { id: "MOTORCYCLE", label: "Motorcycles", icon: Bike },
  { id: "SPECIALTY", label: "Specialty", icon: Gem },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  AVAILABLE: { label: "Available", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  RENTED: { label: "Rented", color: "text-blue-400", bgColor: "bg-blue-500/10" },
  MAINTENANCE: { label: "Maintenance", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  UNAVAILABLE: { label: "Unavailable", color: "text-red-400", bgColor: "bg-red-500/10" },
};

interface FleetVehicle {
  id: string;
  name: string;
  category: string;
  subType: string;
  make: string;
  year: number;
  basePrice: number;
  rating: number;
  bookings: number;
  status: string;
  image: string;
  iotEnabled: boolean;
  location: string;
}

export default function FleetPage() {
  const router = useRouter();
  const [fleet, setFleet] = useState<FleetVehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [newVehicle, setNewVehicle] = useState({
    category: "CAR",
    subType: "LUXURY_SEDAN",
    make: "",
    model: "",
    year: new Date().getFullYear().toString(),
    basePrice: "",
    customTerms: "",
    iotEnabled: false,
    city: "",
  });

  const loadFleet = async () => {
    try {
      const res = await fetch("/api/fleet", { credentials: "include" });
      if (res.status === 401) {
        router.replace("/auth/login");
        return;
      }
      const data = await res.json();
      if (res.ok) setFleet(data.vehicles || []);
    } catch {
      toast.error("Failed to load fleet");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFleet();
  }, []);

  const handleAddVehicle = async () => {
    if (!newVehicle.make.trim() || !newVehicle.model.trim() || !newVehicle.basePrice) {
      toast.error("Make, model, and daily price are required");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/fleet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newVehicle),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add vehicle");

      toast.success("Vehicle added to your fleet!");
      setShowAddModal(false);
      setNewVehicle({
        category: "CAR",
        subType: "LUXURY_SEDAN",
        make: "",
        model: "",
        year: new Date().getFullYear().toString(),
        basePrice: "",
        customTerms: "",
        iotEnabled: false,
        city: "",
      });
      loadFleet();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = fleet.filter((v) => {
    if (activeCategory !== "ALL" && v.category !== activeCategory) return false;
    if (search && !v.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Fleet</h1>
          <p className="text-[#a0a0a0]">Manage your luxury vehicles</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
        >
          <Plus className="w-5 h-5" /> Add Vehicle
        </button>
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
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                  activeCategory === cat.id
                    ? "bg-[#d4af37] text-[#0a0a0a]"
                    : "bg-[#1a1a1a] text-[#a0a0a0] border border-[#2a2a2a] hover:text-white"
                )}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fleet Grid */}
      {loading ? (
        <div className="text-center py-12 text-[#a0a0a0]">Loading fleet...</div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-[#a0a0a0]">
          No vehicles found. Click <span className="text-[#d4af37]">Add Vehicle</span> to list your first one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((vehicle, i) => {
            const status = statusConfig[vehicle.status] || statusConfig.AVAILABLE;
            return (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl overflow-hidden group"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={cn("px-3 py-1 text-xs font-semibold rounded-full", status.bgColor, status.color)}>
                      {status.label}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 glass rounded-lg hover:bg-white/10">
                      <Eye className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-2 glass rounded-lg hover:bg-white/10">
                      <Edit className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  {vehicle.iotEnabled && (
                    <div className="absolute bottom-3 right-3 px-2 py-1 glass rounded-lg flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[10px] text-emerald-400">IoT Active</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-white">{vehicle.name}</h3>
                      <p className="text-xs text-[#666]">{vehicle.year} {vehicle.make}</p>
                    </div>
                    <span className="text-xl font-bold text-[#d4af37]">
                      ${vehicle.basePrice.toLocaleString()}
                      <span className="text-sm text-[#a0a0a0] font-normal">/day</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#a0a0a0] mb-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" /> {vehicle.rating.toFixed(1)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {vehicle.location}
                    </span>
                    <span>{vehicle.bookings} bookings</span>
                  </div>
                  <div className="flex gap-2 pt-3 border-t border-[#2a2a2a]">
                    <button className="flex-1 py-2 text-xs font-medium text-[#a0a0a0] hover:text-white bg-[#1a1a1a] rounded-lg hover:bg-[#2a2a2a] transition-colors">
                      Edit
                    </button>
                    <button className="flex-1 py-2 text-xs font-medium text-[#a0a0a0] hover:text-red-400 bg-[#1a1a1a] rounded-lg hover:bg-red-500/10 transition-colors">
                      <Trash2 className="w-3.5 h-3.5 inline mr-1" /> Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Add New Vehicle</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Category</label>
                <select
                  value={newVehicle.category}
                  onChange={(e) => setNewVehicle({ ...newVehicle, category: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                >
                  <option value="CAR">Luxury Car</option>
                  <option value="YACHT">Yacht</option>
                  <option value="BOAT">Boat</option>
                  <option value="AIRCRAFT">Private Jet</option>
                  <option value="HELICOPTER">Helicopter</option>
                  <option value="RV">RV</option>
                  <option value="MOTORCYCLE">Motorcycle</option>
                  <option value="SPECIALTY">Specialty</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">City / Location</label>
                <input
                  type="text"
                  value={newVehicle.city}
                  onChange={(e) => setNewVehicle({ ...newVehicle, city: e.target.value })}
                  placeholder="e.g. Lagos, Nigeria"
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Make</label>
                <input
                  type="text"
                  value={newVehicle.make}
                  onChange={(e) => setNewVehicle({ ...newVehicle, make: e.target.value })}
                  placeholder="e.g. Rolls-Royce"
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Model</label>
                <input
                  type="text"
                  value={newVehicle.model}
                  onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                  placeholder="e.g. Phantom"
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Year</label>
                <input
                  type="number"
                  value={newVehicle.year}
                  onChange={(e) => setNewVehicle({ ...newVehicle, year: e.target.value })}
                  placeholder="2026"
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Daily Price ($)</label>
                <input
                  type="number"
                  value={newVehicle.basePrice}
                  onChange={(e) => setNewVehicle({ ...newVehicle, basePrice: e.target.value })}
                  placeholder="1200"
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-[#a0a0a0] mb-2">Custom Rental Terms</label>
              <textarea
                value={newVehicle.customTerms}
                onChange={(e) => setNewVehicle({ ...newVehicle, customTerms: e.target.value })}
                placeholder="Enter your rental terms and conditions..."
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50 h-24 resize-none"
              />
            </div>

            <div className="mb-6">
              <label className="flex items-center gap-3 text-sm text-[#a0a0a0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newVehicle.iotEnabled}
                  onChange={(e) => setNewVehicle({ ...newVehicle, iotEnabled: e.target.checked })}
                  className="w-4 h-4 rounded border-[#2a2a2a] bg-[#1a1a1a] text-[#d4af37] accent-[#d4af37]"
                />
                Enable IoT engine kill control
              </label>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleAddVehicle}
                disabled={submitting}
                className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] disabled:opacity-50"
              >
                {submitting ? "Adding..." : "Add Vehicle"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}