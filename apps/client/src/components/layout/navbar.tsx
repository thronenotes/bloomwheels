"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search, Wallet, Calendar, MessageSquare, User, Bell, ChevronDown, Crown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", icon: Search },
  { href: "/vehicles", label: "Vehicles", icon: Search },
  { href: "/bookings", label: "My Bookings", icon: Calendar },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/messages", label: "Messages", icon: MessageSquare },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Crown className="w-7 h-7 text-[#d4af37]" />
            <span className="text-xl font-bold tracking-wider text-gold-gradient">BLOOMWHEELS</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive ? "text-[#d4af37] bg-[rgba(212,175,55,0.1)]" : "text-[#a0a0a0] hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-[#a0a0a0] hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/auth/register" className="px-5 py-2 text-sm font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-lg hover:bg-[#f4e4ba] transition-colors">
              Get Started
            </Link>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-white/5">
            {mobileOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-[#2a2a2a]">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#a0a0a0] hover:text-white hover:bg-white/5">
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-[#2a2a2a]">
              <Link href="/auth/login" className="block px-4 py-3 text-sm font-medium text-[#a0a0a0] hover:text-white">Sign In</Link>
              <Link href="/auth/register" className="block mx-4 mt-2 px-4 py-3 text-center text-sm font-semibold bg-[#d4af37] text-[#0a0a0a] rounded-lg">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}