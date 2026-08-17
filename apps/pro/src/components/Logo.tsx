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
      <svg width={s.icon} height={s.icon} viewBox="0 0 24 24" fill="none" stroke="url(#proGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="proGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>
        </defs>
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
      {showText && (
        <span className={`${s.text} font-bold bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent`}>
          BloomWheels Pro
        </span>
      )}
    </Link>
  );
}