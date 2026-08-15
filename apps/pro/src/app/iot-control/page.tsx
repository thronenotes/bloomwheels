"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap, Power, MapPin, Clock, AlertTriangle, CheckCircle,
  Car, Anchor, Plane, Wind, Play, Square, RotateCcw
} from "lucide-react";
import { cn } from "@/lib/utils";

const mockVehicles = [
  { id: "v1", name: "Rolls-Royce Phantom", category: "CAR", iotDeviceId: "IOT-001", status: "ONLINE", engineStatus: "RUNNING", location: "Downtown Dubai, UAE", lastSeen: "2 min ago", batteryLevel: 87 },
  { id: "v2", name: "Lamborghini Huracán", category: "CAR", iotDeviceId: "IOT-002", status: "ONLINE", engineStatus: "RUNNING", location: "Dubai Marina, UAE", lastSeen: "5 min ago", batteryLevel: 92 },
  { id: "v3", name: "Ferretti 780", category: "YACHT", iotDeviceId: "IOT-003", status: "ONLINE", engineStatus: "STOPPED", location: "Monaco Marina", lastSeen: "1 hour ago", batteryLevel: 65 },
  { id: "v5", name: "Airbus H160", category: "HELICOPTER", iotDeviceId: "IOT-005", status: "OFFLINE", engineStatus: "STOPPED", location: "New York Heliport", lastSeen: "3 hours ago", batteryLevel: 0 },
];

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Anchor, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind,
};

export default function IoTControlPage() {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [showKillConfirm, setShowKillConfirm] = useState(false);

  const vehicle = mockVehicles.find(v => v.id === selectedVehicle);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">IoT Control Center</h1>
        <p className="text-[#a0a0a0]">Remote vehicle management and engine control</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle List */}
        <div className="lg:col-span-1 space-y-3">
          {mockVehicles.map((v, i) => {
            const CategoryIcon = categoryIcons[v.category] || Car;
            return (
              <motion.button
                key={v.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedVehicle(v.id)}
                className={cn(
                  "w-full glass rounded-xl p-4 text-left transition-all",
                  selectedVehicle === v.id ? "ring-1 ring-[#d4af37]/50 bg-[rgba(212,175,55,0.05)]" : "hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
                    <CategoryIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{v.name}</p>
                    <div className="flex items-center gap-2 text-xs text-[#666]">
                      <span className={cn(
                        "w-2 h-2 rounded-full",
                        v.status === "ONLINE" ? "bg-emerald-400" : "bg-red-400"
                      )} />
                      {v.status} · {v.lastSeen}
                    </div>
                  </div>
                  <div className={cn(
                    "px-2 py-1 text-[10px] font-medium rounded-full",
                    v.engineStatus === "RUNNING" ? "bg-emerald-500/10 text-emerald-400" : "bg-[#1a1a1a] text-[#666]"
                  )}>
                    {v.engineStatus}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Control Panel */}
        <div className="lg:col-span-2">
          {vehicle ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-6 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">{vehicle.name}</h2>
                  <p className="text-sm text-[#666]">Device ID: {vehicle.iotDeviceId}</p>
                </div>
                <div className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium",
                  vehicle.status === "ONLINE" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                )}>
                  {vehicle.status}
                </div>
              </div>

              {/* Status Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#1a1a1a] rounded-xl text-center">
                  <Power className={cn("w-6 h-6 mx-auto mb-2", vehicle.engineStatus === "RUNNING" ? "text-emerald-400" : "text-[#666]")} />
                  <p className="text-xs text-[#666]">Engine</p>
                  <p className="text-sm font-medium text-white">{vehicle.engineStatus}</p>
                </div>
                <div className="p-4 bg-[#1a1a1a] rounded-xl text-center">
                  <MapPin className="w-6 h-6 text-[#d4af37] mx-auto mb-2" />
                  <p className="text-xs text-[#666]">Location</p>
                  <p className="text-sm font-medium text-white truncate">{vehicle.location}</p>
                </div>
                <div className="p-4 bg-[#1a1a1a] rounded-xl text-center">
                  <Clock className="w-6 h-6 text-[#d4af37] mx-auto mb-2" />
                  <p className="text-xs text-[#666]">Last Seen</p>
                  <p className="text-sm font-medium text-white">{vehicle.lastSeen}</p>
                </div>
                <div className="p-4 bg-[#1a1a1a] rounded-xl text-center">
                  <Zap className="w-6 h-6 text-[#d4af37] mx-auto mb-2" />
                  <p className="text-xs text-[#666]">Battery</p>
                  <p className="text-sm font-medium text-white">{vehicle.batteryLevel}%</p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-48 bg-[#1a1a1a] rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-[#2a2a2a] mx-auto mb-2" />
                  <p className="text-sm text-[#666]">Live GPS Tracking</p>
                  <p className="text-xs text-[#444]">{vehicle.location}</p>
                </div>
              </div>

              {/* Control Actions */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setShowKillConfirm(true)}
                  disabled={vehicle.engineStatus === "STOPPED"}
                  className="flex items-center justify-center gap-2 py-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl hover:bg-red-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Power className="w-5 h-5" /> Kill Engine Now
                </button>
                <button
                  disabled={vehicle.engineStatus === "RUNNING"}
                  className="flex items-center justify-center gap-2 py-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl hover:bg-emerald-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-5 h-5" /> Restore Engine
                </button>
              </div>

              {/* Schedule Kill */}
              <div className="p-4 bg-[#1a1a1a] rounded-xl">
                <h4 className="text-sm font-medium text-white mb-3">Schedule Engine Kill</h4>
                <div className="flex gap-3">
                  <input
                    type="datetime-local"
                    className="flex-1 px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white text-sm focus:outline-none focus:border-[#d4af37]/50"
                  />
                  <button className="px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                    Schedule
                  </button>
                </div>
                <p className="text-xs text-[#666] mt-2">
                  Engine will be disabled automatically at the scheduled time with a 2-hour countdown warning.
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="glass rounded-2xl p-12 text-center">
              <Zap className="w-12 h-12 text-[#2a2a2a] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">Select a Vehicle</h3>
              <p className="text-sm text-[#666]">Choose a vehicle from the list to view IoT controls</p>
            </div>
          )}
        </div>
      </div>

      {/* Kill Confirmation Modal */}
      {showKillConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-8 max-w-md w-full">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-bold text-white text-center mb-2">Kill Engine?</h2>
            <p className="text-[#a0a0a0] text-center mb-6">
              This will immediately disable the engine of <span className="text-white font-medium">{vehicle?.name}</span>. 
              The client will be notified and a countdown will begin.
            </p>
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl mb-6">
              <p className="text-xs text-red-400 text-center">
                This action cannot be undone without client confirmation and may trigger a dispute.
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowKillConfirm(false)} className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5">
                Cancel
              </button>
              <button className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600">
                Confirm Kill
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}