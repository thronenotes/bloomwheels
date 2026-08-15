"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Crown, LayoutDashboard, Car, Calendar, DollarSign,
  MessageSquare, Settings, BarChart3, Shield, LogOut,
  Anchor, Plane, Wind, Bus, Bike, Gem
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/fleet", label: "My Fleet", icon: Car },
  { href: "/bookings", label: "Bookings", icon: Calendar },
  { href: "/earnings", label: "Earnings", icon: DollarSign },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/iot-control", label: "IoT Control", icon: Shield },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function ProSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0a0a0a] border-r border-[#2a2a2a] z-50 flex flex-col">
      <div className="p-6 border-b border-[#2a2a2a]">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Crown className="w-7 h-7 text-[#d4af37]" />
          <div>
            <span className="text-lg font-bold tracking-wider text-gold-gradient">BLOOMWHEELS</span>
            <p className="text-[10px] text-[#666] tracking-widest uppercase">Pro Portal</p>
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
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
            P
          </div>
          <div>
            <p className="text-sm font-medium text-white">Prestige Motors</p>
            <p className="text-xs text-[#666]">Pro Host</p>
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