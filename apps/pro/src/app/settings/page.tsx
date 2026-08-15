"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, User, Mail, Phone, MapPin, Camera,
  Bell, Shield, CreditCard, Save, Key
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProSettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "business", label: "Business Info", icon: Shield },
    { id: "payments", label: "Payouts", icon: CreditCard },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Key },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-[#a0a0a0]">Manage your Pro account settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                  activeTab === tab.id
                    ? "bg-[rgba(212,175,55,0.1)] text-[#d4af37] border border-[#d4af37]/20"
                    : "text-[#a0a0a0] hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "profile" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] text-2xl font-bold">
                    P
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full flex items-center justify-center hover:bg-[#2a2a2a]">
                    <Camera className="w-4 h-4 text-[#a0a0a0]" />
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Prestige Motors</h3>
                  <p className="text-sm text-[#a0a0a0]">Pro Host since Nov 2023</p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs rounded-full mt-1">
                    <Shield className="w-3 h-3" /> Verified
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">First Name</label>
                  <input type="text" defaultValue="Prestige" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Last Name</label>
                  <input type="text" defaultValue="Motors" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
                    <input type="email" defaultValue="prestige@example.com" className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
                    <input type="tel" defaultValue="+971-50-123-4567" className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "business" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Business Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Business Name</label>
                  <input type="text" defaultValue="Prestige Motors LLC" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Business Registration Number</label>
                  <input type="text" defaultValue="TRN-123456789" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Business Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
                    <input type="text" defaultValue="Downtown Dubai, UAE" className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Tax ID / VAT Number</label>
                  <input type="text" defaultValue="VAT-987654321" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
              </div>

              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <p className="text-sm text-emerald-400 flex items-center gap-1">
                  <Shield className="w-4 h-4" /> KYC Verified on Nov 18, 2023
                </p>
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "payments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Payout Settings</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-white">Bank Transfer</p>
                      <p className="text-xs text-[#666]">Primary payout method</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full">Active</span>
                  </div>
                  <p className="text-sm text-[#a0a0a0]">**** **** **** 4521</p>
                  <p className="text-xs text-[#666] mt-1">Emirates NBD · Dubai, UAE</p>
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl opacity-50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium text-white">PayPal</p>
                      <p className="text-xs text-[#666]">Secondary method</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-[#2a2a2a] text-[#666] rounded-full">Not Connected</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Minimum Auto-Payout</label>
                  <input type="number" defaultValue="5000" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                  <p className="text-xs text-[#666] mt-1">Automatic payout when balance reaches this amount</p>
                </div>

                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Payout Schedule</label>
                  <select className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50">
                    <option>Weekly (Every Monday)</option>
                    <option>Bi-weekly</option>
                    <option>Monthly</option>
                    <option>Manual Only</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "notifications" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Notification Preferences</h3>
              
              <div className="space-y-4">
                {[
                  { label: "New Booking Requests", desc: "Get notified when a client requests a booking" },
                  { label: "Booking Confirmations", desc: "Receive confirmation when a booking is paid" },
                  { label: "Extension Requests", desc: "Alert when client wants to extend rental" },
                  { label: "Dispute Alerts", desc: "Immediate notification when a dispute is opened" },
                  { label: "Payout Notifications", desc: "Get notified when payouts are processed" },
                  { label: "Marketing Updates", desc: "Receive tips and platform updates" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-[#666]">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-[#2a2a2a] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4af37]"></div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Security Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Current Password</label>
                  <input type="password" placeholder="Enter current password" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">New Password</label>
                  <input type="password" placeholder="Enter new password" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Confirm New Password</label>
                  <input type="password" placeholder="Confirm new password" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#d4af37]/50" />
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                      <p className="text-xs text-[#666]">Add an extra layer of security</p>
                    </div>
                    <button className="px-4 py-2 bg-[#d4af37] text-[#0a0a0a] text-sm font-medium rounded-lg hover:bg-[#f4e4ba]">
                      Enable
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Login History</p>
                      <p className="text-xs text-[#666]">View recent login activity</p>
                    </div>
                    <button className="px-4 py-2 border border-[#2a2a2a] text-[#a0a0a0] text-sm rounded-lg hover:bg-white/5">
                      View
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                  <Save className="w-4 h-4" /> Update Password
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}