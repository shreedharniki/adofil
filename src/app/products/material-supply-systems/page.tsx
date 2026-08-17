import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Material Supply Systems | ADOfil",
  description:
    "Industrial material supply systems including pressure tanks and fluid supply equipment.",
};

const products = [
  {
    name: "Stainless Steel Pressure Tank",
    slug: "pressure-tank",
    image: "/images/products/pressure-tank.png",
    description:
      "Pressurized stainless steel material supply tank for industrial dispensing applications.",
  },
];

export default function MaterialSupplySystemsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-slate-900">
          Material Supply Systems
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          ADOfil Material Supply Systems provide reliable and
          consistent fluid feeding for industrial dispensing
          applications. Designed for adhesives, sealants, epoxy,
          silicone and other industrial materials.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {products.map((product) => (

          <Link
            key={product.slug}
            href={`/products/material-supply-systems/${product.slug}`}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >

            <div className="relative h-72 bg-slate-50">

              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-6 transition duration-300 group-hover:scale-105"
              />

            </div>

            <div className="p-6">

              <h2 className="text-2xl font-bold text-slate-900">
                {product.name}
              </h2>

              <p className="mt-3 text-slate-600">
                {product.description}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </main>
  );
}