"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="flex flex-col items-center justify-center py-32 px-6 text-center">
        <div className="w-24 h-24 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center text-5xl mb-8 animate-bounce">
          ✓
        </div>
        <h1 className="text-4xl font-serif text-gray-800 mb-4 italic">Payment Successful!</h1>
        <p className="text-gray-500 mb-10 max-w-sm">
          Terima kasih sudah berbelanja di Glow & Grace. Pesanan Anda sedang kami siapkan dengan penuh cinta.
        </p>
        <Link href="/" className="bg-gray-900 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-pink-400 transition-all">
          Back to Home
        </Link>
      </main>
    </div>
  );
}