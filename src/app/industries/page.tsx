import Navbar from "@/components/layout/Navbar";

import IndustrySidebar from "@/components/industries/IndustrySidebar";
import IndustryCategoryHero from "@/components/industries/IndustryCategoryHero";
import IndustryGrid from "@/components/industries/IndustryGrid";

const industries = [
  {
    name: "Automotive",
    slug: "automotive",
    image: "/images/industries/automotive.png",
    description:
      "Precision dispensing solutions for automotive bonding, sealing, gasketing and assembly applications.",
  },
  {
    name: "EV & Battery",
    slug: "ev-battery",
    image: "/images/industries/ev-battery.png",
    description:
      "Advanced dispensing solutions for EV battery sealing, thermal management, bonding and protection.",
  },
  {
    name: "Electronics",
    slug: "electronics",
    image: "/images/industries/electronics.png",
    description:
      "Precision adhesive, potting, encapsulation and thermal material dispensing for electronic assemblies.",
  },
  {
    name: "PCB Manufacturing",
    slug: "pcb-manufacturing",
    image: "/images/industries/pcb.png",
    description:
      "Automated dispensing solutions for PCB assembly, underfill, coating, potting and component protection.",
  },
  {
    name: "Appliances",
    slug: "appliances",
    image: "/images/industries/appliances.png",
    description:
      "Reliable dispensing systems for bonding, sealing and gasketing in appliance manufacturing.",
  },
  {
    name: "Medical Devices",
    slug: "medical-devices",
    image: "/images/industries/medical.png",
    description:
      "Controlled dispensing solutions for medical device assembly, bonding and sealing applications.",
  },
  {
    name: "Aerospace",
    slug: "aerospace",
    image: "/images/industries/aerospace.png",
    description:
      "High-precision dispensing technology for demanding aerospace bonding, sealing and protection applications.",
  },
  {
    name: "Industrial Equipment",
    slug: "industrial-equipment",
    image: "/images/industries/industrial-equipment.png",
    description:
      "Industrial dispensing systems for equipment assembly, sealing, gasketing and component bonding.",
  },
  {
    name: "Solar & Renewable Energy",
    slug: "solar-renewable-energy",
    image: "/images/industries/solar.png",
    description:
      "Dispensing solutions for solar, energy storage and renewable energy manufacturing applications.",
  },
  {
    name: "Consumer Products",
    slug: "consumer-products",
    image: "/images/industries/consumer-products.png",
    description:
      "Efficient adhesive and sealant dispensing solutions for consumer product manufacturing.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Breadcrumb */}

          <p className="mb-6 text-sm text-slate-500">
            Home / Industries
          </p>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

            {/* Sidebar */}

            <IndustrySidebar />

            {/* Main Content */}

            <div>

              <IndustryCategoryHero
                title="Industries We Serve"
                description="Explore ADOfil's precision dispensing solutions developed for diverse industries including automotive, EV and battery, electronics, PCB manufacturing, medical devices, aerospace and industrial manufacturing."
              />

              <IndustryGrid
                industries={industries}
              />

            </div>

          </div>

        </div>

      </main>
    </>
  );
}