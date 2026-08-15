"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search, SlidersHorizontal, Star, MapPin, Car, Ship, Plane,
  Wind, Anchor, Bus, Bike, Gem, Grid3X3, List
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─────────────── Types ─────────────── */
interface Vehicle {
  id: string;
  name: string;
  category: string;
  subType: string;
  make: string;
  year: number;
  basePrice: number;
  rating: number;
  ratingCount: number;
  seats: number;
  transmission: string;
  proName: string;
  location: string;
  image: string;
  captainAvailable?: boolean;
  captainPrice?: number;
  pilotAvailable?: boolean;
  pilotPrice?: number;
  crewAvailable?: boolean;
  crewPrice?: number;
}

/* ─────────────── Categories ─────────────── */
const categories = [
  { value: "", label: "All Vehicles", icon: null },
  { value: "CAR", label: "Luxury Cars", icon: Car, subTypes: ["LUXURY_SEDAN", "SPORTS_CAR", "SUV", "CONVERTIBLE", "COUPE", "SUPERCAR", "HYPERCAR", "LIMOUSINE", "ELECTRIC_CAR", "CLASSIC_CAR"] },
  { value: "BOAT", label: "Boats", icon: Ship, subTypes: ["SPEEDBOAT", "CATAMARAN", "SAILBOAT", "FISHING_BOAT", "PONTOON"] },
  { value: "YACHT", label: "Yachts", icon: Anchor, subTypes: ["YACHT", "MOTOR_YACHT", "SUPER_YACHT"] },
  { value: "AIRCRAFT", label: "Private Jets", icon: Plane, subTypes: ["PRIVATE_JET", "LIGHT_JET", "MIDSIZE_JET", "HEAVY_JET", "ULTRA_LONG_RANGE", "TURBOPROP"] },
  { value: "HELICOPTER", label: "Helicopters", icon: Wind, subTypes: ["HELICOPTER", "EXECUTIVE"] },
  { value: "RV", label: "Luxury RVs", icon: Bus, subTypes: ["LUXURY_RV", "MOTORHOME", "CAMPER_VAN", "PARTY_BUS"] },
  { value: "MOTORCYCLE", label: "Motorcycles", icon: Bike, subTypes: ["SPORT_BIKE", "CRUISER", "TOURING"] },
  { value: "SPECIALTY", label: "Specialty", icon: Gem, subTypes: ["EXOTIC_SPECIALTY", "VINTAGE", "ARMORED", "AMPHIBIOUS"] },
];

const subTypeLabels: Record<string, string> = {
  LUXURY_SEDAN: "Luxury Sedan", SPORTS_CAR: "Sports Car", SUV: "SUV", CONVERTIBLE: "Convertible",
  COUPE: "Coupe", SUPERCAR: "Supercar", HYPERCAR: "Hypercar", LIMOUSINE: "Limousine",
  ELECTRIC_CAR: "Electric", CLASSIC_CAR: "Classic",
  SPEEDBOAT: "Speedboat", YACHT: "Yacht", CATAMARAN: "Catamaran", SAILBOAT: "Sailboat",
  MOTOR_YACHT: "Motor Yacht", SUPER_YACHT: "Super Yacht", FISHING_BOAT: "Fishing Boat", PONTOON: "Pontoon",
  PRIVATE_JET: "Private Jet", HELICOPTER: "Helicopter", TURBOPROP: "Turboprop",
  LIGHT_JET: "Light Jet", MIDSIZE_JET: "Midsize Jet", HEAVY_JET: "Heavy Jet", ULTRA_LONG_RANGE: "Ultra Long Range",
  LUXURY_RV: "Luxury RV", MOTORHOME: "Motorhome", CAMPER_VAN: "Camper Van", PARTY_BUS: "Party Bus",
  EXOTIC_SPECIALTY: "Exotic", VINTAGE: "Vintage", ARMORED: "Armored", AMPHIBIOUS: "Amphibious",
  SPORT_BIKE: "Sport Bike", CRUISER: "Cruiser", TOURING: "Touring",
};

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Ship, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind, RV: Bus, MOTORCYCLE: Bike, SPECIALTY: Gem,
};

