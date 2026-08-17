import { Metadata } from "next";
import { Car, TrendingUp, Globe, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "About | BloomWheels Pro",
  description: "Turn your car into a revenue stream with BloomWheels Pro.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-stone-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent mb-4">
          BloomWheels Pro
        </h1>
        <p className="text-stone-400 mb-8 text-lg">
          The easiest way to monetize your vehicle. List once, earn forever.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Car, label: "List in Minutes", desc: "Upload photos, set price, go live" },
            { icon: TrendingUp, label: "Maximize Income", desc: "Smart pricing based on demand" },
            { icon: Globe, label: "Wide Reach", desc: "Access thousands of renters" },
            { icon: Zap, label: "Instant Payouts", desc: "Weekly transfers to your bank" },
          ].map((item) => (
            <div key={item.label} className="bg-stone-900/50 border border-stone-800 rounded-xl p-5">
              <item.icon className="w-8 h-8 text-amber-400 mb-3" />
              <h3 className="font-semibold text-lg">{item.label}</h3>
              <p className="text-stone-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}