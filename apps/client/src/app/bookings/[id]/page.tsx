"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowLeft, Calendar, MapPin, Clock, AlertTriangle, 
  CheckCircle, Star, MessageSquare, FileText, Camera,
  RotateCcw, XCircle, Shield, Car, Ship, Plane, Anchor,
  Wind, Bus, Bike, Gem, Timer, Zap, Phone, Upload
} from "lucide-react";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Ship, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind, RV: Bus, MOTORCYCLE: Bike, SPECIALTY: Gem,
};

const mockBooking = {
  id: "bw-1",
  bookingNumber: "BW-2024-0001",
  vehicle: {
    id: "1",
    name: "Rolls-Royce Phantom",
    make: "Rolls-Royce",
    model: "Phantom",
    year: 2024,
    category: "CAR",
    images: ["https://images.unsplash.com/photo-1563720223185-11003d516935?w=800"],
    licensePlate: "DUBAI-777",
    color: "Black",
  },
  proName: "Prestige Motors",
  proPhone: "+971-50-123-4567",
  status: "ACTIVE",
  serviceType: "SELF_DRIVE",
  startDate: "2024-01-20T09:00:00Z",
  endDate: "2024-01-25T18:00:00Z",
  originalEndDate: "2024-01-25T18:00:00Z",
  totalAmount: 8500,
  basePrice: 1200,
  days: 5,
  discount: 0,
  platformFee: 1275,
  securityDeposit: 5000,
  paidAmount: 8500,
  pickupLocation: { address: "Downtown Dubai, UAE", lat: 25.2048, lng: 55.2708 },
  returnLocation: { address: "Downtown Dubai, UAE", lat: 25.2048, lng: 55.2708 },
  termsAccepted: true,
  iotEnabled: true,
  countdownActive: false,
  timeRemaining: { days: 2, hours: 14, minutes: 32 },
  canExtend: true,
  canCancel: false,
  canReturn: true,
  rating: null,
};

