export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center bg-gradient-to-br from-pink-100 via-white to-rose-100">
      <div className="max-w-3xl px-6">
        <h1 className="text-6xl font-bold text-rose-600 mb-6 leading-tight">
          Reveal Your Natural Beauty
        </h1>

        <p className="text-lg text-gray-600 mb-10">
          Premium skincare crafted with organic ingredients to nourish,
          protect, and glow your skin every single day.
        </p>

        <button className="bg-rose-500 text-white px-8 py-4 rounded-full text-lg hover:bg-rose-600 transition shadow-lg">
          Explore Collection
        </button>
      </div>
    </section>
  );
}