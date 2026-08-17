import Image from "next/image";

export default function DynamicMixerValveHero() {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      <div className="grid lg:grid-cols-[420px_1fr]">

        {/* Product Image */}

        <div className="border-r border-slate-200 bg-slate-50">

          <div className="relative h-[560px] w-full">

            <Image
              src="/images/products/dynamic-mixer-valve.png"
              alt="Dynamic Mixer Valve"
              fill
              priority
              sizes="(max-width:1024px) 100vw, 420px"
              className="object-contain object-center p-4"
            />

          </div>

        </div>

        {/* Product Details */}

        <div className="p-10">

          <span className="inline-flex rounded-full bg-[#EAF1F6] px-4 py-2 text-sm font-semibold text-[#0099D8]">
            Two Component Dispensing Valve
          </span>

          <h1 className="mt-5 text-4xl font-bold text-slate-900">
            Dynamic Mixer Valve
          </h1>

          <p className="mt-6 text-[16px] leading-8 text-slate-600">
            ADOfil Dynamic Mixer Valve is engineered for precise dispensing
            and dynamic mixing of two-component materials including epoxy,
            polyurethane, silicone and structural adhesives. It delivers
            excellent mixing quality, consistent dispensing performance and
            reliable operation for demanding industrial applications.
          </p>

          {/* Key Highlights */}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

              <h4 className="font-semibold text-slate-900">
                Dynamic Mixing
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Uniform material mixing
              </p>

            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

              <h4 className="font-semibold text-slate-900">
                2K Materials
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Epoxy, PU & Silicone
              </p>

            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

              <h4 className="font-semibold text-slate-900">
                Precision Dispensing
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Stable bead quality
              </p>

            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

              <h4 className="font-semibold text-slate-900">
                Industrial Design
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Reliable production use
              </p>

            </div>

          </div>

          {/* Action Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#0099D8] px-7 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#007BB5]"
            >
              Request Quote
            </a>

            <a
              href="/brochure/dynamic-mixer-valve-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-7 py-3 font-semibold text-slate-700 transition-all duration-300 hover:border-[#0099D8] hover:bg-[#F5FAFD] hover:text-[#0099D8]"
            >
              Download Brochure
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}