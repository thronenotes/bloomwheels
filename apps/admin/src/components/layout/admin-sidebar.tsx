"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Shield, LayoutDashboard, Users, Car, Calendar,
  DollarSign, MessageSquare, Settings, AlertTriangle,
  BarChart3, LogOut, Crown, Key
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/users", label: "Users", icon: Users },
  { href: "/vehicles", label: "Vehicles", icon: Car },
  { href: "/bookings", label: "Bookings", icon: Calendar },
  { href: "/transactions", label: "Transactions", icon: DollarSign },
  { href: "/disputes", label: "Disputes", icon: AlertTriangle },
  { href: "/kyc", label: "KYC Verifications", icon: Shield },
  { href: "/iot-logs", label: "IoT Logs", icon: Key },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0a0a0a] border-r border-[#2a2a2a] z-50 flex flex-col">
      <div className="p-6 border-b border-[#2a2a2a]">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Shield className="w-7 h-7 text-[#d4af37]" />
          <div>
            <span className="text-lg font-bold tracking-wider text-gold-gradient">BLOOMWHEELS</span>
            <p className="text-[10px] text-[#666] tracking-widest uppercase">Admin Control</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-[rgba(212,175,55,0.1)] text-[#d4af37] border border-[#d4af37]/20"
                  : "text-[#a0a0a0] hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-3 px-4 py-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-[#666]">Super Admin</p>
          </div>
        </div>
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}