"use client";
export default function ProductCard({ name, price, img, brand, onAddToCart }: any) {
  return (
    <div className="group bg-white rounded-3xl p-4 border border-pink-50 hover:shadow-xl transition-all duration-500">
      <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 bg-gray-50">
        <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-widest text-pink-300 font-bold mb-1">{brand}</p>
        <h3 className="text-sm font-medium text-gray-800 line-clamp-1 mb-2">{name}</h3>
        <p className="text-pink-400 font-bold mb-4">{price}</p>
        <button
          onClick={onAddToCart}
          className="w-full py-2 bg-pink-50 text-pink-500 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-pink-400 hover:text-white transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}