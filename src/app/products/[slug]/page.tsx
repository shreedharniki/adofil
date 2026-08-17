import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products-old";
import Navbar from "@/components/layout/Navbar";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-[#0F172A] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-sm text-slate-400">
              <Link href="/products" className="hover:text-white">
                Products
              </Link>{" "}
              / {product.title}
            </p>

            <h1 className="mt-4 text-5xl font-bold text-white">
              {product.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {product.description}
            </p>
          </div>
        </section>

        {/* Product */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
            {/* Image */}
            <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-lg">
              <Image
                src={product.image}
                alt={product.title}
                width={700}
                height={700}
                className="mx-auto object-contain"
              />
            </div>

            {/* Details */}
            <div>
              <span className="rounded-full bg-[#EEF3F8] px-4 py-2 text-sm font-semibold text-[#3A5B7A]">
                {product.category}
              </span>

              <h2 className="mt-6 text-4xl font-bold text-slate-900">
                {product.title}
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                {product.description}
              </p>

              <h3 className="mt-10 text-2xl font-semibold text-slate-900">
                Key Features
              </h3>

              <ul className="mt-5 space-y-3">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <span className="text-[#0099D8]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-2xl font-semibold text-slate-900">
                Applications
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {product.applications.map((application) => (
                  <span
                    key={application}
                    className="rounded-full bg-[#F4F7FB] px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {application}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-10 inline-flex rounded-xl bg-[#0099D8] px-8 py-4 font-semibold text-white transition hover:bg-[#0085BF]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}