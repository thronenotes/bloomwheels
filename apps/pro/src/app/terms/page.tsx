import { Metadata } from "next";
import { Car, DollarSign, Shield, FileCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | BloomWheels Pro",
  description: "Terms for vehicle owners on BloomWheels Pro.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-stone-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent mb-8">
          Pro Terms of Service
        </h1>
        <div className="space-y-6">
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Car className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-semibold">Vehicle Requirements</h2>
            </div>
            <p className="text-stone-300">
              All listed vehicles must be legally registered, insured, and pass our inspection. Vehicles must be 2010 or newer and have no outstanding recalls.
            </p>
          </section>
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-5 h-5 text-red-400" />
              <h2 className="text-xl font-semibold">Revenue Share</h2>
            </div>
            <p className="text-stone-300">
              BloomWheels takes a 15% platform fee on each booking. Owners receive payouts weekly via bank transfer or Stripe. Owners are responsible for taxes on earned income.
            </p>
          </section>
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-orange-400" />
              <h2 className="text-xl font-semibold">Insurance</h2>
            </div>
            <p className="text-stone-300">
              Owners must maintain comprehensive insurance. BloomWheels provides supplemental coverage during active rentals. Claims must be filed within 48 hours of incident.
            </p>
          </section>
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <FileCheck className="w-5 h-5 text-yellow-400" />
              <h2 className="text-xl font-semibold">Listing Accuracy</h2>
            </div>
            <p className="text-stone-300">
              Misleading photos, incorrect pricing, or hidden fees result in listing suspension. All descriptions and photos must reflect the actual vehicle condition.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}