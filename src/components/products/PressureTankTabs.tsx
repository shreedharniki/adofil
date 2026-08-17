"use client";

import { useState } from "react";

const tabs = [
  "Overview",
  "Features",
  "Specifications",
  "Applications",
  "Downloads",
  "FAQ",
];

export default function PressureTankTabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <section className="mt-10">

      {/* Tabs */}

      <div className="overflow-hidden rounded-t-2xl border border-slate-200 bg-white">

        <div className="flex flex-wrap">

          {tabs.map((tab) => (

            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-semibold transition ${
                activeTab === tab
                  ? "border-b-4 border-[#0099D8] text-[#0099D8]"
                  : "text-slate-600 hover:text-[#0099D8]"
              }`}
            >
              {tab}
            </button>

          ))}

        </div>

      </div>

      {/* Content */}

      <div className="rounded-b-2xl border-x border-b border-slate-200 bg-white p-8">

        {activeTab === "Overview" && (

          <div className="space-y-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Product Overview
            </h2>

            <p className="leading-8 text-slate-600">

              ADOfil Stainless Steel Pressure Tanks are engineered
              to provide a stable and reliable pressurized material
              supply for industrial dispensing systems. They ensure
              consistent fluid delivery, improve dispensing
              accuracy and minimize production downtime.

            </p>

            <p className="leading-8 text-slate-600">

              Suitable for adhesives, sealants, epoxy resins,
              silicones, lubricants and other industrial fluids
              requiring continuous pressure-fed dispensing.

            </p>

          </div>

        )}

        {activeTab === "Features" && (

          <div className="grid gap-5 md:grid-cols-2">

            {[
              "Corrosion Resistant Stainless Steel",
              "Stable Air Pressure Regulation",
              "Quick Lid Locking Mechanism",
              "Pressure Safety Relief Valve",
              "Available in Multiple Capacities",
              "Easy Material Refilling",
              "Industrial Grade Construction",
              "Compatible with Dispensing Systems",
            ].map((feature) => (

              <div
                key={feature}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                ✓ {feature}
                
              </div>

            ))}

          </div>

        )}
                {activeTab === "Specifications" && (

          <table className="w-full border-collapse">

            <tbody>

              <tr className="border-b">
                <td className="py-4 font-semibold">Product Type</td>
                <td>Pressure Tank</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Construction Material</td>
                <td>SS304 / SS316 Stainless Steel</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Available Capacities</td>
                <td>2L, 5L, 10L, 20L, 40L & 50L</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Pressure Supply</td>
                <td>Compressed Air</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Compatible Materials</td>
                <td>Adhesives, Epoxy, Silicone, Sealants, Oils</td>
              </tr>

              <tr>
                <td className="py-4 font-semibold">Industrial Applications</td>
                <td>Fluid Supply for Dispensing Systems</td>
              </tr>

            </tbody>

          </table>

        )}

        {activeTab === "Applications" && (

          <div className="grid gap-5 md:grid-cols-2">

            {[
              "Adhesive Dispensing",
              "Sealant Dispensing",
              "Epoxy Resin Feeding",
              "Silicone Dispensing",
              "Lubricant Supply",
              "Automotive Assembly",
              "Electronics Manufacturing",
              "Industrial Fluid Handling",
            ].map((application) => (

              <div
                key={application}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                ✓ {application}
              </div>

            ))}

          </div>

        )}

        {activeTab === "Downloads" && (

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-slate-200 p-6">

              <h3 className="text-xl font-bold">
                Product Brochure
              </h3>

              <p className="mt-2 text-slate-600">
                Complete product catalogue and technical overview.
              </p>

              <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-sm">
                PDF
              </span>

              <a
                href="/brochures/pressure-tank-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-xl bg-[#0099D8] px-6 py-3 font-semibold text-white"
              >
                Download
              </a>

            </div>

            <div className="rounded-2xl border border-slate-200 p-6">

              <h3 className="text-xl font-bold">
                Technical Datasheet
              </h3>

              <p className="mt-2 text-slate-600">
                Detailed technical specifications and performance data.
              </p>

              <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-sm">
                PDF
              </span>

              <a
                href="#"
                className="mt-6 inline-flex rounded-xl bg-[#0099D8] px-6 py-3 font-semibold text-white"
              >
                Download
              </a>

            </div>

          </div>

        )}

        {activeTab === "FAQ" && (

          <div className="space-y-8">

            <div>

              <h3 className="text-lg font-bold">
                Which materials can be supplied using the pressure tank?
              </h3>

              <p className="mt-3 text-slate-600">
                Pressure tanks are suitable for adhesives, sealants,
                epoxy resins, silicone, lubricants and many other
                industrial fluids.
              </p>

            </div>

            <div>

              <h3 className="text-lg font-bold">
                What tank capacities are available?
              </h3>

              <p className="mt-3 text-slate-600">
                ADOfil offers pressure tanks in capacities ranging
                from 2 litres up to 50 litres depending on the
                application requirements.
              </p>

            </div>

            <div>

              <h3 className="text-lg font-bold">
                Can the pressure tank be integrated with dispensing systems?
              </h3>

              <p className="mt-3 text-slate-600">
                Yes. It is designed to integrate seamlessly with
                pneumatic dispensing valves, meter mix systems,
                robots and other automated dispensing equipment.
              </p>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}