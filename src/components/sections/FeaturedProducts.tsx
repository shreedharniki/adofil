import Image from "next/image";
import Link from "next/link";
import Container from "../layout/Container";
import { products } from "@/data/products-old";

export default function FeaturedProducts() {
  return (
    <section className="bg-[#EEF3F8] py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#3A5B7A] shadow-sm">
            Featured Products
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Precision Dispensing Solutions
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore ADOfil's range of industrial dispensing equipment designed
            for precision, repeatability and production efficiency.
          </p>
        </div>

        {/* Product Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Product Image */}
              <div className="relative flex h-44 items-center justify-center bg-white">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={170}
                  height={170}
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4 rounded-full bg-[#EEF3F8] px-3 py-1 text-[11px] font-semibold text-[#2B6CB0]">
                  {product.category}
                </div>
              </div>

              {/* Product Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  {product.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {product.shortDescription}
                </p>

                <div className="mt-4 inline-flex items-center font-semibold text-[#0099D8] transition-all duration-300 group-hover:translate-x-2">
                  View Product →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}