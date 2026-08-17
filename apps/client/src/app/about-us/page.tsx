import { Metadata } from "next";
import { Car, Users, Zap, Globe, Award, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | BloomWheels",
  description: "Learn about BloomWheels — the future of car rentals.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent mb-6">
            Drive the Future
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            BloomWheels is redefining car rentals with smart IoT integration, 
            seamless booking, and vehicles that feel like yours.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Car, label: "Vehicles", value: "500+" },
            { icon: Users, label: "Happy Renters", value: "12K+" },
            { icon: Globe, label: "Cities", value: "8" },
            { icon: Award, label: "Rating", value: "4.9" },
          ].map((stat) => (
            <div key={stat.label} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center">
              <stat.icon className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why BloomWheels?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-emerald-500/50 transition-colors">
            <Zap className="w-10 h-10 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Smart Engine Control</h3>
            <p className="text-zinc-400 leading-relaxed">
              Our IoT-enabled fleet lets owners and admins remotely monitor and control 
              vehicles for safety and security.
            </p>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-colors">
            <Car className="w-10 h-10 text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Premium Fleet</h3>
            <p className="text-zinc-400 leading-relaxed">
              From economy to luxury, every vehicle is inspected, cleaned, and maintained 
              to the highest standards.
            </p>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-violet-500/50 transition-colors">
            <Heart className="w-10 h-10 text-violet-400 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Renter-First</h3>
            <p className="text-zinc-400 leading-relaxed">
              24/7 support, flexible cancellation, and transparent pricing with no hidden fees. 
              We put renters first.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to hit the road?</h2>
        <p className="text-zinc-400 text-lg mb-8">
          Join thousands of drivers who trust BloomWheels for their journeys.
        </p>
        <a
          href="/vehicles"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
        >
          <Car className="w-5 h-5" />
          Browse Vehicles
        </a>
      </section>
    </main>
  );
}