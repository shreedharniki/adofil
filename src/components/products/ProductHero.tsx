import ProductGallery from "./ProductGallery";

export default function ProductHero() {
  return (
    <section className="bg-[#F8FAFC] py-10">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">

        {/* Left */}

        <ProductGallery
          productName="RD004 Desktop Dispensing Robot"
          images={[
            "/images/products/rd004.png",
            "/images/products/rd004-2.png",
            "/images/products/rd004-3.png",
            "/images/products/rd004-4.png",
          ]}
        />

        {/* Right */}

        <div className="flex flex-col justify-center">

          <span className="mb-3 inline-flex w-fit rounded-full bg-[#EAF1F6] px-4 py-2 text-xs font-semibold text-[#3A5B7A]">

            Precision Dispensing Robot

          </span>

          <h1 className="text-[48px] font-bold leading-tight text-slate-900">

            RD004 Desktop
            <br />
            Dispensing Robot

          </h1>

          <p className="mt-5 text-base leading-8 text-slate-600">

            The RD004 Desktop Dispensing Robot provides
            accurate and repeatable automated fluid
            dispensing for adhesives, sealants,
            epoxy, silicone, UV adhesive and many
            industrial dispensing applications.
            Designed for high precision,
            productivity and process consistency.

          </p>

          {/* Specification Cards */}

          <div className="mt-8 grid grid-cols-2 gap-4">

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

              <p className="text-xs uppercase tracking-wide text-slate-500">

                Working Area

              </p>

              <h3 className="mt-2 text-lg font-bold">

                300 × 300 mm

              </h3>

            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

              <p className="text-xs uppercase tracking-wide text-slate-500">

                Repeatability

              </p>

              <h3 className="mt-2 text-lg font-bold">

                ±0.02 mm

              </h3>

            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

              <p className="text-xs uppercase tracking-wide text-slate-500">

                Motion

              </p>

              <h3 className="mt-2 text-lg font-bold">

                XYZ Gantry

              </h3>

            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

              <p className="text-xs uppercase tracking-wide text-slate-500">

                Controller

              </p>

              <h3 className="mt-2 text-lg font-bold">

                Multi Axis

              </h3>

            </div>

          </div>

          {/* Applications */}

          <div className="mt-8">

            <h2 className="mb-4 text-xl font-bold text-slate-900">

              Applications

            </h2>

            <div className="flex flex-wrap gap-3">

              {[
                "Gap Filling",
                "Gasketing",
                "Bonding",
                "Potting",
              ].map((item) => (

                <span
                  key={item}
                  className="rounded-full bg-[#EAF1F6] px-4 py-2 text-xs font-medium text-[#3A5B7A]"
                >

                  {item}

                </span>

              ))}

            </div>

          </div>

          {/* Buttons */}

          <div className="mt-8 flex flex-wrap gap-4">

            <button className="rounded-lg bg-[#0099D8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#007BB5]">

              Request Quote

            </button>

            <a
              href="/downloads/rd004-brochure.pdf"
              target="_blank"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold transition hover:bg-slate-100"
            >

              Download Brochure

            </a>

          </div>
                  </div>

      </div>

    </section>
  );
}