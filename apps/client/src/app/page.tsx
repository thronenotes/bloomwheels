"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search, Calendar, MapPin, ChevronRight, Star, Shield, Clock,
  ArrowRight, Car, Ship, Plane, Bus, Bike, Anchor, Gauge, Wind, Gem, Crown,
} from "lucide-react";

const categories = [
  {
    id: "CAR",
    label: "Luxury Cars",
    icon: Car,
    count: 1200,
    subTypes: ["Supercars", "Sedans", "SUVs", "Convertibles", "Classics"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
  },
  {
    id: "BOAT",
    label: "Yachts & Boats",
    icon: Ship,
    count: 340,
    subTypes: ["Speedboats", "Yachts", "Catamarans", "Sailboats", "Fishing"],
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800",
  },
  {
    id: "AIRCRAFT",
    label: "Private Jets",
    icon: Plane,
    count: 89,
    subTypes: ["Light Jets", "Midsize", "Heavy Jets", "Ultra Long Range", "Turboprops"],
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800",
  },
  {
    id: "HELICOPTER",
    label: "Helicopters",
    icon: Wind,
    count: 45,
    subTypes: ["Executive", "Tours", "Medical", "Charter"],
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800",
  },
  {
    id: "YACHT",
    label: "Super Yachts",
    icon: Anchor,
    count: 78,
    subTypes: ["Motor Yachts", "Sailing Yachts", "Explorer", "Classic"],
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800",
  },
  {
    id: "RV",
    label: "Luxury RVs",
    icon: Bus,
    count: 156,
    subTypes: ["Motorhomes", "Camper Vans", "Party Buses", "Tour Buses"],
    image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800",
  },
  {
    id: "MOTORCYCLE",
    label: "Motorcycles",
    icon: Bike,
    count: 230,
    subTypes: ["Sport Bikes", "Cruisers", "Touring", "Electric"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800",
  },
  {
    id: "SPECIALTY",
    label: "Specialty",
    icon: Gem,
    count: 67,
    subTypes: ["Exotic", "Vintage", "Armored", "Amphibious", "Custom"],
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
  },
];

const featuredVehicles = [
  { id: "1", name: "Rolls-Royce Phantom", category: "CAR", subType: "LUXURY_SEDAN", make: "Rolls-Royce", year: 2024, basePrice: 1200, rating: 4.9, ratingCount: 47, seats: 5, transmission: "AUTOMATIC", proName: "Prestige Motors", location: "Dubai, UAE", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800" },
  { id: "2", name: "Lamborghini Huracán", category: "CAR", subType: "SUPERCAR", make: "Lamborghini", year: 2023, basePrice: 950, rating: 4.8, ratingCount: 32, seats: 2, transmission: "AUTOMATIC", proName: "Exotic Rentals", location: "Dubai, UAE", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
  { id: "3", name: "Ferretti 780 Yacht", category: "YACHT", subType: "MOTOR_YACHT", make: "Ferretti", year: 2022, basePrice: 3500, rating: 5.0, ratingCount: 12, seats: 12, transmission: "AUTOMATIC", proName: "Ocean Elite", location: "Monaco", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800" },
  { id: "4", name: "Gulfstream G650", category: "AIRCRAFT", subType: "ULTRA_LONG_RANGE", make: "Gulfstream", year: 2023, basePrice: 15000, rating: 5.0, ratingCount: 8, seats: 14, transmission: "AUTOMATIC", proName: "SkyLux Aviation", location: "London, UK", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800" },
  { id: "5", name: "Sunseeker Predator 74", category: "YACHT", subType: "MOTOR_YACHT", make: "Sunseeker", year: 2023, basePrice: 4200, rating: 4.9, ratingCount: 15, seats: 10, transmission: "AUTOMATIC", proName: "Marina Luxe", location: "Miami, USA", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800" },
  { id: "6", name: "Airbus H160", category: "HELICOPTER", subType: "EXECUTIVE", make: "Airbus", year: 2024, basePrice: 8500, rating: 5.0, ratingCount: 6, seats: 8, transmission: "AUTOMATIC", proName: "HeliPrime", location: "New York, USA", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800" },
  { id: "7", name: "Bugatti Chiron", category: "CAR", subType: "HYPERCAR", make: "Bugatti", year: 2023, basePrice: 3500, rating: 5.0, ratingCount: 9, seats: 2, transmission: "AUTOMATIC", proName: "HyperDrive", location: "Monaco", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
  { id: "8", name: "Luxury Party Bus", category: "RV", subType: "PARTY_BUS", make: "Custom", year: 2023, basePrice: 800, rating: 4.7, ratingCount: 23, seats: 30, transmission: "AUTOMATIC", proName: "Elite Events", location: "Los Angeles, USA", image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800" },
];

const stats = [
  { label: "Luxury Vehicles", value: "2,200+", icon: Car },
  { label: "Happy Clients", value: "15,000+", icon: Crown },
  { label: "Cities Covered", value: "120+", icon: MapPin },
  { label: "5-Star Ratings", value: "98%", icon: Star },
];

export default function HomePage() {
  const [searchLocation, setSearchLocation] = useState("");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920')" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/60 to-[#0a0a0a]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8">
              <Shield className="w-4 h-4 text-[#d4af37]" />
              <span className="text-sm font-medium text-[#f4e4ba]">Trusted by 15,000+ luxury travelers worldwide</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              <span className="text-white">Drive, Sail &</span><br />
              <span className="text-gold-gradient">Fly in Luxury</span>
            </h1>

            <p className="text-lg md:text-xl text-[#a0a0a0] max-w-2xl mx-auto mb-10">
              Premium cars, super yachts, private jets, helicopters, and more — all managed by Bloomwheels. Your luxury experience, our responsibility.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="max-w-3xl mx-auto">
            <div className="glass rounded-2xl p-2 md:p-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
                  <MapPin className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full bg-transparent text-white placeholder-[#666] outline-none text-sm"
                  />
                </div>
                <div className="flex items-center gap-3 px-4 py-3 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
                  <Calendar className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span className="text-sm text-[#a0a0a0]">Pick dates</span>
                </div>
                <Link
                  href={`/vehicles?location=${encodeURIComponent(searchLocation)}`}
                  className="flex items-center justify-center gap-2 px-8 py-3 bg-[#d4af37] text-[#0a0a0a] font-semibold rounded-xl hover:bg-[#f4e4ba] transition-colors"
                >
                  <Search className="w-5 h-5" /> Search
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Quick Category Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mt-6"
          >
            {categories.slice(0, 5).map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.id}
                  href={`/vehicles?category=${cat.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#a0a0a0] hover:text-[#d4af37] hover:border-[#d4af37]/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                  {cat.label}
                </Link>
              );
            })}
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <ChevronRight className="w-6 h-6 text-[#d4af37] rotate-90" />
        </motion.div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Choose Your <span className="text-gold-gradient">Experience</span></h2>
            <p className="text-[#a0a0a0] max-w-xl mx-auto">From supercars to superyachts, helicopters to private jets — find the perfect luxury vehicle.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-b from-[#1a1a2e] to-[#0a0a0a] border border-[#2a2a2a] hover:border-[#d4af37]/30 transition-all cursor-pointer"
                >
                  <div className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity" style={{ backgroundImage: `url('${cat.image}')` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:bg-[#d4af37] transition-colors">
                      <Icon className="w-6 h-6 text-white group-hover:text-[#0a0a0a]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{cat.label}</h3>
                    <p className="text-sm text-[#a0a0a0]">{cat.count} available</p>
                    <div className="flex flex-wrap gap-1 mt-2 justify-center">
                      {cat.subTypes.slice(0, 3).map((sub, j) => (
                        <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-[#a0a0a0]">{sub}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 px-4 bg-[#141414]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured <span className="text-gold-gradient">Vehicles</span></h2>
              <p className="text-[#a0a0a0]">Handpicked luxury vehicles for discerning clients</p>
            </div>
            <Link href="/vehicles" className="hidden md:flex items-center gap-2 text-[#d4af37] hover:text-[#f4e4ba] font-medium">View All <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVehicles.map((v, i) => (
              <motion.div key={v.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <VehicleCard vehicle={v} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How <span className="text-gold-gradient">Bloomwheels</span> Works</h2>
            <p className="text-[#a0a0a0] max-w-xl mx-auto">Seamless luxury rentals managed by us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Browse & Select", desc: "Choose from cars, yachts, jets, helicopters & more", icon: Search },
              { step: "02", title: "Deposit & Book", desc: "Fund your wallet and book with instant confirmation", icon: Shield },
              { step: "03", title: "Enjoy Your Ride", desc: "Self-drive or with a professional captain/pilot", icon: Gauge },
              { step: "04", title: "Return & Rate", desc: "Seamless return process with ratings & reviews", icon: Star },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 border border-[#d4af37]/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#d4af37]" />
                  </div>
                  <span className="text-[#d4af37] text-sm font-bold">{item.step}</span>
                  <h3 className="text-lg font-bold text-white mt-2 mb-2">{item.title}</h3>
                  <p className="text-sm text-[#a0a0a0]">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 bg-[#141414]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="text-center">
                  <Icon className="w-8 h-8 text-[#d4af37] mx-auto mb-3" />
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-[#a0a0a0]">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Experience <span className="text-gold-gradient">Luxury?</span></h2>
            <p className="text-[#a0a0a0] mb-8 max-w-xl mx-auto">Join as a client to book vehicles, or become a Pro Host to list your fleet and earn.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register?role=CLIENT" className="px-8 py-4 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                Join as Client
              </Link>
              <Link href="/auth/register?role=PRO" className="px-8 py-4 bg-[#1a1a1a] border border-[#d4af37]/50 text-[#d4af37] font-bold rounded-xl hover:bg-[#d4af37]/10 transition-colors">
                Become a Pro Host
              </Link>
              <Link href="/vehicles" className="px-8 py-4 border border-[#2a2a2a] text-white font-bold rounded-xl hover:bg-white/5 transition-colors">
                Browse Vehicles
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function VehicleCard({ vehicle }: { vehicle: any }) {
  const categoryIcons: Record<string, any> = {
    CAR: Car,
    BOAT: Ship,
    YACHT: Anchor,
    AIRCRAFT: Plane,
    HELICOPTER: Wind,
    RV: Bus,
    MOTORCYCLE: Bike,
    SPECIALTY: Gem,
  };

  const CategoryIcon = categoryIcons[vehicle.category] || Car;

  return (
    <Link href={`/vehicles/${vehicle.id}`} className="group block">
      <div className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:ring-1 hover:ring-[#d4af37]/30 hover:-translate-y-1">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 text-xs font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-full flex items-center gap-1">
              <CategoryIcon className="w-3 h-3" />
              {vehicle.subType.replace("_", " ")}
            </span>
          </div>
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 glass rounded-lg">
            <Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" />
            <span className="text-xs font-semibold text-white">{vehicle.rating}</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-white group-hover:text-[#d4af37] transition-colors">{vehicle.name}</h3>
          <p className="text-xs text-[#666]">{vehicle.year} · {vehicle.make}</p>
          <div className="flex items-center gap-3 text-xs text-[#a0a0a0] mb-3 mt-2">
            <span className="flex items-center gap-1"><Car className="w-3.5 h-3.5" /> {vehicle.seats} seats</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {vehicle.transmission}</span>
          </div>
          <div className="flex items-end justify-between pt-3 border-t border-[#2a2a2a]">
            <div>
              <p className="text-xs text-[#666]">from</p>
              <p className="text-xl font-bold text-[#d4af37]">${vehicle.basePrice}<span className="text-sm text-[#a0a0a0] font-normal">/day</span></p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#666]">{vehicle.proName}</p>
              <p className="text-xs text-[#a0a0a0] flex items-center gap-1"><MapPin className="w-3 h-3" />{vehicle.location}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}