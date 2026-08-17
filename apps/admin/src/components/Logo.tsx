"use client";
import Link from "next/link";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const sizes = { sm: { icon: 20, text: "text-lg" }, md: { icon: 28, text: "text-xl" }, lg: { icon: 36, text: "text-2xl" } };
  const s = sizes[size];

  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <svg width={s.icon} height={s.icon} viewBox="0 0 24 24" fill="none" stroke="url(#adminGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="adminGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
      {showText && (
        <span className={`${s.text} font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent`}>
          BloomWheels
        </span>
      )}
    </Link>
  );
}