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

export default function DynamicMixerValveTabs() {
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

        {/* Overview */}

        {activeTab === "Overview" && (

          <div className="space-y-6">

            <h2 className="text-2xl font-bold">
              Product Overview
            </h2>

            <p className="leading-8 text-slate-600">
              The ADOfil Dynamic Mixer Valve is designed for accurate
              metering, dynamic mixing and precision dispensing of
              two-component materials. It ensures excellent mixing
              quality while maintaining a stable and repeatable flow
              throughout demanding production environments.
            </p>

            <p className="leading-8 text-slate-600">
              It is suitable for dispensing epoxy, polyurethane,
              silicone, structural adhesives and other reactive
              materials used in bonding, sealing, gasketing,
              encapsulation and potting applications.
            </p>

          </div>

        )}

        {/* Features */}

        {activeTab === "Features" && (

          <div className="grid gap-4 md:grid-cols-2">

            {[
              "Dynamic Mixing Technology",
              "Accurate Two Component Dispensing",
              "Excellent Mixing Quality",
              "High Precision Flow Control",
              "Continuous Industrial Operation",
              "Compact Mechanical Design",
              "Easy Integration with Automation",
              "Low Maintenance Construction",
            ].map((feature) => (

              <div
                key={feature}
                className="rounded-lg border border-slate-200 bg-slate-50 p-5"
              >
                ✓ {feature}
              </div>

            ))}

          </div>

        )}

        {/* Specifications */}

        {activeTab === "Specifications" && (

          <div className="overflow-hidden rounded-xl border border-slate-200">

            <table className="w-full border-collapse">

              <tbody>

                {[
                  ["Valve Type","Dynamic Mixer Valve"],
                  ["Mixing Method","Dynamic Mixing"],
                  ["Material Type","Two Component (2K)"],
                  ["Drive System","Motor Driven"],
                  ["Dispensing Mode","Continuous"],
                  ["Suitable Materials","Epoxy, PU, Silicone"],
                  ["Mix Ratio","Application Dependent"],
                  ["Flow Control","Precision Metering"],
                  ["Mounting","Robot / Automation System"],
                  ["Construction","Industrial Grade"],
                  ["Maintenance","Low Maintenance"],
                  ["Applications","Bonding • Gasketing • Potting"],
                ].map(([label, value], index) => (

                  <tr
                    key={label}
                    className={
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50"
                    }
                  >

                    <td className="w-1/3 border-b border-slate-200 px-6 py-4 font-semibold text-slate-900">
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

        {/* Applications */}
                {activeTab === "Applications" && (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Automotive Bonding",
                description:
                  "High-strength structural adhesive dispensing for automotive assembly.",
              },
              {
                title: "PU Gasketing",
                description:
                  "Continuous gasket bead dispensing for filters, enclosures and housings.",
              },
              {
                title: "Battery Manufacturing",
                description:
                  "Precision sealing and bonding for EV battery packs and modules.",
              },
              {
                title: "Electronics Potting",
                description:
                  "Controlled dispensing of two-component potting compounds.",
              },
              {
                title: "Industrial Sealing",
                description:
                  "Automated sealing for machinery and industrial equipment.",
              },
              {
                title: "Filter Manufacturing",
                description:
                  "Dynamic mixing and dispensing for PU filter production.",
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

        {/* Downloads */}

        {activeTab === "Downloads" && (

          <div className="space-y-5">

            <a
              href="/brochures/dynamic-mixer-valve-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#0099D8] hover:shadow-md"
            >

              <div>

                <h3 className="text-lg font-semibold text-slate-900">
                  Product Brochure
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Download the complete Dynamic Mixer Valve brochure.
                </p>

              </div>

              <span className="rounded-lg bg-[#0099D8] px-6 py-3 font-semibold text-white">
                Download
              </span>

            </a>

          </div>

        )}

        {/* FAQ */}

        {activeTab === "FAQ" && (

          <div className="space-y-8">

            <div className="rounded-xl border border-slate-200 p-6">

              <h3 className="text-lg font-semibold text-slate-900">
                Which materials can be dispensed?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                The Dynamic Mixer Valve is suitable for dispensing
                epoxy, polyurethane, silicone, structural adhesives
                and other two-component materials.
              </p>

            </div>

            <div className="rounded-xl border border-slate-200 p-6">

              <h3 className="text-lg font-semibold text-slate-900">
                Can it be integrated with dispensing robots?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Yes. It is designed for seamless integration with
                ADOfil dispensing robots, meter mix systems and
                automated production lines.
              </p>

            </div>

            <div className="rounded-xl border border-slate-200 p-6">

              <h3 className="text-lg font-semibold text-slate-900">
                Which industries use this valve?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                It is widely used in automotive, electronics,
                filter manufacturing, battery assembly,
                industrial sealing and other precision
                dispensing applications.
              </p>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}