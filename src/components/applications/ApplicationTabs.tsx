"use client";

import { useState } from "react";

type ApplicationTabsProps = {
  slug: string;
};

const tabs = [
  "Overview",
  "Features",
  "Industries",
  "Recommended Products",
  "Process",
  "Downloads",
  "FAQ",
];

const applicationData: Record<
  string,
  {
    overview: string;
    overview2: string;
    features: string[];
    industries: string[];
    products: string[];
    process: string[];
    faqs: {
      question: string;
      answer: string;
    }[];
  }
> = {
  bonding: {
    overview:
      "ADOfil dispensing solutions are designed to deliver accurate and repeatable adhesive application for industrial bonding processes. Controlled material flow and precise dispensing help manufacturers achieve strong and consistent bonds.",
    overview2:
      "The solution can be configured for single-component and two-component adhesives and integrated with manual, semi-automatic and robotic production systems.",
    features: [
      "High Precision Adhesive Dispensing",
      "Consistent Bead Width",
      "Repeatable Material Deposition",
      "1K & 2K Material Compatibility",
      "Robot Integration",
      "Adjustable Dispensing Parameters",
      "High Production Repeatability",
      "Suitable for Automated Production",
    ],
    industries: [
      "Automotive",
      "Electronics",
      "EV Manufacturing",
      "Industrial Equipment",
      "Appliances",
      "Medical Equipment",
    ],
    products: [
      "RD004 Dispensing Robot",
      "MIXPRO50 Meter Mix System",
      "DSD55 Dispensing Controller",
      "Dynamic Dispensing Valve",
    ],
    process: [
      "Material Preparation",
      "Material Feeding",
      "Controlled Dispensing",
      "Adhesive Application",
      "Component Assembly",
      "Curing",
    ],
    faqs: [
      {
        question: "What adhesives can be used for bonding?",
        answer:
          "ADOfil dispensing systems can be configured for a wide range of industrial adhesives including epoxy, polyurethane, silicone and other compatible materials.",
      },
      {
        question: "Can bonding be automated?",
        answer:
          "Yes. ADOfil dispensing systems can be integrated with dispensing robots and automated production lines.",
      },
      {
        question: "Can both 1K and 2K materials be dispensed?",
        answer:
          "Yes. The appropriate dispensing configuration can be selected according to the material and application requirements.",
      },
    ],
  },

  gasketing: {
    overview:
      "ADOfil gasketing solutions provide controlled dispensing of sealants to create reliable FIPG and CIPG gaskets directly on components and assemblies.",
    overview2:
      "Automated dispensing enables consistent gasket geometry, accurate material deposition and repeatable production quality.",
    features: [
      "FIPG & CIPG Gasketing",
      "Consistent Gasket Profile",
      "Accurate Bead Control",
      "Robot Integration",
      "High Repeatability",
      "Programmable Dispensing Paths",
      "Automatic Production",
      "Reduced Material Waste",
    ],
    industries: [
      "Automotive",
      "Electrical Enclosures",
      "Industrial Equipment",
      "Electronics",
      "EV Battery Systems",
      "Appliances",
    ],
    products: [
      "RD004 Dispensing Robot",
      "MIXPRO50 Meter Mix System",
      "Dynamic Mixer Valve",
      "Dispensing Controller",
    ],
    process: [
      "Component Preparation",
      "Material Supply",
      "Material Metering",
      "Dynamic Mixing",
      "Gasket Dispensing",
      "Assembly / Curing",
    ],
    faqs: [
      {
        question: "What is FIPG?",
        answer:
          "FIPG stands for Form-In-Place Gasket, where a liquid sealant is dispensed directly onto a component to form a gasket.",
      },
      {
        question: "Can gasketing be automated?",
        answer:
          "Yes. Robotic dispensing systems can accurately follow programmed gasket paths for automated production.",
      },
      {
        question: "Which materials can be used?",
        answer:
          "Depending on the dispensing configuration, materials such as silicone, polyurethane and other compatible sealants can be used.",
      },
    ],
  },
};

export default function ApplicationTabs({
  slug,
}: ApplicationTabsProps) {
  const [activeTab, setActiveTab] = useState("Overview");

  const data =
    applicationData[slug] ?? {
      overview:
        "This application page is ready to be connected to the ADOfil Admin Panel.",
      overview2:
        "Application content, industries, products, process information and FAQs will be managed dynamically through the CMS.",
      features: [
        "Precision Dispensing",
        "High Repeatability",
        "Industrial Automation",
        "Robot Integration",
      ],
      industries: [
        "Automotive",
        "Electronics",
        "Industrial Manufacturing",
      ],
      products: [
        "Dispensing Robots",
        "Meter Mix Systems",
        "Dispensing Controllers",
      ],
      process: [
        "Material Preparation",
        "Material Supply",
        "Precision Dispensing",
        "Assembly / Curing",
      ],
      faqs: [
        {
          question: "How will application information be managed?",
          answer:
            "Application content will eventually be managed through the ADOfil Admin Panel.",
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
              Application Overview
            </h2>

            <p className="leading-8 text-slate-600">
              {data.overview}
            </p>

            <p className="leading-8 text-slate-600">
              {data.overview2}
            </p>

          </div>

        )}

        {/* Features */}

        {activeTab === "Features" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Key Features
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {data.features.map((feature) => (

                <div
                  key={feature}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <span className="mr-2 text-[#0099D8]">
                    ✓
                  </span>

                  {feature}

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Industries */}

        {activeTab === "Industries" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Industries
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {data.industries.map((industry) => (

                <div
                  key={industry}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  ✓ {industry}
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
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <h3 className="text-lg font-bold text-slate-900">
                    {product}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    Suitable dispensing solution for this application.
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Process */}

        {activeTab === "Process" && (

          <div>

            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Application Process
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {data.process.map((step, index) => (

                <div
                  key={step}
                  className="flex items-center gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0099D8] font-bold text-white">
                    {index + 1}
                  </div>

                  <span className="font-semibold text-slate-800">
                    {step}
                  </span>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Downloads */}

        {activeTab === "Downloads" && (

          <div>

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Downloads
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 p-6">

                <h3 className="text-xl font-bold text-slate-900">
                  Application Brochure
                </h3>

                <p className="mt-3 text-slate-600">
                  Application information and recommended dispensing
                  solutions.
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