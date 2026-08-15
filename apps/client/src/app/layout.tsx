import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/navbar";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bloomwheels - Luxury Vehicle Rentals",
  description: "Premium car, boat, and aircraft rentals. Managed by Bloomwheels.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#0a0a0a]`}>
        <Providers>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#1a1a1a",
                color: "#fff",
                border: "1px solid rgba(212, 175, 55, 0.2)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}