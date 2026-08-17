import Navbar from "@/components/layout/Navbar";
import ProductSidebar from "@/components/products/ProductSidebar";
import DynamicMixerValveHero from "@/components/products/DynamicMixerValveHero";
import DynamicMixerValveTabs from "@/components/products/DynamicMixerValveTabs";

export default function DynamicMixerValvePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Breadcrumb */}

          <div className="mb-8 text-sm text-slate-500">

            Home
            <span className="mx-2">/</span>

            Products
            <span className="mx-2">/</span>

            Dispensing Valves
            <span className="mx-2">/</span>

            <span className="font-medium text-slate-700">
              Dynamic Mixer Valve
            </span>

          </div>

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

            {/* Sidebar */}

            <ProductSidebar />

            {/* Main Content */}

            <div className="space-y-8">

              <DynamicMixerValveHero />

              <DynamicMixerValveTabs />

            </div>

          </div>

        </div>

      </main>

    </>
  );
}