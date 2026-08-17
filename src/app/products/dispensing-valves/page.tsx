import Navbar from "@/components/layout/Navbar";
import ProductSidebar from "@/components/products/ProductSidebar";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductGrid from "@/components/products/ProductGrid";

const valves = [
  {
    name: "Dynamic Mixer Valve",
    slug: "dynamic-mixer-valve",
    image: "/images/products/dynamic-mixer-valve.png",
    description:
      "High-performance dynamic mixer valve for accurate two-component material dispensing in bonding, sealing, potting and gasketing applications.",
  },
];

export default function DispensingValvesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-6 py-10">

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

            <ProductSidebar />

            <div>

              <ProductCategoryHero
                title="Dispensing Valves"
                description="ADOfil dispensing valves provide precise and repeatable fluid control for adhesives, sealants, epoxies, silicones, polyurethane and other industrial materials."
              />

              <ProductGrid products={valves} />

            </div>

          </div>

        </div>
      </main>
    </>
  );
}