import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListClient from "@/components/ProductListClient";

async function getProducts(category?: string) {
  const typeMap: { [key: string]: string } = {
    foundation: "foundation",
    lipstick: "lipstick",
    eyeliner: "eyeliner",
  };

  const productType = category ? typeMap[category] : null;

  const url = productType
    ? `http://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline&product_type=${productType}`
    : `http://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Gagal mengambil data");
  return res.json();
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const params = await searchParams;
  const category = params?.cat;

  const products = await getProducts(category);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-serif italic text-pink-400 mb-12 uppercase tracking-widest">
          {category ? `${category} Collection` : "Our Collection"}
        </h1>

        <ProductListClient products={products} />
      </main>

      <Footer />
    </div>
  );
}