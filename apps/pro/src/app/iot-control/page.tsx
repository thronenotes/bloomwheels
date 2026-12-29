"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Zap, Power, MapPin, Clock, AlertTriangle,
  Car, Anchor, Plane, Wind, RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface IoTVehicle {
  id: string;
  name: string;
  category: string;
  iotDeviceId: string;
  status: string;
  engineStatus: string;
  location: string;
  lastSeen: string;
  batteryLevel: number;
}

const categoryIcons: Record<string, any> = {
  CAR: Car,
  BOAT: Anchor,
  YACHT: Anchor,
  AIRCRAFT: Plane,
  HELICOPTER: Wind,
};

export default function IoTControlPage() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState<IoTVehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [showKillConfirm, setShowKillConfirm] = useState(false);

  useEffect(() => {
    fetch("/api/iot", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.vehicles) {
          setVehicles(data.vehicles);
          if (data.vehicles.length > 0) setSelectedVehicle(data.vehicles[0].id);
        }
      })
      .catch(() => toast.error("Failed to load IoT vehicles"))
      .finally(() => setLoading(false));
  }, [router]);

  const vehicle = vehicles.find((v) => v.id === selectedVehicle);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">IoT Control Center</h1>
        <p className="text-[#a0a0a0]">Remote vehicle management and engine control</p>
      </div>

      {loading ? (
        <div className="glass rounded-2xl p-12 text-center text-[#a0a0a0]">
          Loading IoT devices...
        </div>
      ) : vehicles.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <Zap className="w-12 h-12 text-[#2a2a2a] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No IoT-Enabled Vehicles</h3>
          <p className="text-sm text-[#666]">
            Enable <span className="text-[#d4af37]">IoT engine kill control</span> when adding a vehicle in your Fleet to manage it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vehicle List */}
          <div className="lg:col-span-1 space-y-3">
            {vehicles.map((v, i) => {
              const CategoryIcon = categoryIcons[v.category] || Car;
              return (
                <motion.button
                  key={v.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedVehicle(v.id)}
                  className={cn(
                    "w-full glass rounded-xl p-4 text-left transition-all",
                    selectedVehicle === v.id
                      ? "ring-1 ring-[#d4af37]/50 bg-[rgba(212,175,55,0.05)]"
                      : "hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
                      <CategoryIcon className="w-5 h-5 text-[#d4af37]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{v.name}</p>
                      <div className="flex items-center gap-2 text-xs text-[#666]">
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full",
                            v.status === "ONLINE" ? "bg-emerald-400" : "bg-red-400"
                          )}
                        />
                        {v.status} · {new Date(v.lastSeen).toLocaleDateString()}
                      </div>
                    </div>
                    <div
                      className={cn(
                        "px-2 py-1 text-[10px] font-medium rounded-full",
                        v.engineStatus === "RUNNING"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-[#1a1a1a] text-[#666]"
                      )}
                    >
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
                  <div
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium",
                      vehicle.status === "ONLINE"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                    )}
                  >
                    {vehicle.status}
                  </div>
                </div>

                {/* Status Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-[#1a1a1a] rounded-xl text-center">
                    <Power
                      className={cn(
                        "w-6 h-6 mx-auto mb-2",
                        vehicle.engineStatus === "RUNNING" ? "text-emerald-400" : "text-[#666]"
                      )}
                    />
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
                    <p className="text-xs text-[#666]">Updated</p>
                    <p className="text-sm font-medium text-white">
                      {new Date(vehicle.lastSeen).toLocaleDateString()}
                    </p>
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
                    onClick={() => toast("Connect your IoT hardware webhook to send live engine commands.")}
                    className="flex items-center justify-center gap-2 py-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl hover:bg-emerald-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RotateCcw className="w-5 h-5" /> Restore Engine
                  </button>
                </div>
              </motion.div>
            ) : null}
          </div>
        </div>
      )}

      {/* Kill Confirmation Modal */}
      {showKillConfirm && vehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 max-w-md w-full"
          >
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-bold text-white text-center mb-2">Kill Engine?</h2>
            <p className="text-[#a0a0a0] text-center mb-6">
              This will send a remote disable request for{" "}
              <span className="text-white font-medium">{vehicle.name}</span>.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowKillConfirm(false)}
                className="flex-1 py-3 border border-[#2a2a2a] text-white rounded-xl hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowKillConfirm(false);
                  toast("IoT kill command requires live hardware webhook integration.");
                }}
                className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600"
              >
                Confirm Kill
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}