"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Settings, Shield, DollarSign, Bell, Key,
  Save, AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("general");
  const [platformName, setPlatformName] = useState("BloomWheels");
  const [supportEmail, setSupportEmail] = useState("support@bloomwheels.com");
  const [platformFee, setPlatformFee] = useState("15");

  useEffect(() => {
    fetch("/api/dashboard", { credentials: "include" }).then((res) => {
      if (res.status === 401) router.replace("/auth/login");
    });
  }, [router]);

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "payments", label: "Payments", icon: DollarSign },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const handleSave = (section: string) => {
    toast.success(`${section} preferences saved for this session.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-[#a0a0a0]">Configure platform settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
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

        <div className="lg:col-span-3">
          {activeTab === "general" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">General Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Platform Name</label>
                  <input
                    type="text"
                    value={platformName}
                    onChange={(e) => setPlatformName(e.target.value)}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Support Email</label>
                  <input
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Platform Fee (%)</label>
                  <input
                    type="number"
                    value={platformFee}
                    onChange={(e) => setPlatformFee(e.target.value)}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => handleSave("General")}
                  className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "payments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Payment Settings</h3>
              <p className="text-sm text-[#a0a0a0]">
                Payment gateway keys are managed via environment variables in your Vercel deployment.
              </p>
              <div className="flex justify-end">
                <button
                  onClick={() => handleSave("Payment")}
                  className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Security Settings</h3>
              <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-400">Admin Session Guard</p>
                  <p className="text-xs text-[#a0a0a0] mt-1">
                    Only `ADMIN` and `SUPER_ADMIN` JWT cookies are accepted by Admin API routes.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "notifications" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Notification Settings</h3>
              {[
                { label: "New Booking Alerts", desc: "Notify admins of new bookings", icon: Bell },
                { label: "Dispute Notifications", desc: "Alert when disputes are opened", icon: AlertTriangle },
                { label: "KYC Submissions", desc: "Notify on new KYC applications", icon: Shield },
                { label: "System Alerts", desc: "Critical system notifications", icon: Key },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="p-4 bg-[#1a1a1a] rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#d4af37]" />
                      <div>
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs text-[#666]">{item.desc}</p>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#d4af37]" />
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}