/* ─────────────── Mock Data ─────────────── */
const mockVehicles: Vehicle[] = [
  { id: "1", name: "Rolls-Royce Phantom", category: "CAR", subType: "LUXURY_SEDAN", make: "Rolls-Royce", year: 2024, basePrice: 1200, rating: 4.9, ratingCount: 47, seats: 5, transmission: "AUTOMATIC", proName: "Prestige Motors", location: "Dubai, UAE", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800" },
  { id: "2", name: "Lamborghini Huracán", category: "CAR", subType: "SUPERCAR", make: "Lamborghini", year: 2023, basePrice: 950, rating: 4.8, ratingCount: 32, seats: 2, transmission: "AUTOMATIC", proName: "Exotic Rentals", location: "Dubai, UAE", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
  { id: "3", name: "Ferretti 780 Yacht", category: "YACHT", subType: "MOTOR_YACHT", make: "Ferretti", year: 2022, basePrice: 3500, rating: 5.0, ratingCount: 12, seats: 12, transmission: "AUTOMATIC", proName: "Ocean Elite", location: "Monaco", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800", captainAvailable: true, captainPrice: 500 },
  { id: "4", name: "Gulfstream G650", category: "AIRCRAFT", subType: "ULTRA_LONG_RANGE", make: "Gulfstream", year: 2023, basePrice: 15000, rating: 5.0, ratingCount: 8, seats: 14, transmission: "AUTOMATIC", proName: "SkyLux Aviation", location: "London, UK", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800", pilotAvailable: true, pilotPrice: 2000 },
  { id: "5", name: "Sunseeker Predator 74", category: "YACHT", subType: "MOTOR_YACHT", make: "Sunseeker", year: 2023, basePrice: 4200, rating: 4.9, ratingCount: 15, seats: 10, transmission: "AUTOMATIC", proName: "Marina Luxe", location: "Miami, USA", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800", captainAvailable: true, captainPrice: 600 },
  { id: "6", name: "Airbus H160", category: "HELICOPTER", subType: "EXECUTIVE", make: "Airbus", year: 2024, basePrice: 8500, rating: 5.0, ratingCount: 6, seats: 8, transmission: "AUTOMATIC", proName: "HeliPrime", location: "New York, USA", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800", pilotAvailable: true, pilotPrice: 1500 },
  { id: "7", name: "Bugatti Chiron", category: "CAR", subType: "HYPERCAR", make: "Bugatti", year: 2023, basePrice: 3500, rating: 5.0, ratingCount: 9, seats: 2, transmission: "AUTOMATIC", proName: "HyperDrive", location: "Monaco", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
  { id: "8", name: "Luxury Party Bus", category: "RV", subType: "PARTY_BUS", make: "Custom", year: 2023, basePrice: 800, rating: 4.7, ratingCount: 23, seats: 30, transmission: "AUTOMATIC", proName: "Elite Events", location: "Los Angeles, USA", image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800" },
  { id: "9", name: "Beneteau Oceanis 51", category: "BOAT", subType: "SAILBOAT", make: "Beneteau", year: 2022, basePrice: 1200, rating: 4.8, ratingCount: 18, seats: 8, transmission: "AUTOMATIC", proName: "SailAway", location: "Santorini, Greece", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800", captainAvailable: true, captainPrice: 400 },
  { id: "10", name: "Ducati Panigale V4", category: "MOTORCYCLE", subType: "SPORT_BIKE", make: "Ducati", year: 2024, basePrice: 350, rating: 4.9, ratingCount: 28, seats: 2, transmission: "MANUAL", proName: "Two Wheels Luxe", location: "Milan, Italy", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800" },
  { id: "11", name: "Bombardier Global 7500", category: "AIRCRAFT", subType: "ULTRA_LONG_RANGE", make: "Bombardier", year: 2023, basePrice: 18000, rating: 5.0, ratingCount: 5, seats: 19, transmission: "AUTOMATIC", proName: "Global Jets", location: "Geneva, Switzerland", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800", pilotAvailable: true, pilotPrice: 2500 },
  { id: "12", name: "Azimut Grande 35", category: "YACHT", subType: "SUPER_YACHT", make: "Azimut", year: 2023, basePrice: 8500, rating: 5.0, ratingCount: 4, seats: 20, transmission: "AUTOMATIC", proName: "Mega Yachts", location: "Cannes, France", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800", captainAvailable: true, captainPrice: 1000, crewAvailable: true, crewPrice: 2000 },
];

/* ─────────────── Page ─────────────── */
export default function VehiclesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState("");
  const [subType, setSubType] = useState("");
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [sortBy, setSortBy] = useState("recommended");

  const selectedCategoryObj = categories.find((c) => c.value === category);
  const availableSubTypes = selectedCategoryObj?.subTypes || [];

  const filtered = mockVehicles.filter((v) => {
    if (category && v.category !== category) return false;
    if (subType && v.subType !== subType) return false;
    if (search && !v.name.toLowerCase().includes(search.toLowerCase()) && !v.make.toLowerCase().includes(search.toLowerCase())) return false;
    if (v.basePrice < priceRange[0] || v.basePrice > priceRange[1]) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price_low") return a.basePrice - b.basePrice;
    if (sortBy === "price_high") return b.basePrice - a.basePrice;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <div className="bg-[#141414] border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            Browse{" "}
            <span className="bg-gradient-to-r from-[#d4af37] to-[#f4e4ba] bg-clip-text text-transparent">
              Luxury Vehicles
            </span>
          </h1>
          <p className="text-[#a0a0a0]">{sorted.length} premium vehicles available worldwide</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search & Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666]" />
            <input
              type="text"
              placeholder="Search by name, make, model..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-xl border transition-colors",
                showFilters
                  ? "bg-[rgba(212,175,55,0.1)] border-[#d4af37]/30 text-[#d4af37]"
                  : "bg-[#1a1a1a] border-[#2a2a2a] text-[#a0a0a0]"
              )}
            >
              <SlidersHorizontal className="w-5 h-5" /> Filters
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white text-sm focus:outline-none focus:border-[#d4af37]/50"
            >
              <option value="recommended">Recommended</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <div className="flex bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={cn("p-3", viewMode === "grid" ? "text-[#d4af37] bg-[rgba(212,175,55,0.1)]" : "text-[#a0a0a0]")}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn("p-3", viewMode === "list" ? "text-[#d4af37] bg-[rgba(212,175,55,0.1)]" : "text-[#a0a0a0]")}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6 mb-6"
          >
            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-white mb-3">Category</h4>
              <div className="flex gap-2 flex-wrap">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.value}
                      onClick={() => {
                        setCategory(cat.value);
                        setSubType("");
                      }}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                        category === cat.value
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

            {/* Sub-Type Filter */}
            {availableSubTypes.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-medium text-white mb-3">Type</h4>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => setSubType("")}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      subType === "" ? "bg-[#d4af37] text-[#0a0a0a]" : "bg-[#1a1a1a] text-[#a0a0a0] border border-[#2a2a2a]"
                    )}
                  >
                    All Types
                  </button>
                  {availableSubTypes.map((st) => (
                    <button
                      key={st}
                      onClick={() => setSubType(st)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                        subType === st
                          ? "bg-[#d4af37] text-[#0a0a0a]"
                          : "bg-[#1a1a1a] text-[#a0a0a0] border border-[#2a2a2a]"
                      )}
                    >
                      {subTypeLabels[st] || st.replace(/_/g, " ")}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Range */}
            <div>
              <h4 className="text-sm font-medium text-white mb-3">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </h4>
              <input
                type="range"
                min="0"
                max="50000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-[#d4af37]"
              />
            </div>
          </motion.div>
        )}

        {/* Results */}
        <div
          className={cn(
            "grid gap-6",
            viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          )}
        >
          {sorted.map((vehicle, i) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <VehicleCard vehicle={vehicle} viewMode={viewMode} />
            </motion.div>
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-[#2a2a2a] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No vehicles found</h3>
            <p className="text-[#a0a0a0]">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────── Vehicle Card ─────────────── */
function VehicleCard({ vehicle, viewMode }: { vehicle: Vehicle; viewMode: string }) {
  const CategoryIcon = categoryIcons[vehicle.category] || Car;
  const isList = viewMode === "list";

  if (isList) {
    return (
      <Link href={`/vehicles/${vehicle.id}`} className="group block">
        <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl overflow-hidden hover:ring-1 hover:ring-[#d4af37]/30 transition-all flex flex-col md:flex-row">
          <div className="w-full md:w-72 h-48 md:h-auto relative overflow-hidden">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 text-xs font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-full flex items-center gap-1">
                <CategoryIcon className="w-3 h-3" />
                {subTypeLabels[vehicle.subType] || vehicle.subType.replace(/_/g, " ")}
              </span>
            </div>
          </div>
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                    {vehicle.name}
                  </h3>
                  <p className="text-sm text-[#666]">
                    {vehicle.year} · {vehicle.make}
                  </p>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-lg">
                  <Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" />
                  <span className="text-xs font-semibold text-white">{vehicle.rating}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-[#a0a0a0] mb-3 flex-wrap">
                <span className="flex items-center gap-1">
                  <Car className="w-4 h-4" /> {vehicle.seats} seats
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {vehicle.location}
                </span>
                {vehicle.captainAvailable && (
                  <span className="flex items-center gap-1 text-[#d4af37]">
                    <Anchor className="w-4 h-4" /> Captain available
                  </span>
                )}
                {vehicle.pilotAvailable && (
                  <span className="flex items-center gap-1 text-[#d4af37]">
                    <Plane className="w-4 h-4" /> Pilot available
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-end justify-between pt-4 border-t border-[#2a2a2a]">
              <div>
                <p className="text-xs text-[#666]">{vehicle.proName}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-[#d4af37]">
                  ${vehicle.basePrice}
                  <span className="text-sm text-[#a0a0a0] font-normal">/day</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/vehicles/${vehicle.id}`} className="group block">
      <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl overflow-hidden hover:ring-1 hover:ring-[#d4af37]/30 transition-all">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 text-xs font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-full flex items-center gap-1">
              <CategoryIcon className="w-3 h-3" />
              {subTypeLabels[vehicle.subType] || vehicle.subType.replace(/_/g, " ")}
            </span>
          </div>
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-lg">
            <Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" />
            <span className="text-xs font-semibold text-white">{vehicle.rating}</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-white group-hover:text-[#d4af37] transition-colors">
            {vehicle.name}
          </h3>
          <p className="text-xs text-[#666]">
            {vehicle.year} · {vehicle.make}
          </p>
          <div className="flex items-center gap-3 text-xs text-[#a0a0a0] mb-3 mt-2 flex-wrap">
            <span className="flex items-center gap-1">
              <Car className="w-3.5 h-3.5" /> {vehicle.seats} seats
            </span>
            {vehicle.captainAvailable && (
              <span className="flex items-center gap-1 text-[#d4af37]">
                <Anchor className="w-3.5 h-3.5" /> Captain
              </span>
            )}
            {vehicle.pilotAvailable && (
              <span className="flex items-center gap-1 text-[#d4af37]">
                <Plane className="w-3.5 h-3.5" /> Pilot
              </span>
            )}
          </div>
          <div className="flex items-end justify-between pt-3 border-t border-[#2a2a2a]">
            <div>
              <p className="text-xs text-[#666]">{vehicle.proName}</p>
              <p className="text-xs text-[#a0a0a0] flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {vehicle.location}
              </p>
            </div>
            <p className="text-xl font-bold text-[#d4af37]">
              ${vehicle.basePrice}
              <span className="text-sm text-[#a0a0a0] font-normal">/day</span>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}