"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus, Search, Filter, Car, Anchor, Plane, Wind, Bus, Bike, Gem,
  Star, MapPin, Edit, Trash2, Eye, CheckCircle, XCircle, AlertTriangle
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

const mockFleet = [
  { id: "v1", name: "Rolls-Royce Phantom", category: "CAR", subType: "LUXURY_SEDAN", make: "Rolls-Royce", year: 2024, basePrice: 1200, rating: 4.9, bookings: 47, status: "AVAILABLE", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400", iotEnabled: true, location: "Dubai, UAE" },
  { id: "v2", name: "Lamborghini Huracán", category: "CAR", subType: "SUPERCAR", make: "Lamborghini", year: 2023, basePrice: 950, rating: 4.8, bookings: 32, status: "RENTED", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400", iotEnabled: true, location: "Dubai, UAE" },
  { id: "v3", name: "Ferretti 780 Yacht", category: "YACHT", subType: "MOTOR_YACHT", make: "Ferretti", year: 2022, basePrice: 3500, rating: 5.0, bookings: 12, status: "AVAILABLE", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=400", iotEnabled: true, location: "Monaco" },
  { id: "v4", name: "Gulfstream G650", category: "AIRCRAFT", subType: "ULTRA_LONG_RANGE", make: "Gulfstream", year: 2023, basePrice: 15000, rating: 5.0, bookings: 8, status: "MAINTENANCE", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400", iotEnabled: false, location: "London, UK" },
  { id: "v5", name: "Airbus H160", category: "HELICOPTER", subType: "EXECUTIVE", make: "Airbus", year: 2024, basePrice: 8500, rating: 5.0, bookings: 6, status: "AVAILABLE", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400", iotEnabled: true, location: "New York, USA" },
  { id: "v6", name: "Luxury Party Bus", category: "RV", subType: "PARTY_BUS", make: "Custom", year: 2023, basePrice: 800, rating: 4.7, bookings: 23, status: "AVAILABLE", image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400", iotEnabled: false, location: "Los Angeles, USA" },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  AVAILABLE: { label: "Available", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  RENTED: { label: "Rented", color: "text-blue-400", bgColor: "bg-blue-500/10" },
  MAINTENANCE: { label: "Maintenance", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  UNAVAILABLE: { label: "Unavailable", color: "text-red-400", bgColor: "bg-red-500/10" },
};

export default function FleetPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockFleet.filter(v => {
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vehicle, i) => {
          const status = statusConfig[vehicle.status];
          const CategoryIcon = categories.find(c => c.id === vehicle.category)?.icon || Car;

          return (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl overflow-hidden group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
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
                  <span className="text-xl font-bold text-[#d4af37]">${vehicle.basePrice}<span className="text-sm text-[#a0a0a0] font-normal">/day</span></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#a0a0a0] mb-3">
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" /> {vehicle.rating}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {vehicle.location}</span>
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

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Add New Vehicle</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Category</label>
                <select className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50">
                  <option>Luxury Car</option>
                  <option>Yacht</option>
                  <option>Private Jet</option>
                  <option>Helicopter</option>
                  <option>RV</option>
                  <option>Motorcycle</option>
                  <option>Specialty</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Type</label>
                <select className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50">
                  <option>Supercar</option>
                  <option>Luxury Sedan</option>
                  <option>SUV</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Make</label>
                <input type="text" placeholder="e.g. Rolls-Royce" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Model</label>
                <input type="text" placeholder="e.g. Phantom" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Year</label>
                <input type="number" placeholder="2024" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Daily Price ($)</label>
                <input type="number" placeholder="1200" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-[#a0a0a0] mb-2">Custom Rental Terms</label>
              <textarea
                placeholder="Enter your rental terms and conditions..."
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50 h-24 resize-none"
              />
            </div>

            <div className="mb-6">
              <label className="flex items-center gap-3 text-sm text-[#a0a0a0] cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-[#2a2a2a] bg-[#1a1a1a] text-[#d4af37] accent-[#d4af37]" />
                Enable IoT engine kill control
              </label>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5">Cancel</button>
              <button className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba]">Add Vehicle</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}