import { Metadata } from "next";
import { Lock, Eye, Database, Share2, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | BloomWheels",
  description: "How BloomWheels collects, uses, and protects your personal data.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Privacy Policy
          </h1>
          <p className="text-zinc-400 text-lg">Last updated: August 2026</p>
        </div>

        <div className="space-y-12">
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl font-semibold">Data We Collect</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed mb-4">
              To provide our car rental services, we collect:
            </p>
            <ul className="text-zinc-300 space-y-2 list-disc list-inside">
              <li>Name, email, phone number, and address</li>
              <li>Driver's license details and verification documents</li>
              <li>Payment information (processed securely via Stripe)</li>
              <li>GPS location data during active rentals (for safety & recovery)</li>
              <li>Vehicle telemetry and IoT data (engine status, mileage)</li>
            </ul>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-semibold">How We Use Your Data</h2>
            </div>
            <ul className="text-zinc-300 space-y-2 list-disc list-inside">
              <li>Process bookings and verify identity</li>
              <li>Enable remote engine control for overdue rentals</li>
              <li>Send booking confirmations and reminders</li>
              <li>Improve our platform and prevent fraud</li>
              <li>Comply with legal and insurance requirements</li>
            </ul>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-semibold">Data Security</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              We use industry-standard encryption (TLS 1.3), secure PostgreSQL databases hosted on Neon, 
              and JWT-based authentication. Your payment details are never stored on our servers — 
              Stripe handles all payment processing.
            </p>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Share2 className="w-6 h-6 text-violet-400" />
              <h2 className="text-2xl font-semibold">Third-Party Sharing</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              We do not sell your personal data. We only share data with:
            </p>
            <ul className="text-zinc-300 space-y-2 list-disc list-inside mt-4">
              <li>Stripe (payment processing)</li>
              <li>Insurance partners (for coverage verification)</li>
              <li>Law enforcement (when legally required)</li>
            </ul>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-6 h-6 text-rose-400" />
              <h2 className="text-2xl font-semibold">Your Rights</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              You have the right to access, correct, or delete your personal data at any time. 
              Contact us at <span className="text-emerald-400">privacy@bloomwheels.com</span> for data requests.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}