"use client";

import { useState } from "react";

type IndustryTabsProps = {
  slug: string;
};

const tabs = [
  "Overview",
  "Applications",
  "Recommended Products",
  "Solutions",
  "Downloads",
  "FAQ",
];

const industryData: Record<
  string,
  {
    overview: string;
    overview2: string;
    applications: string[];
    products: string[];
    solutions: string[];
    faqs: {
      question: string;
      answer: string;
    }[];
  }
> = {
  automotive: {
    overview:
      "ADOfil provides precision dispensing technologies for automotive manufacturers, supporting adhesive bonding, sealing, gasketing, potting and automated assembly processes.",
    overview2:
      "Our dispensing systems can be configured for manual, semi-automatic and fully automated production environments, helping manufacturers achieve consistent material deposition and repeatable production quality.",
    applications: [
      "Automotive Bonding",
      "Automotive Gasketing",
      "Sealing",
      "Potting",
      "Component Assembly",
      "Lubricant Dispensing",
    ],
    products: [
      "RD004 Dispensing Robot",
      "MIXPRO50 Meter Mix System",
      "DSD55 Dispensing Controller",
      "Dynamic Dispensing Valve",
    ],
    solutions: [
      "Automated Adhesive Dispensing",
      "FIPG / CIPG Gasketing",
      "Two-Component Material Dispensing",
      "Robotic Dispensing",
      "Precision Sealant Application",
      "Production Line Integration",
    ],
    faqs: [
      {
        question: "What automotive applications can ADOfil support?",
        answer:
          "ADOfil systems can be configured for bonding, sealing, gasketing, potting, lubrication and other controlled material dispensing applications.",
      },
      {
        question: "Can ADOfil systems be integrated into automotive production lines?",
        answer:
          "Yes. Dispensing robots, controllers, valves and meter mix systems can be integrated into automated manufacturing lines.",
      },
      {
        question: "Can two-component materials be dispensed?",
        answer:
          "Yes. Meter mix dispensing systems can meter, mix and dispense compatible two-component materials.",
      },
    ],
  },

  "ev-battery": {
    overview:
      "ADOfil dispensing solutions support EV and battery manufacturers with controlled application of adhesives, sealants and thermal interface materials.",
    overview2:
      "The systems can be configured for battery sealing, gap filling, thermal management and automated assembly processes.",
    applications: [
      "Battery Gap Filling",
      "Battery Sealing",
      "Thermal Interface Material Dispensing",
      "Component Bonding",
      "Potting",
      "Encapsulation",
    ],
    products: [
      "MIXPRO50 Meter Mix System",
      "RD004 Dispensing Robot",
      "Dynamic Mixer Valve",
      "Material Supply System",
    ],
    solutions: [
      "Thermal Material Dispensing",
      "Battery Gasketing",
      "Automated Gap Filling",
      "Two-Component Dispensing",
      "Robotic Dispensing",
      "Material Supply Integration",
    ],
    faqs: [
      {
        question: "Can ADOfil systems dispense thermal interface materials?",
        answer:
          "Yes. Suitable dispensing configurations can be selected for compatible thermal interface materials used in battery and electronics applications.",
      },
      {
        question: "Can battery gap filling be automated?",
        answer:
          "Yes. Automated dispensing robots can follow programmed paths and control material deposition for repeatable gap filling.",
      },
    ],
  },

  electronics: {
    overview:
      "ADOfil provides precision dispensing systems for electronics manufacturing applications including bonding, potting, encapsulation, underfill and thermal material dispensing.",
    overview2:
      "Controlled dispensing helps manufacturers achieve accurate material placement while maintaining repeatable production quality.",
    applications: [
      "PCB Bonding",
      "Potting",
      "Encapsulation",
      "Underfill",
      "Conformal Coating",
      "Thermal Management",
    ],
    products: [
      "Precision Dispensing Robot",
      "DSD55 Dispensing Controller",
      "Dispensing Valves",
      "Meter Mix Systems",
    ],
    solutions: [
      "Micro Dispensing",
      "Automated PCB Dispensing",
      "Component Protection",
      "Thermal Material Application",
      "Potting & Encapsulation",
    ],
    faqs: [
      {
        question: "Can ADOfil be used for PCB manufacturing?",
        answer:
          "Yes. ADOfil dispensing systems can be configured for PCB bonding, underfill, potting, coating and other controlled dispensing processes.",
      },
      {
        question: "Can small quantities of material be dispensed?",
        answer:
          "Yes. The appropriate valve, needle and dispensing controller can be selected according to the required volume and material properties.",
      },
    ],
  },
};

export default function IndustryTabs({
  slug,
}: IndustryTabsProps) {
  const [activeTab, setActiveTab] = useState("Overview");

  const data =
    industryData[slug] ?? {
      overview:
        "ADOfil provides precision dispensing solutions for a wide range of industrial manufacturing environments.",
      overview2:
        "Industry-specific applications, products and solutions can be managed through the future Admin Panel.",
      applications: [
        "Adhesive Dispensing",
        "Sealing",
        "Gasketing",
        "Potting",
      ],
      products: [
        "Dispensing Robots",
        "Meter Mix Systems",
        "Dispensing Controllers",
        "Dispensing Valves",
      ],
      solutions: [
        "Precision Dispensing",
        "Industrial Automation",
        "Robot Integration",
        "Material Supply",
      ],
      faqs: [
        {
          question: "Can ADOfil provide customized dispensing solutions?",
          answer:
            "Yes. Dispensing equipment can be configured according to material, process, volume and automation requirements.",
        },
      ],
    };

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

        {/* Overview */}

        {activeTab === "Overview" && (

          <div className="space-y-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Industry Overview
            </h2>

            <p className="leading-8 text-slate-600">
              {data.overview}
            </p>

            <p className="leading-8 text-slate-600">
              {data.overview2}
            </p>

          </div>

        )}

        {/* Applications */}

        {activeTab === "Applications" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Applications
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {data.applications.map((application) => (

                <div
                  key={application}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <span className="mr-2 text-[#0099D8]">
                    ✓
                  </span>

                  {application}

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Recommended Products */}

        {activeTab === "Recommended Products" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Recommended Products
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {data.products.map((product) => (

                <div
                  key={product}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <h3 className="text-lg font-bold text-slate-900">
                    {product}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Dispensing equipment suitable for this industry
                    and its manufacturing requirements.
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Solutions */}

        {activeTab === "Solutions" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              ADOfil Solutions
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {data.solutions.map((solution) => (

                <div
                  key={solution}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >

                  <span className="mr-2 text-[#0099D8]">
                    ✓
                  </span>

                  {solution}

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Downloads */}

        {activeTab === "Downloads" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Industry Resources
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 p-6">

                <h3 className="text-xl font-bold text-slate-900">
                  Industry Brochure
                </h3>

                <p className="mt-3 text-slate-600">
                  Industry-specific dispensing solutions and
                  applications.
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

              <div className="rounded-2xl border border-slate-200 p-6">

                <h3 className="text-xl font-bold text-slate-900">
                  Technical Information
                </h3>

                <p className="mt-3 text-slate-600">
                  Technical information and dispensing guidelines.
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

          </div>

        )}

        {/* FAQ */}

        {activeTab === "FAQ" && (

          <div>

            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>

            <div className="space-y-8">

              {data.faqs.map((faq) => (

                <div key={faq.question}>

                  <h3 className="text-lg font-bold text-slate-900">
                    {faq.question}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {faq.answer}
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </section>
  );
}