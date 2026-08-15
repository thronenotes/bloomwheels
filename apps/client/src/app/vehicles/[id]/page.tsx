"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  ChevronLeft, Heart, Share2, Shield, Check, AlertTriangle, Info,
  Users, Settings, Fuel, Calendar, Maximize, Gauge, MapPin, Star,
  Clock, Car, Ship, Anchor, Plane, Wind, Bus, Bike, Gem
} from "lucide-react";

/* ─────────────── Category Config ─────────────── */
const categoryConfig: Record<string, { label: string; icon: any; serviceLabel: string; serviceOptions: string[] }> = {
  CAR: { label: "Luxury Car", icon: Car, serviceLabel: "Driving Option", serviceOptions: ["Self Drive", "With Driver"] },
  BOAT: { label: "Boat", icon: Ship, serviceLabel: "Sailing Option", serviceOptions: ["Self Operated", "With Captain"] },
  YACHT: { label: "Yacht", icon: Anchor, serviceLabel: "Crew Option", serviceOptions: ["Self Operated", "With Captain", "Full Crew"] },
  AIRCRAFT: { label: "Private Jet", icon: Plane, serviceLabel: "Flight Option", serviceOptions: ["Self Operated", "With Pilot"] },
  HELICOPTER: { label: "Helicopter", icon: Wind, serviceLabel: "Flight Option", serviceOptions: ["Self Operated", "With Pilot"] },
  RV: { label: "Luxury RV", icon: Bus, serviceLabel: "Driving Option", serviceOptions: ["Self Drive", "With Driver"] },
  MOTORCYCLE: { label: "Motorcycle", icon: Bike, serviceLabel: "Riding Option", serviceOptions: ["Self Ride"] },
  SPECIALTY: { label: "Specialty Vehicle", icon: Gem, serviceLabel: "Option", serviceOptions: ["Self Operated", "With Operator"] },
};

/* ─────────────── Service Type Mapping ─────────────── */
const SERVICE_TYPE_MAP: Record<string, { field: string; priceField: string }> = {
  WITH_DRIVER: { field: "driverAvailable", priceField: "driverPrice" },
  WITH_CAPTAIN: { field: "captainAvailable", priceField: "captainPrice" },
  WITH_PILOT: { field: "pilotAvailable", priceField: "pilotPrice" },
  FULL_CREW: { field: "crewAvailable", priceField: "crewPrice" },
  WITH_OPERATOR: { field: "driverAvailable", priceField: "driverPrice" },
};

function getServiceAvailability(option: string, vehicle: any): boolean {
  const optionValue = option.toUpperCase().replace(/ /g, "_");
  const map = SERVICE_TYPE_MAP[optionValue];
  if (map) return !!vehicle[map.field];
  return option.toLowerCase().includes("self");
}

function getServicePrice(serviceType: string, vehicle: any): number {
  const map = SERVICE_TYPE_MAP[serviceType];
  if (map && vehicle[map.field]) return vehicle[map.priceField] || 0;
  return 0;
}

/* ─────────────── Mock Data ─────────────── */
const mockVehicle = {
  id: "1",
  name: "Rolls-Royce Phantom",
  category: "CAR",
  subType: "LUXURY_SEDAN",
  make: "Rolls-Royce",
  model: "Phantom",
  year: 2024,
  color: "Black",
  images: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
  ],
  seats: 5,
  doors: 4,
  transmission: "AUTOMATIC",
  fuelType: "GASOLINE",
  horsepower: 563,
  maxSpeed: 250,
  features: ["Leather Seats", "Sunroof", "GPS Navigation", "Bluetooth", "Heated Seats", "Premium Sound", "Climate Control", "360 Camera", "Massage Seats", "Rear Entertainment"],
  basePrice: 1200,
  weekendPrice: 1400,
  weeklyDiscount: 10,
  monthlyDiscount: 20,
  driverAvailable: true,
  driverPrice: 300,
  captainAvailable: false,
  captainPrice: 0,
  pilotAvailable: false,
  pilotPrice: 0,
  crewAvailable: false,
  crewPrice: 0,
  pickupLocation: { address: "Downtown Dubai, UAE", lat: 25.2048, lng: 55.2708 },
  minRentalHours: 24,
  maxRentalDays: 30,
  securityDeposit: 5000,
  mileageLimit: 200,
  excessMileageFee: 5,
  rating: 4.9,
  ratingCount: 47,
  totalBookings: 128,
  proName: "Prestige Motors",
  proRating: 4.8,
  proVerified: true,
  proTotalVehicles: 45,
  customTerms: "No smoking inside the vehicle. Premium fuel only. Vehicle must be returned clean. Late returns subject to hourly fees. Security deposit held until vehicle inspection is complete.",
};

