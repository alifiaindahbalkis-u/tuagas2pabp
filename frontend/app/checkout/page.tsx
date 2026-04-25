"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [selectedPayment, setSelectedPayment] = useState("");

  // Mengambil data keranjang dari local storage saat halaman dimuat
  useEffect(() => {
    const savedCart = localStorage.getItem("glow-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Menghitung total harga produk secara otomatis
  const totalPrice = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);

  // memvalidasi dan memproses pembayaran
  const handlePayment = () => {
    if (!selectedPayment) {
      alert("Waduh Alifia, pilih metode pembayarannya dulu ya! ✨");
      return;
    }
    alert(`Pembayaran dengan ${selectedPayment} sebesar $${totalPrice.toFixed(2)} berhasil diproses!`);
  };

  // Fungsi pembatalan: OK ke Home, Cancel tetap di Payment
  const handleCancel = () => {
    if (confirm("Anda, yakin ingin membatalkan pesanan ini?")) {
      // JIKA PENCET OK:
      localStorage.removeItem("glow-cart");
      window.location.href = "/";
    }
    // JIKA PENCET CANCEL: Tidak melakukan apa-apa (tetap di halaman)
  };

  return (
    <div className="min-h-screen bg-pink-50/20 text-gray-800 font-sans">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-serif text-center mb-12 font-bold uppercase tracking-widest italic">Order Summary</h1>

        {cart.length === 0 ? (
          <div className="text-center p-16 bg-white rounded-[40px] shadow-sm border border-pink-100">
            <p className="text-gray-400 italic mb-8">Keranjang kamu masih kosong, Alifia.</p>
            <Link href="/products" className="bg-pink-400 text-white px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-pink-500 transition-all">
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-10">

            {/* Ringkasan Pesanan (Review Items) */}
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-pink-100">
              <h3 className="font-bold mb-6 text-xs uppercase tracking-[0.3em] text-pink-400 border-b pb-3">Review Items</h3>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm border-b border-gray-50 pb-2">
                    <span className="text-gray-800 font-semibold truncate w-40">{item.name}</span>
                    <span className="font-bold text-gray-900">${parseFloat(item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 text-2xl font-serif font-bold text-pink-500 flex justify-between italic">
                <span>Total Amount</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Informasi Pembayaran (Payment Info) */}
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-pink-100 h-fit">
              <h3 className="font-bold mb-8 text-xs uppercase tracking-[0.3em] text-pink-400 border-b pb-3">Payment Info</h3>

              <div className="space-y-4 mb-8">
                {['Virtual Account', 'Credit Card', 'E-Wallet'].map((m) => (
                  <div
                    key={m}
                    onClick={() => setSelectedPayment(m)}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${selectedPayment === m
                        ? 'border-pink-400 bg-pink-50 text-pink-600 shadow-inner'
                        : 'border-gray-50 text-gray-600 hover:border-pink-100'
                      }`}
                  >
                    {m}
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="space-y-3">
                <button
                  onClick={handlePayment}
                  className="w-full py-4 bg-gray-900 text-white rounded-full font-bold uppercase text-[10px] tracking-[0.4em] hover:bg-pink-400 shadow-xl transition-all"
                >
                  COMPLETE PAYMENT
                </button>

                <button
                  onClick={handleCancel}
                  className="w-full py-3 bg-white text-gray-400 border border-gray-100 rounded-full font-bold uppercase text-[9px] tracking-[0.3em] hover:text-red-400 hover:border-red-100 transition-all"
                >
                  BATALKAN PEMBAYARAN
                </button>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}