import Navbar from "@/components/layout/Navbar";

import ProductSidebar from "@/components/products/ProductSidebar";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductGrid from "@/components/products/ProductGrid";

const controllers = [
  {
    name: "DSD55 Digital Dispensing Controller",
    slug: "dsd55",
    image: "/images/products/dsd55.png",
    description:
      "High-precision digital dispensing controller with programmable dispensing modes and an intuitive touch interface.",
  },
];

export default function DispensingControllersPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Breadcrumb */}

          <p className="mb-6 text-sm text-slate-500">
            Home / Products / Dispensing Controllers
          </p>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

            {/* Sidebar */}

            <ProductSidebar />

            {/* Right Section */}

            <div>

              <ProductCategoryHero
                title="Dispensing Controllers"
                description="Explore ADOfil's advanced digital dispensing controllers designed for precise control of pneumatic dispensing systems. Our controllers deliver repeatable dispensing performance with programmable dispensing parameters for a wide range of industrial applications."
              />

              <ProductGrid
                products={controllers}
              />

            </div>

          </div>

        </div>

      </main>

    </>
  );
}