"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  User, Mail, Phone, MapPin, Camera,
  Bell, Shield, CreditCard, Save, Key,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  status: string;
  emailVerified: boolean;
  createdAt: string;
}

export default function ProSettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<ProUser | null>(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "" });

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "business", label: "Business Info", icon: Shield },
    { id: "payments", label: "Payouts", icon: CreditCard },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Key },
  ];

  useEffect(() => {
    fetch("/api/settings", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.replace("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          setForm({
            firstName: data.user.firstName || "",
            lastName: data.user.lastName || "",
            phone: data.user.phone || "",
          });
        }
      })
      .catch(() => toast.error("Failed to load settings"))
      .finally(() => setLoading(false));
  }, [router]);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save");
      setUser(data.user);
      toast.success("Profile updated!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="glass rounded-2xl p-12 text-center text-[#a0a0a0]">
        Loading settings...
      </div>
    );
  }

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
                    {user?.firstName?.[0]?.toUpperCase() || "P"}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full flex items-center justify-center hover:bg-[#2a2a2a]">
                    <Camera className="w-4 h-4 text-[#a0a0a0]" />
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {user ? `${user.firstName} ${user.lastName}` : "Pro Host"}
                  </h3>
                  <p className="text-sm text-[#a0a0a0]">
                    Pro Host since {user ? new Date(user.createdAt).toLocaleDateString() : "—"}
                  </p>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full mt-1",
                      user?.status === "ACTIVE"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    )}
                  >
                    <Shield className="w-3 h-3" /> {user?.status || "PENDING"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">First Name</label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Last Name</label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
                    <input
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a]/60 border border-[#2a2a2a] rounded-xl text-[#a0a0a0] cursor-not-allowed"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:outline-none focus:border-[#d4af37]/50"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f4e4ba] transition-colors disabled:opacity-50"
                >
                  <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "business" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-white">Business Information</h3>
              <p className="text-sm text-[#a0a0a0]">
                Business KYC details can be submitted once KYC document uploads are enabled.
              </p>
              <div className="p-4 bg-[#1a1a1a] rounded-xl flex items-center gap-2 text-sm text-[#a0a0a0]">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                Account Status: <span className="text-white font-medium">{user?.status || "PENDING"}</span>
              </div>
            </motion.div>
          )}

          {activeTab === "payments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white">Payout Settings</h3>
              <p className="text-sm text-[#a0a0a0]">
                Connect your payout bank account to receive automatic transfers after completed rentals.
              </p>
            </motion.div>
          )}

          {activeTab === "notifications" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white">Notification Preferences</h3>
              {[
                { label: "New Booking Requests", desc: "Get notified when a client requests a booking" },
                { label: "Booking Confirmations", desc: "Receive confirmation when a booking is paid" },
                { label: "Payout Notifications", desc: "Get notified when payouts are processed" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-[#666]">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-[#2a2a2a] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4af37]" />
                  </label>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white">Security Settings</h3>
              <p className="text-sm text-[#a0a0a0]">
                Password updates and 2FA will be available in the next release.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}