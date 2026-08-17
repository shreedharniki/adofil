"use client";

import { useState } from "react";

const tabs = [
  "Overview",
  "Key Features",
  "Technical Specifications",
  "Downloads",
  "FAQ",
];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <section className="bg-[#F8FAFC] py-16">
      <div className="mx-auto max-w-7xl">

        {/* Tabs */}

        <div className="overflow-hidden rounded-t-3xl border border-slate-200 bg-white">

          <div className="flex flex-wrap">

            {tabs.map((tab) => (

              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-5 text-lg font-semibold transition-all duration-300 ${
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

        <div className="rounded-b-3xl border-x border-b border-slate-200 bg-white p-10">

          {/* OVERVIEW */}

          {activeTab === "Overview" && (

            <div className="space-y-8">

              <h2 className="text-3xl font-bold">
                Product Overview
              </h2>

              <p className="leading-8 text-slate-600">
                RD004 Desktop Dispensing Robot is designed for
                high-speed precision dispensing applications
                requiring excellent repeatability and process
                consistency.
              </p>

              <p className="leading-8 text-slate-600">
                Suitable for dispensing epoxy, silicone,
                grease, UV adhesive, sealants and other
                industrial fluids across electronics,
                automotive and general manufacturing.
              </p>

            </div>

          )}

          {/* KEY FEATURES */}

          {activeTab === "Key Features" && (

            <div className="grid gap-5 md:grid-cols-2">

              {[
                "XYZ Gantry Motion",
                "High Repeatability",
                "Industrial Construction",
                "Easy Programming",
                "Precision Dispensing",
                "Compact Desktop Design",
                "Supports Multiple Dispensing Valves",
                "High Production Efficiency",
              ].map((item) => (

                <div
                  key={item}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  ✓ {item}
                </div>

              ))}

            </div>

          )}

          {/* TECHNICAL SPECIFICATIONS */}

          {activeTab === "Technical Specifications" && (

            <table className="w-full border-collapse">

              <tbody>

                <tr className="border-b">
                  <td className="py-4 font-semibold">
                    Working Area
                  </td>
                  <td>300 × 300 mm</td>
                </tr>

                <tr className="border-b">
                  <td className="py-4 font-semibold">
                    Repeatability
                  </td>
                  <td>±0.02 mm</td>
                </tr>

                <tr className="border-b">
                  <td className="py-4 font-semibold">
                    Axis
                  </td>
                  <td>XYZ</td>
                </tr>

                <tr className="border-b">
                  <td className="py-4 font-semibold">
                    Drive
                  </td>
                  <td>Stepper Motor</td>
                </tr>

                <tr className="border-b">
                  <td className="py-4 font-semibold">
                    Controller
                  </td>
                  <td>Multi Axis</td>
                </tr>

                <tr className="border-b">
                  <td className="py-4 font-semibold">
                    Power Supply
                  </td>
                  <td>230 VAC</td>
                </tr>

                <tr>
                  <td className="py-4 font-semibold">
                    Installation
                  </td>
                  <td>Desktop</td>
                </tr>

              </tbody>

            </table>

          )}
                    {activeTab === "Downloads" && (

            <div className="grid gap-6 md:grid-cols-2">

              {[
                {
                  title: "Product Brochure",
                  description: "Complete product catalogue and features",
                  type: "PDF",
                  file: "/downloads/rd004-brochure.pdf",
                },
                {
                  title: "Technical Datasheet",
                  description: "Technical specifications and dimensions",
                  type: "PDF",
                  file: "/downloads/rd004-tds.pdf",
                },
                {
                  title: "MSDS",
                  description: "Material Safety Data Sheet",
                  type: "PDF",
                  file: "/downloads/rd004-msds.pdf",
                },
                {
                  title: "CAD Drawing",
                  description: "3D CAD model",
                  type: "ZIP",
                  file: "/downloads/rd004-cad.zip",
                },
                {
                  title: "User Manual",
                  description: "Installation and operating manual",
                  type: "PDF",
                  file: "/downloads/rd004-manual.pdf",
                },
              ].map((item) => (

                <a
                  key={item.title}
                  href={item.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#0099D8] hover:shadow-lg"
                >

                  <div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {item.description}
                    </p>

                    <span className="mt-3 inline-block rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold">
                      {item.type}
                    </span>

                  </div>

                  <div className="rounded-xl bg-[#0099D8] px-5 py-3 font-semibold text-white">
                    Download
                  </div>

                </a>

              ))}

            </div>

          )}

          {activeTab === "FAQ" && (

            <div className="space-y-8">

              <div className="rounded-2xl border border-slate-200 p-6">

                <h3 className="text-xl font-bold">
                  What materials can RD004 dispense?
                </h3>

                <p className="mt-3 leading-8 text-slate-600">
                  RD004 is suitable for epoxy, silicone, UV adhesive,
                  grease, sealants and many other industrial dispensing
                  materials.
                </p>

              </div>

              <div className="rounded-2xl border border-slate-200 p-6">

                <h3 className="text-xl font-bold">
                  Can it integrate with ADOfil dispensing valves?
                </h3>

                <p className="mt-3 leading-8 text-slate-600">
                  Yes. RD004 is fully compatible with ADOfil dispensing
                  valves, controllers and dispensing accessories.
                </p>

              </div>

              <div className="rounded-2xl border border-slate-200 p-6">

                <h3 className="text-xl font-bold">
                  Is operator training required?
                </h3>

                <p className="mt-3 leading-8 text-slate-600">
                  The robot is designed with an intuitive programming
                  interface, and ADOfil provides installation and
                  application support.
                </p>

              </div>

            </div>

          )}

        </div>

      </div>

    </section>

  );
}