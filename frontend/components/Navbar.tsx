"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);

  const refreshCart = () => {
    const savedCart = localStorage.getItem("glow-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  };

  // untuk menghapus item jika user tidak jadi checkout
  const removeFromCart = (indexToRemove: number) => {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
    localStorage.setItem("glow-cart", JSON.stringify(updatedCart));

    // Trigger event 
    window.dispatchEvent(new Event("cartUpdate"));
  };

  useEffect(() => {
    refreshCart();
    window.addEventListener("cartUpdate", refreshCart);
    window.addEventListener("storage", refreshCart);
    return () => {
      window.removeEventListener("cartUpdate", refreshCart);
      window.removeEventListener("storage", refreshCart);
    };
  }, []);

  const totalPrice = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-pink-100 shadow-sm text-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold tracking-tighter text-pink-400">
          <Link href="/">GLOW & GRACE</Link>
        </div>

        <div className="hidden md:flex space-x-8 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
          <Link href="/" className="hover:text-pink-300">Home</Link>
          <Link href="/products?cat=foundation" className="hover:text-pink-300">Face</Link>
          <Link href="/products?cat=eyeliner" className="hover:text-pink-300">Eyes</Link>
          <Link href="/products?cat=lipstick" className="hover:text-pink-300">Lips</Link>
        </div>

        <div className="flex items-center space-x-5">
          <button onClick={() => setIsCartOpen(true)} className="relative text-pink-300 text-xl">
            🛒
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* SIDEBAR KERANJANG */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col animate-in slide-in-from-right">
            <div className="flex justify-between items-center mb-8 border-b border-pink-50 pb-4">
              <h2 className="text-xl font-serif italic font-bold text-gray-800">Your Bag</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-2xl text-gray-400">✕</button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-gray-400 py-10 italic">Keranjang masih kosong.</p>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="flex gap-4 border-b border-pink-50 pb-4 items-center">
                    <img src={item.image_link} className="w-14 h-14 object-cover rounded-lg bg-pink-50" alt="" />
                    <div className="flex-grow">
                      <h4 className="text-xs font-bold text-gray-800 line-clamp-1">{item.name}</h4>
                      <p className="text-pink-400 text-xs font-bold">${item.price}</p>
                    </div>
                    {/* Tombol Hapus */}
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-gray-300 hover:text-red-400 transition-colors"
                      title="Hapus barang"
                    >
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-8 pt-6 border-t border-pink-100">
                <div className="flex justify-between mb-6 font-bold text-lg text-gray-800">
                  <span>Total</span>
                  <span className="text-pink-500">${totalPrice.toFixed(2)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full py-4 bg-gray-900 text-white text-center rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-pink-400 transition-all"
                >
                  Proceed to Payment
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}