import Navbar from "@/components/layout/Navbar";

import ProductSidebar from "@/components/products/ProductSidebar";
import DSD55Hero from "@/components/products/DSD55Hero";
import DSD55Tabs from "@/components/products/DSD55Tabs";

export default function DSD55Page() {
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

            Dispensing Controllers
            <span className="mx-2">/</span>

            <span className="font-medium text-slate-700">
              DSD55 Digital Dispensing Controller
            </span>

          </div>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

            {/* Sidebar */}

            <ProductSidebar />

            {/* Main Content */}

            <div className="space-y-8">

              <DSD55Hero />

              <DSD55Tabs />

            </div>

          </div>

        </div>

      </main>

    </>
  );
}