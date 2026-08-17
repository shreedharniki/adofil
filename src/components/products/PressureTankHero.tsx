import Image from "next/image";

export default function PressureTankHero() {
  return (
    <section className="mt-8">

      <div className="grid items-start gap-8 lg:grid-cols-[30%_70%]">

        {/* ==========================================
            Product Image Card
        ========================================== */}

        <div className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="relative h-[340px] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">

            <Image
              src="/images/products/pressure-tank.png"
              alt="Stainless Steel Pressure Tank"
              fill
              priority
              sizes="(max-width:1024px)100vw,380px"
              className="object-contain p-4"
            />

          </div>

          <div className="mt-5">

            <h3 className="text-2xl font-bold text-slate-900">
              Stainless Steel Pressure Tank
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Material Supply System
            </p>

          </div>

        </div>

        {/* ==========================================
            Product Information
        ========================================== */}

        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">

          <span className="inline-flex rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">

            MATERIAL SUPPLY SYSTEM

          </span>

          <h1 className="mt-5 text-5xl font-bold leading-tight text-slate-900">

            Stainless Steel
            <br />
            Pressure Tank

          </h1>

          <p className="mt-8 text-lg leading-9 text-slate-600">

            ADOfil Stainless Steel Pressure Tanks are designed for
            reliable pressurized material feeding in industrial
            dispensing applications. Manufactured from corrosion-
            resistant stainless steel, they provide stable material
            pressure for consistent adhesive, sealant, epoxy,
            silicone and fluid dispensing operations.

          </p>

          {/* Key Features */}

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">
                Stainless Steel Construction
              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">
                Stable Material Pressure
              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">
                Available in Multiple Capacities
              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">
                Easy Pressure Regulation
              </span>

            </div>

          </div>

          {/* Buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#0099D8] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#007BB5]"
            >
              Request Quote
            </a>

            <a
              href="/brochures/pressure-tank-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition-all duration-300 hover:border-[#0099D8] hover:text-[#0099D8]"
            >
              Download Brochure
            </a>

          </div>

          {/* Technical Highlights */}

          <div className="mt-12 grid grid-cols-2 gap-x-10 gap-y-8 border-t border-slate-200 pt-10">

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Product Category
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                Material Supply System
              </h4>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Material
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                Stainless Steel (SS304 / SS316)
              </h4>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Capacity
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                2L • 5L • 10L • 20L • 40L • 50L
              </h4>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Applications
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                Adhesives • Sealants • Epoxy • Silicone
              </h4>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}