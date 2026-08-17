import Image from "next/image";

type IndustryHeroProps = {
  slug: string;
};

const industryData: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    features: string[];
  }
> = {
  automotive: {
    title: "Automotive",
    subtitle: "Automotive Dispensing Solutions",
    description:
      "ADOfil provides precision dispensing systems for automotive manufacturing, supporting bonding, sealing, gasketing, potting and other automated assembly applications.",
    image: "/images/industries/automotive.png",
    features: [
      "Automated Adhesive Dispensing",
      "Precision Gasketing",
      "Sealant Dispensing",
      "Robot Integration",
    ],
  },

  "ev-battery": {
    title: "EV & Battery",
    subtitle: "Electric Vehicle & Battery Manufacturing",
    description:
      "ADOfil dispensing solutions support EV and battery manufacturing with controlled application of adhesives, sealants and thermal interface materials.",
    image: "/images/industries/ev-battery.png",
    features: [
      "Battery Gap Filling",
      "Thermal Interface Material Dispensing",
      "Battery Sealing",
      "Automated Production",
    ],
  },

  electronics: {
    title: "Electronics",
    subtitle: "Electronics Manufacturing",
    description:
      "Precision dispensing technology for electronic assembly applications including potting, encapsulation, bonding, coating and thermal management.",
    image: "/images/industries/electronics.png",
    features: [
      "Precision Micro Dispensing",
      "Potting & Encapsulation",
      "Underfill Applications",
      "Thermal Material Dispensing",
    ],
  },

  "pcb-manufacturing": {
    title: "PCB Manufacturing",
    subtitle: "PCB Assembly & Protection",
    description:
      "ADOfil dispensing systems provide accurate material deposition for PCB bonding, underfill, conformal coating, potting and component protection.",
    image: "/images/industries/pcb.png",
    features: [
      "Underfill Dispensing",
      "Conformal Coating",
      "PCB Potting",
      "Component Bonding",
    ],
  },

  appliances: {
    title: "Appliances",
    subtitle: "Appliance Manufacturing",
    description:
      "Reliable dispensing solutions for appliance assembly, sealing, bonding and gasketing applications requiring consistent production quality.",
    image: "/images/industries/appliances.png",
    features: [
      "Adhesive Bonding",
      "Sealing Applications",
      "Gasketing",
      "Automated Dispensing",
    ],
  },

  "medical-devices": {
    title: "Medical Devices",
    subtitle: "Medical Device Manufacturing",
    description:
      "Controlled dispensing solutions for medical device assembly, bonding, sealing and encapsulation applications.",
    image: "/images/industries/medical.png",
    features: [
      "Controlled Material Dispensing",
      "Precision Bonding",
      "Component Encapsulation",
      "Repeatable Production",
    ],
  },

  aerospace: {
    title: "Aerospace",
    subtitle: "Aerospace Manufacturing",
    description:
      "High-precision dispensing systems for demanding aerospace bonding, sealing, protection and assembly applications.",
    image: "/images/industries/aerospace.png",
    features: [
      "High Precision Dispensing",
      "Structural Bonding",
      "Sealing",
      "Automated Production",
    ],
  },

  "industrial-equipment": {
    title: "Industrial Equipment",
    subtitle: "Industrial Manufacturing",
    description:
      "ADOfil dispensing systems support industrial equipment manufacturers with reliable bonding, sealing, gasketing and potting solutions.",
    image: "/images/industries/industrial-equipment.png",
    features: [
      "Industrial Bonding",
      "Sealing & Gasketing",
      "Potting",
      "Production Automation",
    ],
  },

  "solar-renewable-energy": {
    title: "Solar & Renewable Energy",
    subtitle: "Renewable Energy Manufacturing",
    description:
      "Precision dispensing solutions for solar, energy storage and renewable energy manufacturing applications.",
    image: "/images/industries/solar.png",
    features: [
      "Sealant Dispensing",
      "Adhesive Bonding",
      "Thermal Material Dispensing",
      "Automated Production",
    ],
  },

  "consumer-products": {
    title: "Consumer Products",
    subtitle: "Consumer Product Manufacturing",
    description:
      "Efficient dispensing solutions for consumer product assembly, bonding, sealing and protection applications.",
    image: "/images/industries/consumer-products.png",
    features: [
      "High-Speed Dispensing",
      "Adhesive Bonding",
      "Sealing",
      "Production Automation",
    ],
  },
};

export default function IndustryHero({
  slug,
}: IndustryHeroProps) {
  const industry =
    industryData[slug] ?? {
      title: "Industry",
      subtitle: "Industrial Dispensing Solutions",
      description:
        "ADOfil provides precision dispensing solutions for a wide range of industrial manufacturing applications.",
      image: "/images/industries/default.png",
      features: [
        "Precision Dispensing",
        "Industrial Automation",
        "High Repeatability",
        "Robot Integration",
      ],
    };

  return (
    <section className="mt-8">

      <div className="grid items-start gap-8 lg:grid-cols-[30%_70%]">

        {/* Industry Image */}

        <div className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="relative h-[340px] overflow-hidden rounded-2xl bg-[#F8FAFC]">

            <Image
              src={industry.image}
              alt={industry.title}
              fill
              priority
              sizes="(max-width:1024px)100vw,380px"
              className="object-contain p-6"
            />

          </div>

          <div className="mt-5">

            <h3 className="text-2xl font-bold text-slate-900">
              {industry.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {industry.subtitle}
            </p>

          </div>

        </div>

        {/* Industry Information */}

        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">

          <span className="inline-flex rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">
            INDUSTRY SOLUTIONS
          </span>

          <h1 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
            {industry.title}
          </h1>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            {industry.description}
          </p>

          {/* Key Capabilities */}

          <div className="mt-10 space-y-5">

            {industry.features.map((feature) => (

              <div
                key={feature}
                className="flex items-center gap-4"
              >

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0099D8] text-white">
                  ✓
                </div>

                <span className="text-lg font-medium text-slate-700">
                  {feature}
                </span>

              </div>

            ))}

          </div>

          {/* CTA */}

          <div className="mt-10">

            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#0099D8] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#007BB5]"
            >
              Discuss Your Application
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}