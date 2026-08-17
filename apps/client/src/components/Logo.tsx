"use client";

import Link from "next/link";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const sizes = {
    sm: { icon: 20, text: "text-lg" },
    md: { icon: 28, text: "text-xl" },
    lg: { icon: 36, text: "text-2xl" },
  };

  const s = sizes[size];

  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex items-center justify-center">
        <svg
          width={s.icon}
          height={s.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <circle cx="7" cy="17" r="2.5" />
          <circle cx="17" cy="17" r="2.5" />
          <path d="M2 12h2l2-5h10l2 5h2" />
          <path d="M5 12v5h14v-5" />
          <path d="M7 7l-2 5" />
          <path d="M17 7l2 5" />
        </svg>
      </div>
      {showText && (
        <span className={`${s.text} font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent`}>
          BloomWheels
        </span>
      )}
    </Link>
  );
}