const mockReviews = [
  { id: "1", overall: 5, cleanliness: 5, communication: 5, punctuality: 5, condition: 5, value: 5, review: "Absolutely incredible experience. The car was immaculate and the service was top notch. The chauffeur was professional and punctual.", raterName: "James Wilson", createdAt: "2024-01-15" },
  { id: "2", overall: 5, cleanliness: 5, communication: 4, punctuality: 5, condition: 5, value: 4, review: "Best rental experience I've ever had. Will definitely book again. The vehicle exceeded all expectations.", raterName: "Sarah Chen", createdAt: "2024-01-10" },
  { id: "3", overall: 4, cleanliness: 5, communication: 5, punctuality: 4, condition: 5, value: 5, review: "Stunning vehicle, smooth ride. Pickup was slightly delayed but overall fantastic experience.", raterName: "Mohammed Al-Rashid", createdAt: "2024-01-05" },
];

/* ─────────────── Page ─────────────── */
export default function VehicleDetailPage() {
  const params = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [serviceType, setServiceType] = useState("SELF_DRIVE");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const vehicle = mockVehicle;
  const config = categoryConfig[vehicle.category] || categoryConfig.CAR;
  const CategoryIcon = config.icon;

  const calculateTotal = () => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (days <= 0) return null;

    const baseTotal = vehicle.basePrice * days;
    let discount = 0;
    if (days >= 30) discount = baseTotal * (vehicle.monthlyDiscount / 100);
    else if (days >= 7) discount = baseTotal * (vehicle.weeklyDiscount / 100);

    const serviceFee = getServicePrice(serviceType, vehicle) * days;

    const subtotal = baseTotal - discount + serviceFee;
    const platformFee = subtotal * 0.15;
    const total = subtotal + platformFee + vehicle.securityDeposit;

    return { days, baseTotal, discount, serviceFee, subtotal, platformFee, securityDeposit: vehicle.securityDeposit, total };
  };

  const pricing = calculateTotal();

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "specs", label: "Specifications" },
    { id: "features", label: "Features" },
    { id: "terms", label: "Rental Terms" },
    { id: "reviews", label: `Reviews (${mockReviews.length})` },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/vehicles" className="flex items-center gap-2 text-[#a0a0a0] hover:text-[#d4af37] text-sm mb-6">
          <ChevronLeft className="w-4 h-4" /> Back to vehicles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ─── Left Column ─── */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative rounded-2xl overflow-hidden mb-6">
              <div className="aspect-[16/10] relative">
                <img src={vehicle.images[selectedImage]} alt={vehicle.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
              </div>
              {vehicle.images.length > 1 && (
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto">
                  {vehicle.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        "w-20 h-16 rounded-lg overflow-hidden border-2 shrink-0",
                        selectedImage === i ? "border-[#d4af37]" : "border-transparent opacity-60"
                      )}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <button className="p-2 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-lg hover:bg-white/10 transition-colors">
                  <Heart className="w-5 h-5 text-white" />
                </button>
                <button className="p-2 bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-lg hover:bg-white/10 transition-colors">
                  <Share2 className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="px-3 py-1 text-xs font-semibold bg-[#d4af37]/10 text-[#d4af37] rounded-full flex items-center gap-1">
                  <CategoryIcon className="w-3.5 h-3.5" />
                  {vehicle.subType.replace(/_/g, " ")}
                </span>
                <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full">Available Now</span>
                {vehicle.proVerified && (
                  <span className="px-3 py-1 text-xs font-semibold bg-blue-500/10 text-blue-400 rounded-full flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Verified Host
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{vehicle.name}</h1>
              <div className="flex items-center gap-4 text-sm text-[#a0a0a0] flex-wrap">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" /> {vehicle.rating} ({vehicle.ratingCount} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {vehicle.pickupLocation.address}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {vehicle.totalBookings} bookings
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 border-b border-[#2a2a2a] overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
                    activeTab === tab.id ? "text-[#d4af37] border-[#d4af37]" : "text-[#a0a0a0] border-transparent hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ── Tab Content ── */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">About this {config.label}</h3>
                  <p className="text-[#a0a0a0] leading-relaxed">
                    Experience the pinnacle of luxury with this stunning {vehicle.year} {vehicle.make} {vehicle.model}.
                    Perfectly maintained and ready for your next adventure. This vehicle is managed exclusively
                    through Bloomwheels, ensuring the highest standards of safety, cleanliness, and service.
                  </p>
                </div>
                <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Quick Specifications</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <SpecItem icon={Users} label="Seats" value={`${vehicle.seats}`} />
                    <SpecItem icon={Settings} label="Transmission" value={vehicle.transmission} />
                    <SpecItem icon={Fuel} label="Fuel Type" value={vehicle.fuelType} />
                    <SpecItem icon={Calendar} label="Year" value={`${vehicle.year}`} />
                    <SpecItem icon={Gauge} label="Horsepower" value={`${vehicle.horsepower} HP`} />
                    <SpecItem icon={Maximize} label="Doors" value={`${vehicle.doors}`} />
                    <SpecItem icon={Gauge} label="Max Speed" value={`${vehicle.maxSpeed} km/h`} />
                    <SpecItem icon={MapPin} label="Location" value={vehicle.pickupLocation.address.split(",")[0]} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Full Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Make", value: vehicle.make },
                    { label: "Model", value: vehicle.model },
                    { label: "Year", value: vehicle.year },
                    { label: "Color", value: vehicle.color || "Black" },
                    { label: "Category", value: config.label },
                    { label: "Type", value: vehicle.subType.replace(/_/g, " ") },
                    { label: "Seats", value: vehicle.seats },
                    { label: "Doors", value: vehicle.doors },
                    { label: "Transmission", value: vehicle.transmission },
                    { label: "Fuel Type", value: vehicle.fuelType },
                    { label: "Horsepower", value: `${vehicle.horsepower} HP` },
                    { label: "Max Speed", value: `${vehicle.maxSpeed} km/h` },
                    { label: "Mileage Limit", value: `${vehicle.mileageLimit} km/day` },
                    { label: "Excess Mileage Fee", value: `$${vehicle.excessMileageFee}/km` },
                  ].map((spec, i) => (
                    <div key={i} className="flex justify-between py-3 border-b border-[#2a2a2a] last:border-0">
                      <span className="text-[#a0a0a0]">{spec.label}</span>
                      <span className="text-white font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "features" && (
              <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Features & Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {vehicle.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#a0a0a0] p-3 bg-[#1a1a1a] rounded-lg">
                      <Check className="w-4 h-4 text-[#d4af37] shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "terms" && (
              <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Rental Terms & Conditions</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-400 mb-1">Host's Custom Terms</p>
                      <p className="text-sm text-[#a0a0a0]">{vehicle.customTerms}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      "Minimum rental period: 24 hours",
                      "Security deposit: $5,000 (refundable)",
                      "Premium fuel only - receipts required",
                      "No smoking inside the vehicle",
                      "Vehicle must be returned clean",
                      "Late returns subject to hourly fees",
                      "Engine kill switch active after rental period expires",
                      "Full insurance coverage included",
                    ].map((term, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[#a0a0a0]">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        {term}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                  <div className="flex items-center gap-6 mb-6 flex-col sm:flex-row">
                    <div className="text-center">
                      <p className="text-5xl font-bold text-[#d4af37]">{vehicle.rating}</p>
                      <div className="flex gap-0.5 justify-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn("w-4 h-4", i < Math.floor(vehicle.rating) ? "text-[#d4af37] fill-[#d4af37]" : "text-[#666]")} />
                        ))}
                      </div>
                      <p className="text-xs text-[#a0a0a0] mt-1">{vehicle.ratingCount} reviews</p>
                    </div>
                    <div className="flex-1 space-y-2 w-full">
                      {[
                        { label: "Cleanliness", value: 5 },
                        { label: "Communication", value: 4.7 },
                        { label: "Punctuality", value: 4.8 },
                        { label: "Vehicle Condition", value: 5 },
                        { label: "Value", value: 4.6 },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <span className="text-xs text-[#a0a0a0] w-28">{item.label}</span>
                          <div className="flex-1 h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                            <div className="h-full bg-[#d4af37] rounded-full" style={{ width: `${(item.value / 5) * 100}%` }} />
                          </div>
                          <span className="text-xs text-white w-8">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {mockReviews.map((review) => (
                  <div key={review.id} className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-sm font-semibold text-[#0a0a0a]">
                        {review.raterName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{review.raterName}</p>
                        <p className="text-xs text-[#666]">{review.createdAt}</p>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn("w-3.5 h-3.5", i < review.overall ? "text-[#d4af37] fill-[#d4af37]" : "text-[#666]")} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#a0a0a0]">{review.review}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Host Info */}
            <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-xl p-6 mt-6">
              <h3 className="text-lg font-semibold text-white mb-4">Hosted by {vehicle.proName}</h3>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold text-xl">
                  {vehicle.proName.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{vehicle.proName}</p>
                  <div className="flex items-center gap-3 text-sm text-[#a0a0a0]">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]" /> {vehicle.proRating} rating
                    </span>
                    <span>{vehicle.proTotalVehicles} vehicles</span>
                  </div>
                  {vehicle.proVerified && (
                    <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                      <Shield className="w-3 h-3" /> Verified Host · Identity Confirmed
                    </p>
                  )}
                </div>
                <button className="px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] rounded-lg hover:bg-white/5 text-sm">
                  Contact Host
                </button>
              </div>
            </div>
          </div>

          {/* ─── Right Column — Booking Card ─── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-6">
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-[#d4af37]">${vehicle.basePrice}</span>
                  <span className="text-[#a0a0a0]">/day</span>
                </div>

                {/* Dates */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm text-[#a0a0a0] mb-2">Pickup Date & Time</label>
                    <input
                      type="datetime-local"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={new Date().toISOString().slice(0, 16)}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#a0a0a0] mb-2">Return Date & Time</label>
                    <input
                      type="datetime-local"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      min={startDate || new Date().toISOString().slice(0, 16)}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50 text-sm"
                    />
                  </div>
                </div>

                {/* Service Type */}
                <div className="mb-6">
                  <label className="block text-sm text-[#a0a0a0] mb-2">{config.serviceLabel}</label>
                  <div className="grid gap-2">
                    {config.serviceOptions.map((option) => {
                      const optionValue = option.toUpperCase().replace(/ /g, "_");
                      const isSelected = serviceType === optionValue;
                      const hasService = getServiceAvailability(option, vehicle);
                      const extraPrice = hasService ? getServicePrice(optionValue, vehicle) : 0;

                      return (
                        <button
                          key={option}
                          onClick={() => hasService && setServiceType(optionValue)}
                          disabled={!hasService}
                          className={cn(
                            "px-4 py-3 rounded-xl text-sm font-medium transition-all text-left flex items-center justify-between",
                            isSelected
                              ? "bg-[#d4af37] text-[#0a0a0a]"
                              : hasService
                              ? "bg-[#1a1a1a] text-[#a0a0a0] border border-[#2a2a2a] hover:border-[#d4af37]/30"
                              : "bg-[#1a1a1a]/50 text-[#666] border border-[#2a2a2a] cursor-not-allowed"
                          )}
                        >
                          <span>{option}</span>
                          {!hasService && <span className="text-xs">Unavailable</span>}
                          {hasService && extraPrice > 0 && <span className="text-xs">+${extraPrice}/day</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pricing Breakdown */}
                {pricing && (
                  <div className="space-y-3 mb-6 pb-6 border-b border-[#2a2a2a]">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#a0a0a0]">${vehicle.basePrice} x {pricing.days} days</span>
                      <span className="text-white">${pricing.baseTotal.toFixed(2)}</span>
                    </div>
                    {pricing.discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-400">Long-term discount</span>
                        <span className="text-emerald-400">-${pricing.discount.toFixed(2)}</span>
                      </div>
                    )}
                    {pricing.serviceFee > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[#a0a0a0]">Service fee</span>
                        <span className="text-white">${pricing.serviceFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-[#a0a0a0]">Platform fee (15%)</span>
                      <span className="text-white">${pricing.platformFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#a0a0a0]">Security deposit</span>
                      <span className="text-white">${pricing.securityDeposit.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold pt-3 border-t border-[#2a2a2a]">
                      <span className="text-white">Total</span>
                      <span className="text-[#d4af37] text-xl">${pricing.total.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                {/* Terms */}
                <label className="flex items-start gap-3 mb-6 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-[#2a2a2a] bg-[#1a1a1a] text-[#d4af37] accent-[#d4af37]"
                  />
                  <span className="text-xs text-[#a0a0a0]">
                    I agree to the <Link href="#" className="text-[#d4af37] hover:underline">Terms of Service</Link>,
                    the host's <Link href="#" className="text-[#d4af37] hover:underline">rental agreement</Link>,
                    and understand that engine kill will activate if I exceed the rental period.
                  </span>
                </label>

                <button
                  onClick={() => setShowBookingModal(true)}
                  disabled={!startDate || !endDate || !termsAccepted}
                  className="w-full py-4 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {pricing ? `Book Now — $${pricing.total.toFixed(2)}` : "Select Dates to Book"}
                </button>

                <div className="mt-4 space-y-2">
                  <p className="text-xs text-[#666] text-center flex items-center justify-center gap-1">
                    <Shield className="w-3 h-3" /> Your payment is held securely until pickup
                  </p>
                  <p className="text-xs text-[#666] text-center flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" /> Free cancellation up to 48 hours before
                  </p>
                </div>
              </div>

              {/* Engine Kill Warning */}
              <div className="mt-4 p-4 bg-red-500/5 border border-red-500/20 rounded-xl">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-red-400 mb-1">Engine Kill Protection</p>
                    <p className="text-xs text-[#a0a0a0]">
                      If the rental period expires without renewal, the vehicle engine will be remotely disabled
                      after a 2-hour grace period with countdown warnings.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Booking Modal ─── */}
      {showBookingModal && pricing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111111]/90 backdrop-blur-md border border-[#2a2a2a] rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Confirm Booking</h2>
            <p className="text-[#a0a0a0] text-sm mb-6">Review your booking details before confirming</p>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-[#a0a0a0]">Vehicle</span>
                <span className="text-white font-medium">{vehicle.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#a0a0a0]">Dates</span>
                <span className="text-white">{pricing.days} days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#a0a0a0]">Service</span>
                <span className="text-white">{serviceType.replace(/_/g, " ")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#a0a0a0]">Pickup</span>
                <span className="text-white text-right">{vehicle.pickupLocation.address}</span>
              </div>
              <div className="pt-3 border-t border-[#2a2a2a] space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">Subtotal</span>
                  <span className="text-white">${pricing.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">Platform Fee</span>
                  <span className="text-white">${pricing.platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">Security Deposit</span>
                  <span className="text-white">${pricing.securityDeposit.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-lg pt-3 border-t border-[#2a2a2a]">
                <span className="text-white">Total</span>
                <span className="text-[#d4af37]">${pricing.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl mb-6">
              <p className="text-xs text-amber-400 flex items-center gap-1 mb-1">
                <Info className="w-3 h-3" /> Wallet Required
              </p>
              <p className="text-xs text-[#a0a0a0]">
                You need sufficient wallet balance to complete this booking. The security deposit will be held
                and released after vehicle return inspection.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowBookingModal(false)}
                className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                Confirm & Pay
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

/* ─────────────── Helper ─────────────── */
function SpecItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
        <Icon className="w-5 h-5 text-[#d4af37]" />
      </div>
      <div>
        <p className="text-xs text-[#666]">{label}</p>
        <p className="text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
}