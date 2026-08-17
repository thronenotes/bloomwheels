import { Metadata } from "next";
import { Car, Shield, Clock, CreditCard, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | BloomWheels",
  description: "Terms and conditions for using BloomWheels car rental services.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Terms of Service
          </h1>
          <p className="text-zinc-400 text-lg">Last updated: August 2026</p>
        </div>

        <div className="space-y-12">
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Car className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl font-semibold">Rental Agreement</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              By renting a vehicle through BloomWheels, you agree to return the vehicle in the same condition 
              it was received, with a full tank of fuel (or at the same level), and within the agreed rental period. 
              Late returns incur additional hourly charges.
            </p>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-semibold">Insurance & Liability</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              All BloomWheels rentals include basic insurance coverage. Renters are responsible for any damage 
              caused by negligence, reckless driving, or violation of traffic laws. Comprehensive coverage 
              upgrades are available at checkout.
            </p>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-semibold">Cancellation Policy</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              Cancellations made 24 hours before pickup are fully refundable. Cancellations within 24 hours 
              receive a 50% refund. No-shows are charged the full rental amount.
            </p>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="w-6 h-6 text-violet-400" />
              <h2 className="text-2xl font-semibold">Payments & Deposits</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              A security deposit is held on your card during the rental period and released 3–5 business days 
              after return, pending inspection. All major credit and debit cards are accepted.
            </p>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-rose-400" />
              <h2 className="text-2xl font-semibold">Prohibited Uses</h2>
            </div>
            <ul className="text-zinc-300 space-y-2 list-disc list-inside">
              <li>Off-road driving or racing</li>
              <li>Transporting illegal goods</li>
              <li>Sub-leasing the vehicle to third parties</li>
              <li>Driving under the influence of alcohol or drugs</li>
              <li>Using the vehicle for commercial purposes without approval</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}