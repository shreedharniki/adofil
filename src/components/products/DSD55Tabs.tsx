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

export default function DSD55Tabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <section className="mt-10">

      {/* Tabs */}

      <div className="overflow-hidden rounded-t-xl border border-slate-200 bg-white">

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

      <div className="rounded-b-xl border-x border-b border-slate-200 bg-white p-8">

        {/* OVERVIEW */}

        {activeTab === "Overview" && (

          <div className="space-y-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Product Overview
            </h2>

            <p className="leading-8 text-slate-600">
              The ADOfil DSD55 Digital Dispensing Controller provides
              accurate timing, repeatable dispensing cycles and
              programmable operating modes for industrial dispensing
              applications.
            </p>

            <p className="leading-8 text-slate-600">
              It is designed to work with pneumatic dispensing valves
              for adhesives, sealants, lubricants and other industrial
              fluids.
            </p>

          </div>

        )}

        {/* FEATURES */}

        {activeTab === "Features" && (

          <div className="grid gap-4 md:grid-cols-2">

            {[
              "Digital Timer Control",
              "High Repeatability",
              "Manual / Auto Mode",
              "Easy Parameter Setting",
              "Industrial Grade Design",
              "User Friendly Interface",
              "Stable Dispensing Control",
              "Compatible with Pneumatic Valves",
            ].map((feature) => (

              <div
                key={feature}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition hover:border-[#0099D8]"
              >
                ✓ {feature}
              </div>

            ))}

          </div>

        )}

        {/* SPECIFICATIONS */}

        {activeTab === "Specifications" && (

          <div className="overflow-hidden rounded-xl border border-slate-200">

            <table className="w-full border-collapse">

              <tbody>

                {[
                  ["Controller Type","Digital"],
                  ["Operation","Manual / Auto"],
                  ["Display","Digital"],
                  ["Timer","Programmable"],
                  ["Output","Pneumatic Valve"],
                  ["Power Supply","24V DC"],
                  ["Mounting","Desktop"],
                  ["Applications","Fluid Dispensing"],
                  ["Construction","Industrial Grade"],
                  ["Repeatability","High"],
                ].map(([label,value],index)=>(

                  <tr
                    key={label}
                    className={index%2===0 ? "bg-white":"bg-slate-50"}
                  >

                    <td className="w-1/3 border-b border-slate-200 px-6 py-4 font-semibold">
                      {label}
                    </td>

                    <td className="border-b border-slate-200 px-6 py-4 text-slate-600">
                      {value}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* APPLICATIONS */}
                {activeTab === "Applications" && (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Electronics Assembly",
                description:
                  "Precise dispensing control for PCB assembly and electronic manufacturing.",
              },
              {
                title: "Automotive Manufacturing",
                description:
                  "Reliable adhesive dispensing for automotive production lines.",
              },
              {
                title: "Medical Devices",
                description:
                  "Controlled dispensing for medical and laboratory applications.",
              },
              {
                title: "Industrial Assembly",
                description:
                  "Accurate fluid dispensing for bonding and sealing processes.",
              },
              {
                title: "Packaging Industry",
                description:
                  "Repeatable dispensing for automated packaging equipment.",
              },
              {
                title: "Automation Systems",
                description:
                  "Easy integration with dispensing robots and production systems.",
              },
            ].map((application) => (

              <div
                key={application.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:border-[#0099D8] hover:bg-white"
              >

                <h3 className="text-lg font-semibold text-slate-900">
                  {application.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {application.description}
                </p>

              </div>

            ))}

          </div>

        )}

        {/* DOWNLOADS */}

        {activeTab === "Downloads" && (

          <div>

            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Downloads
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              {[
                {
                  title: "Product Brochure",
                  description: "Complete product catalogue and features",
                  type: "PDF",
                  file: "/brochures/dsd55-brochure.pdf",
                },
                {
                  title: "Technical Datasheet",
                  description: "Technical specifications and dimensions",
                  type: "PDF",
                  file: "#",
                },
                {
                  title: "MSDS",
                  description: "Material Safety Data Sheet",
                  type: "PDF",
                  file: "#",
                },
                {
                  title: "CAD Drawing",
                  description: "3D CAD model",
                  type: "ZIP",
                  file: "#",
                },
                {
                  title: "User Manual",
                  description: "Installation and operating manual",
                  type: "PDF",
                  file: "#",
                },
              ].map((item) => (

                <a
                  key={item.title}
                  href={item.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#0099D8] hover:shadow-lg"
                >

                  <div>

                    <h3 className="text-xl font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-slate-600">
                      {item.description}
                    </p>

                    <span className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-1 text-sm font-semibold">
                      {item.type}
                    </span>

                  </div>

                  <div className="rounded-xl bg-[#0099D8] px-7 py-3 font-semibold text-white transition group-hover:bg-[#007BB5]">
                    Download
                  </div>

                </a>

              ))}

            </div>

          </div>

        )}

        {/* FAQ */}

        {activeTab === "FAQ" && (

          <div className="space-y-8">

            <div className="rounded-xl border border-slate-200 p-6">

              <h3 className="text-lg font-semibold text-slate-900">
                What is the DSD55 used for?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                The DSD55 Digital Dispensing Controller is designed for
                accurate control of pneumatic dispensing valves in industrial
                adhesive and fluid dispensing applications.
              </p>

            </div>

            <div className="rounded-xl border border-slate-200 p-6">

              <h3 className="text-lg font-semibold text-slate-900">
                Can the dispensing time be programmed?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Yes. The dispensing timer is fully programmable to provide
                repeatable and consistent dispensing cycles.
              </p>

            </div>

            <div className="rounded-xl border border-slate-200 p-6">

              <h3 className="text-lg font-semibold text-slate-900">
                Which dispensing valves are compatible?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                The controller supports a wide range of pneumatic dispensing
                valves for adhesives, sealants, lubricants and other industrial
                fluids.
              </p>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}