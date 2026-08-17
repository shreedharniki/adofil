import Image from "next/image";
import Link from "next/link";

interface Product {
  name: string;
  slug: string;
  image: string;
  description: string;
}

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({
  products,
}: ProductGridProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">

      {products.map((product) => (

        <div
          key={product.slug}
          className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:border-[#0099D8] hover:shadow-lg"
        >

          {/* Image */}

          <div className="relative flex h-64 items-center justify-center overflow-hidden border-b border-slate-200 bg-[#F8FAFC]">

            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-6 transition duration-300 group-hover:scale-105"
            />

          </div>

          {/* Content */}

          <div className="p-6">

            <h3 className="text-xl font-bold text-slate-900">

              {product.name}

            </h3>

            <p className="mt-3 text-[15px] leading-7 text-slate-600">

              {product.description}

            </p>

            {/* Technical Highlights */}

            <div className="mt-6 border-t border-slate-200 pt-5">

              <div className="flex justify-between py-2 text-sm">

                <span className="text-slate-500">

                  Motion

                </span>

                <span className="font-semibold">

                  XYZ

                </span>

              </div>

              <div className="flex justify-between py-2 text-sm">

                <span className="text-slate-500">

                  Repeatability

                </span>

                <span className="font-semibold">

                  ±0.02 mm

                </span>

              </div>

              <div className="flex justify-between py-2 text-sm">

                <span className="text-slate-500">

                  Application

                </span>

                <span className="font-semibold">

                  Adhesive

                </span>

              </div>

            </div>

            <Link
              href={`/products/${product.slug}`}
              className="mt-6 inline-flex items-center rounded-lg border border-[#0099D8] px-6 py-3 font-semibold text-[#0099D8] transition hover:bg-[#0099D8] hover:text-white"
            >

              View Product →

            </Link>

          </div>

        </div>

      ))}

    </div>
  );
}