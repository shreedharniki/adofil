import Image from "next/image";

type ApplicationHeroProps = {
  slug: string;
};

const applicationData: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    features: string[];
  }
> = {
  bonding: {
    title: "Bonding",
    subtitle: "Industrial Bonding Application",
    description:
      "ADOfil dispensing systems provide accurate and repeatable adhesive bonding solutions for automotive, electronics, medical and industrial manufacturing applications.",
    image: "/images/applications/bonding.png",
    features: [
      "High Accuracy Dispensing",
      "Repeatable Adhesive Beads",
      "Robot Integration",
      "Suitable for 1K & 2K Materials",
    ],
  },

  sealing: {
    title: "Sealing",
    subtitle: "Industrial Sealing Application",
    description:
      "Precision sealant dispensing for leak-proof sealing applications across automotive, electronics and industrial manufacturing.",
    image: "/images/applications/sealing.png",
    features: [
      "Continuous Bead Quality",
      "Leak-proof Sealing",
      "Robot Compatible",
      "High Production Speed",
    ],
  },

  gasketing: {
    title: "Gasketing",
    subtitle: "FIPG / CIPG Application",
    description:
      "Automated gasketing solutions delivering precise gasket profiles for industrial assemblies and enclosures.",
    image: "/images/applications/gasketing.png",
    features: [
      "FIPG & CIPG",
      "Consistent Gasket Width",
      "Servo Controlled",
      "Automated Production",
    ],
  },
};

export default function ApplicationHero({
  slug,
}: ApplicationHeroProps) {
  const application =
    applicationData[slug] ?? {
      title: "Application",
      subtitle: "Industrial Dispensing",
      description:
        "Application details will be managed from the Admin Panel.",
      image: "/images/applications/default.png",
      features: [
        "Industrial Automation",
        "High Precision",
        "Repeatability",
        "Future Admin Managed",
      ],
    };

  return (
    <section className="mt-8">

      <div className="grid items-start gap-8 lg:grid-cols-[30%_70%]">

        {/* Image Card */}

        <div className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="relative h-[340px] overflow-hidden rounded-2xl bg-[#F8FAFC]">

            <Image
              src={application.image}
              alt={application.title}
              fill
              className="object-contain p-6"
            />

          </div>

          <div className="mt-5">

            <h3 className="text-2xl font-bold text-slate-900">
              {application.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {application.subtitle}
            </p>

          </div>

        </div>

        {/* Information Card */}

        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">

          <span className="inline-flex rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">

            INDUSTRIAL APPLICATION

          </span>

          <h1 className="mt-5 text-5xl font-bold leading-tight text-slate-900">

            {application.title}

          </h1>

          <p className="mt-8 text-lg leading-9 text-slate-600">

            {application.description}

          </p>

          {/* Features */}

          <div className="mt-10 space-y-5">

            {application.features.map((feature) => (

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

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="/contact"
              className="rounded-xl bg-[#0099D8] px-8 py-4 font-semibold text-white hover:bg-[#007BB5]"
            >
              Request Quote
            </a>

            <a
              href="#"
              className="rounded-xl border-2 border-slate-300 px-8 py-4 font-semibold text-slate-700 hover:border-[#0099D8] hover:text-[#0099D8]"
            >
              Download Brochure
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}