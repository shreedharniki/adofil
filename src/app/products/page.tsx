import Navbar from "@/components/layout/Navbar";

import ProductSidebar from "@/components/products/ProductSidebar";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductGrid from "@/components/products/ProductGrid";

const robots = [
  {
    name: "RD004 Desktop Dispensing Robot",
    slug: "rd004",
    image: "/images/products/rd004.png",
    description:
      "High precision XYZ dispensing robot for automated adhesive and fluid dispensing.",
  },
  {
    name: "RD005 Desktop Dispensing Robot",
    slug: "rd005",
    image: "/images/products/rd005.png",
    description:
      "Desktop dispensing robot designed for accurate and repeatable dispensing.",
  },
  {
    name: "4-Axis Dispensing Robot",
    slug: "4-axis-dispensing-robot",
    image: "/images/products/4-axis.png",
    description:
      "Flexible 4-axis dispensing robot for complex dispensing paths.",
  },
  {
    name: "5-Axis Dispensing Robot",
    slug: "5-axis-dispensing-robot",
    image: "/images/products/5-axis.png",
    description:
      "Advanced multi-axis dispensing robot for industrial automation.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Breadcrumb */}

          <p className="mb-6 text-sm text-slate-500">
            Home / Products
          </p>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

            {/* Sidebar */}

            <ProductSidebar />

            {/* Right */}

            <div>

              <ProductCategoryHero
                title="Dispensing Robots"
                description="Explore ADOfil's complete range of precision dispensing robots engineered for automated adhesive, sealant and fluid dispensing applications."
              />

              <ProductGrid
                products={robots}
              />

            </div>

          </div>

        </div>

      </main>

    </>
  );
}