export default function BookingDetailPage() {
  const params = useParams();
  const [showExtendModal, setShowExtendModal] = useState(false);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [extendDays, setExtendDays] = useState(1);
  const [returnPhotos, setReturnPhotos] = useState<string[]>([]);
  const [returnNotes, setReturnNotes] = useState("");
  const [activeSection, setActiveSection] = useState("details");

  const booking = mockBooking;
  const CategoryIcon = categoryIcons[booking.vehicle.category] || Car;
  const isActive = ["ACTIVE", "EXTENDED"].includes(booking.status);
  const isCompleted = booking.status === "COMPLETED";

  const extendCost = extendDays * booking.basePrice;
  const extendTotal = extendCost + (extendCost * 0.15); // +15% platform fee

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <Link href="/bookings" className="flex items-center gap-2 text-[#a0a0a0] hover:text-[#d4af37] text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to bookings
        </Link>

        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs text-[#666]">Booking #{booking.bookingNumber}</span>
              <span className={cn(
                "px-3 py-1 text-xs font-semibold rounded-full",
                isActive ? "bg-emerald-500/10 text-emerald-400" : "bg-[#1a1a1a] text-[#a0a0a0]"
              )}>
                {booking.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white">{booking.vehicle.name}</h1>
            <p className="text-sm text-[#666]">{booking.vehicle.make} {booking.vehicle.model} {booking.vehicle.year}</p>
          </div>
          <div className="w-16 h-16 rounded-xl overflow-hidden">
            <img src={booking.vehicle.images[0]} alt={booking.vehicle.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Timer Banner (Active) */}
        {isActive && booking.timeRemaining && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-gradient-to-r from-emerald-500/10 to-[#1a1a1a] border border-emerald-500/20 rounded-xl mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Timer className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-emerald-400">Rental Active</p>
                  <p className="text-xs text-[#a0a0a0]">
                    {booking.timeRemaining.days}d {booking.timeRemaining.hours}h {booking.timeRemaining.minutes}m remaining
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#a0a0a0]">Engine kill activates in</p>
                <p className="text-sm font-medium text-amber-400">2h 0m after expiry</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation Tabs */}
        <div className="flex gap-1 mb-6 border-b border-[#2a2a2a]">
          {[
            { id: "details", label: "Details" },
            { id: "timeline", label: "Timeline" },
            { id: "iot", label: "Vehicle Control" },
            { id: "support", label: "Support" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={cn(
                "px-4 py-3 text-sm font-medium border-b-2 transition-colors",
                activeSection === tab.id ? "text-[#d4af37] border-[#d4af37]" : "text-[#a0a0a0] border-transparent hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Details Section */}
        {activeSection === "details" && (
          <div className="space-y-6">
            {/* Booking Info */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Booking Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoRow icon={Calendar} label="Pickup" value={new Date(booking.startDate).toLocaleString()} />
                <InfoRow icon={Calendar} label="Return" value={new Date(booking.endDate).toLocaleString()} />
                <InfoRow icon={MapPin} label="Pickup Location" value={booking.pickupLocation.address} />
                <InfoRow icon={MapPin} label="Return Location" value={booking.returnLocation.address} />
                <InfoRow icon={Car} label="Service Type" value={booking.serviceType.replace("_", " ")} />
                <InfoRow icon={Shield} label="Insurance" value="Full Coverage Included" />
              </div>
            </div>

            {/* Pricing */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Payment Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">Base rental ({booking.days} days × ${booking.basePrice})</span>
                  <span className="text-white">${(booking.days * booking.basePrice).toFixed(2)}</span>
                </div>
                {booking.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-400">Discount</span>
                    <span className="text-emerald-400">-${booking.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">Platform fee (15%)</span>
                  <span className="text-white">${booking.platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">Security deposit</span>
                  <span className="text-white">${booking.securityDeposit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-3 border-t border-[#2a2a2a]">
                  <span className="text-white">Total Paid</span>
                  <span className="text-[#d4af37]">${booking.paidAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Host Info */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Host Information</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
                  {booking.proName.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white">{booking.proName}</p>
                  <p className="text-sm text-[#a0a0a0]">{booking.vehicle.licensePlate} · {booking.vehicle.color}</p>
                </div>
                <a href={`tel:${booking.proPhone}`} className="p-3 bg-[#1a1a1a] rounded-xl hover:bg-[#d4af37]/10 transition-colors">
                  <Phone className="w-5 h-5 text-[#d4af37]" />
                </a>
                <Link href={`/messages?booking=${booking.id}`} className="p-3 bg-[#1a1a1a] rounded-xl hover:bg-[#d4af37]/10 transition-colors">
                  <MessageSquare className="w-5 h-5 text-[#d4af37]" />
                </Link>
              </div>
            </div>

            {/* Action Buttons */}
            {isActive && (
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setShowExtendModal(true)}
                  className="flex items-center justify-center gap-2 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
                >
                  <RotateCcw className="w-5 h-5" /> Extend Rental
                </button>
                <button 
                  onClick={() => setShowReturnModal(true)}
                  className="flex items-center justify-center gap-2 py-3 border border-[#2a2a2a] text-white font-bold rounded-xl hover:bg-white/5 transition-colors"
                >
                  <CheckCircle className="w-5 h-5" /> Return Vehicle
                </button>
              </div>
            )}

            {isCompleted && !booking.rating && (
              <Link 
                href={`/bookings/${booking.id}/rate`}
                className="flex items-center justify-center gap-2 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors w-full"
              >
                <Star className="w-5 h-5" /> Rate This Experience
              </Link>
            )}
          </div>
        )}

        {/* Timeline Section */}
        {activeSection === "timeline" && (
          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Booking Timeline</h3>
            <div className="space-y-6">
              {[
                { date: "Jan 15, 2024", time: "10:30 AM", title: "Booking Created", desc: "Payment processed and booking confirmed", icon: CheckCircle, color: "emerald" },
                { date: "Jan 15, 2024", time: "10:35 AM", title: "Host Notified", desc: "Prestige Motors has been notified", icon: MessageSquare, color: "blue" },
                { date: "Jan 18, 2024", time: "02:00 PM", title: "Pickup Reminder", desc: "Reminder sent for pickup on Jan 20", icon: Clock, color: "amber" },
                { date: "Jan 20, 2024", time: "09:00 AM", title: "Vehicle Picked Up", desc: "Client collected the vehicle", icon: Car, color: "emerald" },
                { date: "Jan 23, 2024", time: "03:45 PM", title: "Extension Offered", desc: "Host offered 2-day extension", icon: RotateCcw, color: "violet" },
              ].map((event, i) => {
                const Icon = event.icon;
                return (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", `bg-${event.color}-500/10`)}>
                        <Icon className={cn("w-5 h-5", `text-${event.color}-400`)} />
                      </div>
                      {i < 4 && <div className="w-0.5 h-full bg-[#2a2a2a] mt-2" />}
                    </div>
                    <div className="pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-[#666]">{event.date} · {event.time}</span>
                      </div>
                      <p className="text-sm font-medium text-white">{event.title}</p>
                      <p className="text-xs text-[#a0a0a0]">{event.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* IoT Control Section */}
        {activeSection === "iot" && (
          <div className="space-y-6">
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Vehicle Control</h3>
                  <p className="text-xs text-[#a0a0a0]">IoT-enabled remote management</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white font-medium">Engine Status</span>
                    <span className="px-2 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full">Running</span>
                  </div>
                  <p className="text-xs text-[#a0a0a0]">Vehicle engine is currently operational</p>
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white font-medium">Location</span>
                    <span className="text-xs text-[#d4af37]">Live Tracking</span>
                  </div>
                  <p className="text-xs text-[#a0a0a0]">Downtown Dubai, UAE</p>
                  <div className="mt-2 h-32 bg-[#0a0a0a] rounded-lg flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-[#2a2a2a]" />
                  </div>
                </div>

                <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-400 mb-1">Automatic Engine Kill</p>
                      <p className="text-xs text-[#a0a0a0]">
                        If the rental period expires without renewal, the engine will be automatically disabled 
                        after a 2-hour grace period. You will receive countdown warnings via push notification.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Support Section */}
        {activeSection === "support" && (
          <div className="space-y-6">
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Need Help?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Link href={`/messages?booking=${booking.id}`} className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-xl hover:bg-[#d4af37]/10 transition-colors">
                  <MessageSquare className="w-5 h-5 text-[#d4af37]" />
                  <div>
                    <p className="text-sm font-medium text-white">Chat with Host</p>
                    <p className="text-xs text-[#a0a0a0]">Message Prestige Motors</p>
                  </div>
                </Link>
                <button 
                  onClick={() => setShowDisputeModal(true)}
                  className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-xl hover:bg-red-500/10 transition-colors text-left"
                >
                  <FileText className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="text-sm font-medium text-white">Open Dispute</p>
                    <p className="text-xs text-[#a0a0a0]">Report an issue</p>
                  </div>
                </button>
                <Link href="/support" className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-xl hover:bg-[#d4af37]/10 transition-colors">
                  <Phone className="w-5 h-5 text-[#d4af37]" />
                  <div>
                    <p className="text-sm font-medium text-white">Call Support</p>
                    <p className="text-xs text-[#a0a0a0]">24/7 Bloomwheels Support</p>
                  </div>
                </Link>
                <button className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-xl hover:bg-[#d4af37]/10 transition-colors text-left">
                  <Upload className="w-5 h-5 text-[#d4af37]" />
                  <div>
                    <p className="text-sm font-medium text-white">Upload Evidence</p>
                    <p className="text-xs text-[#a0a0a0]">Photos or documents</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Extend Modal */}
      {showExtendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0,          scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-white mb-2">Extend Rental</h2>
          <p className="text-[#a0a0a0] text-sm mb-6">Add more days to your current booking</p>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Additional Days</label>
              <div className="flex items-center gap-3">
                <button onClick={() => setExtendDays(Math.max(1, extendDays - 1))} className="w-10 h-10 rounded-lg bg-[#1a1a1a] text-white hover:bg-[#2a2a2a]">-</button>
                <span className="text-2xl font-bold text-white w-12 text-center">{extendDays}</span>
                <button onClick={() => setExtendDays(extendDays + 1)} className="w-10 h-10 rounded-lg bg-[#1a1a1a] text-white hover:bg-[#2a2a2a]">+</button>
              </div>
            </div>
            
            <div className="p-4 bg-[#1a1a1a] rounded-xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#a0a0a0]">Extension fee</span>
                <span className="text-white">${extendCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#a0a0a0]">Platform fee (15%)</span>
                <span className="text-white">${(extendCost * 0.15).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t border-[#2a2a2a]">
                <span className="text-white">Total</span>
                <span className="text-[#d4af37]">${extendTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowExtendModal(false)} className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5">Cancel</button>
            <button className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba]">Pay & Extend</button>
          </div>
        </motion.div>
      </div>
    )}

    {/* Return Modal */}
    {showReturnModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-white mb-2">Return Vehicle</h2>
          <p className="text-[#a0a0a0] text-sm mb-6">Complete the return process</p>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Return Condition Photos</label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <button key={i} className="aspect-square rounded-xl bg-[#1a1a1a] border border-dashed border-[#2a2a2a] flex items-center justify-center hover:border-[#d4af37]/50">
                    <Camera className="w-5 h-5 text-[#666]" />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Return Notes</label>
              <textarea 
                value={returnNotes}
                onChange={(e) => setReturnNotes(e.target.value)}
                placeholder="Any issues, damages, or notes about the vehicle..."
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50 text-sm h-24 resize-none"
              />
            </div>

            <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Security deposit of $5,000 will be released after inspection
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowReturnModal(false)} className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5">Cancel</button>
            <button className="flex-1 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba]">Confirm Return</button>
          </div>
        </motion.div>
      </div>
    )}

    {/* Dispute Modal */}
    {showDisputeModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-white mb-2">Open Dispute</h2>
          <p className="text-[#a0a0a0] text-sm mb-6">Report an issue with this booking</p>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Reason</label>
              <select className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50 text-sm">
                <option>Vehicle condition issue</option>
                <option>Host not responsive</option>
                <option>Incorrect vehicle</option>
                <option>Safety concern</option>
                <option>Billing dispute</option>
                <option>Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Description</label>
              <textarea 
                placeholder="Describe the issue in detail..."
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50 text-sm h-24 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Evidence Photos</label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <button key={i} className="aspect-square rounded-xl bg-[#1a1a1a] border border-dashed border-[#2a2a2a] flex items-center justify-center hover:border-[#d4af37]/50">
                    <Camera className="w-5 h-5 text-[#666]" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowDisputeModal(false)} className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5">Cancel</button>
            <button className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600">Submit Dispute</button>
          </div>
        </motion.div>
      </div>
    )}
  </div>
);
}

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
return (
  <div className="flex items-start gap-3">
    <div className="w-8 h-8 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center shrink-0">
      <Icon className="w-4 h-4 text-[#d4af37]" />
    </div>
    <div>
      <p className="text-xs text-[#666]">{label}</p>
      <p className="text-sm text-white">{value}</p>
    </div>
  </div>
);
}