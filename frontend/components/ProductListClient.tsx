"use client";

export default function ProductListClient({ products }: { products: any[] }) {
  const addToCart = (p: any) => {
    const savedCart = localStorage.getItem("glow-cart");
    const currentCart = savedCart ? JSON.parse(savedCart) : [];
    const newCart = [...currentCart, p];
    localStorage.setItem("glow-cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdate"));
    alert(`${p.name} added to cart!`);
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {products.map((item: any) => (
        <div key={item.id} className="bg-white p-4 rounded-[30px] shadow-sm border border-pink-50 hover:shadow-lg transition-all">
          <img src={item.image_link} className="w-full h-40 object-cover rounded-2xl mb-4" alt="" />
          <h4 className="text-[10px] font-bold text-gray-800 line-clamp-2 mb-2 uppercase tracking-tighter">{item.name}</h4>
          <p className="text-pink-400 font-bold mb-4 text-sm">${item.price}</p>
          <button
            onClick={() => addToCart(item)}
            className="w-full py-3 bg-gray-900 text-white text-[9px] rounded-full uppercase font-bold hover:bg-pink-400 transition-all shadow-md"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}