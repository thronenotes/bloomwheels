import { Metadata } from "next";
import { Wallet, Eye, Bell, Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | BloomWheels Pro",
  description: "Privacy policy for BloomWheels Pro vehicle owners.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-stone-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent mb-8">
          Pro Privacy Policy
        </h1>
        <div className="space-y-6">
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Wallet className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-semibold">Financial Data</h2>
            </div>
            <p className="text-stone-300">
              Bank account and Stripe Connect details are encrypted and only used for payouts. We never store full card numbers.
            </p>
          </section>
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="w-5 h-5 text-red-400" />
              <h2 className="text-xl font-semibold">Renter Visibility</h2>
            </div>
            <p className="text-stone-300">
              Renters see your first name, vehicle details, and general location (city-level). Your full address and contact info are hidden until booking confirmation.
            </p>
          </section>
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Bell className="w-5 h-5 text-orange-400" />
              <h2 className="text-xl font-semibold">Notifications</h2>
            </div>
            <p className="text-stone-300">
              We send booking alerts, payout confirmations, and policy updates via email and push. You can manage notification preferences in your Pro dashboard.
            </p>
          </section>
          <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Trash2 className="w-5 h-5 text-yellow-400" />
              <h2 className="text-xl font-semibold">Account Deletion</h2>
            </div>
            <p className="text-stone-300">
              Deleting your Pro account removes listings immediately. Payout history is retained for 7 years per tax regulations. Contact support to initiate deletion.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}