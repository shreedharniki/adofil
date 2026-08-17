import Image from "next/image";

export default function MixPro50Hero() {
  return (
    <section className="mt-8">

      <div className="grid items-start gap-8 lg:grid-cols-[30%_70%]">

        {/* =========================
            Product Image Card
        ========================= */}

        <div className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="relative h-[340px] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">

            <Image
              src="/images/products/mixpro50.png"
              alt="MIXPRO50 Meter Mix Dispensing System"
              fill
              priority
              sizes="(max-width:1024px)100vw,380px"
              className="object-contain p-4"
            />

          </div>

          <div className="mt-5">

            <h3 className="text-2xl font-bold text-slate-900">
              MIXPRO50
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Meter Mix Dispensing System
            </p>

          </div>

        </div>

        {/* =========================
            Product Information
        ========================= */}

        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">

          <span className="inline-flex rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">

            METER MIX DISPENSING SYSTEM

          </span>

          <h1 className="mt-5 text-5xl font-bold leading-tight text-slate-900">

            MIXPRO50

          </h1>

          <p className="mt-8 text-lg leading-9 text-slate-600">

            ADOfil MIXPRO50 is a precision two-component meter mix
            dispensing system engineered for accurate metering,
            mixing and dispensing of epoxy, polyurethane,
            silicone and other two-component materials used in
            industrial bonding, sealing, gasketing and potting.

          </p>

          {/* Features */}

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">

                Precision Metering

              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">

                Dynamic Mixing Technology

              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">

                High Accuracy Dispensing

              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                ✓
              </div>

              <span className="text-lg font-medium text-slate-700">

                Continuous Industrial Operation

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
              href="/brochures/mixpro50-brochure.pdf"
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
                Meter Mix Dispensing System
              </h4>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Material Type
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                Two Component (2K)
              </h4>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Mixing Method
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                Dynamic Mixer
              </h4>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-slate-500">
                Applications
              </p>

              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                Bonding • Sealing • Gasketing
              </h4>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}