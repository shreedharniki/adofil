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

export default function MixPro50Tabs() {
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

              ADOfil MIXPRO50 is a high-performance two-component
              meter mix dispensing system developed for precision
              metering, mixing and dispensing of industrial
              materials. It ensures accurate mixing ratios and
              consistent dispensing performance for demanding
              manufacturing applications.

            </p>

            <p className="leading-8 text-slate-600">

              Suitable for epoxy, polyurethane, silicone and
              other reactive materials used in bonding,
              sealing, gasketing and potting applications.

            </p>

          </div>

        )}

        {activeTab === "Features" && (

          <div className="grid gap-5 md:grid-cols-2">

            {[
              "Precision Metering",
              "Dynamic Mixing",
              "High Accuracy",
              "Servo Driven",
              "Continuous Operation",
              "Automatic Ratio Control",
              "Industrial Construction",
              "Easy Robot Integration",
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
                <td className="py-4 font-semibold">Machine Type</td>
                <td>Meter Mix Dispensing System</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Material Type</td>
                <td>Two Component (2K)</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Mixing Method</td>
                <td>Dynamic Mixing</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Drive System</td>
                <td>Servo Motor</td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-semibold">Dispensing Mode</td>
                <td>Automatic / Robot Integrated</td>
              </tr>

              <tr>
                <td className="py-4 font-semibold">Applications</td>
                <td>Bonding, Sealing, Gasketing & Potting</td>
              </tr>

            </tbody>

          </table>

        )}

        {activeTab === "Applications" && (

          <div className="grid gap-5 md:grid-cols-2">

            {[
              "Automotive Bonding",
              "Automotive Gasketing",
              "Filter Manufacturing",
              "EV Battery Assembly",
              "Electronics Potting",
              "Industrial Sealing",
              "Composite Manufacturing",
              "Structural Adhesive Dispensing",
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
                href="/brochures/mixpro50-brochure.pdf"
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
                Product specifications and performance details.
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
                Which materials can MIXPRO50 dispense?
              </h3>

              <p className="mt-3 text-slate-600">
                MIXPRO50 is suitable for epoxy, polyurethane,
                silicone and other two-component materials.
              </p>

            </div>

            <div>

              <h3 className="text-lg font-bold">
                Can it be integrated with dispensing robots?
              </h3>

              <p className="mt-3 text-slate-600">
                Yes. MIXPRO50 can be integrated with ADOfil
                dispensing robots and automated production lines.
              </p>

            </div>

            <div>

              <h3 className="text-lg font-bold">
                Is automatic ratio control available?
              </h3>

              <p className="mt-3 text-slate-600">
                Yes. The system maintains accurate material
                ratios throughout the dispensing process.
              </p>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}