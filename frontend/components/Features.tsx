export default function Features() {
  const items = [
    {
      title: "Natural Ingredients",
      desc: "Made from organic and skin-safe materials"
    },
    {
      title: "Dermatology Tested",
      desc: "Clinically tested for all skin types"
    },
    {
      title: "Eco Friendly",
      desc: "Sustainable and cruelty free production"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">
        {items.map((f, i) => (
          <div key={i} className="text-center p-8 rounded-2xl hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-rose-500 mb-3">
              {f.title}
            </h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}