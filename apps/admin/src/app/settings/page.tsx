"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, Shield, DollarSign, Bell, Mail, Key,
  Save, AlertTriangle, CheckCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "payments", label: "Payments", icon: DollarSign },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-[#a0a0a0]">Configure platform settings</p>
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
          {activeTab === "general" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">General Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Platform Name</label>
                  <input type="text" defaultValue="Bloomwheels" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Support Email</label>
                  <input type="email" defaultValue="support@bloomwheels.com" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Platform Fee (%)</label>
                  <input type="number" defaultValue="15" className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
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
              <h3 className="text-lg font-semibold text-white">Payment Settings</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-white">Stripe Integration</p>
                      <p className="text-xs text-[#666]">Process card payments</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full">Connected</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-[#2a2a2a] text-white rounded-lg text-sm hover:bg-[#3a3a3a]">Configure</button>
                    <button className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm hover:bg-red-500/20">Disconnect</button>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-white">Minimum Deposit</p>
                      <p className="text-xs text-[#666]">Minimum wallet deposit amount</p>
                    </div>
                  </div>
                  <input type="number" defaultValue="100" className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-white">Maximum Deposit</p>
                      <p className="text-xs text-[#666]">Maximum wallet deposit amount</p>
                    </div>
                  </div>
                  <input type="number" defaultValue="50000" className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50" />
                </div>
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
                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                      <p className="text-xs text-[#666]">Require 2FA for admin access</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-[#2a2a2a] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4af37]"></div>
                    </label>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1a1a] rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Engine Kill Grace Period</p>
                      <p className="text-xs text-[#666]">Hours before engine kill activates</p>
                    </div>
                    <input type="number" defaultValue="2" className="w-20 px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-center focus:outline-none focus:border-[#d4af37]/50" />
                  </div>
                </div>

                <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-400">Danger Zone</p>
                      <p className="text-xs text-[#a0a0a0] mt-1">Changing security settings affects all users immediately.</p>
                    </div>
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

          {activeTab === "notifications" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Notification Settings</h3>
              
              <div className="space-y-4">
                {[
                  { label: "New Booking Alerts", desc: "Notify admins of new bookings", icon: Bell },
                  { label: "Dispute Notifications", desc: "Alert when disputes are opened", icon: AlertTriangle },
                  { label: "KYC Submissions", desc: "Notify on new KYC applications", icon: Shield },
                  { label: "System Alerts", desc: "Critical system notifications", icon: Key },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="p-4 bg-[#1a1a1a] rounded-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-[#d4af37]" />
                          <div>
                            <p className="text-sm font-medium text-white">{item.label}</p>
                            <p className="text-xs text-[#666]">{item.desc}</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-[#2a2a2a] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4af37]"></div>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}