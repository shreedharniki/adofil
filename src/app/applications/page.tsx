import Navbar from "@/components/layout/Navbar";

import ApplicationSidebar from "@/components/applications/ApplicationSidebar";
import ApplicationCategoryHero from "@/components/applications/ApplicationCategoryHero";
import ApplicationGrid from "@/components/applications/ApplicationGrid";

const applications = [
  {
    name: "Bonding",
    slug: "bonding",
    image: "/images/applications/bonding.png",
    description:
      "Precision adhesive dispensing for structural and industrial bonding applications.",
  },
  {
    name: "Sealing",
    slug: "sealing",
    image: "/images/applications/sealing.png",
    description:
      "Reliable sealant dispensing for leak-proof industrial assemblies.",
  },
  {
    name: "Gasketing",
    slug: "gasketing",
    image: "/images/applications/gasketing.png",
    description:
      "Automated FIPG and CIPG gasketing solutions for industrial manufacturing.",
  },
  {
    name: "Potting",
    slug: "potting",
    image: "/images/applications/potting.png",
    description:
      "Electronic potting solutions for component protection and insulation.",
  },
  {
    name: "Encapsulation",
    slug: "encapsulation",
    image: "/images/applications/encapsulation.png",
    description:
      "High-precision encapsulation of sensitive electronic components.",
  },
  {
    name: "Conformal Coating",
    slug: "conformal-coating",
    image: "/images/applications/conformal-coating.png",
    description:
      "Protective coating applications for PCBs and electronic assemblies.",
  },
  {
    name: "Underfill",
    slug: "underfill",
    image: "/images/applications/underfill.png",
    description:
      "Precision underfill dispensing for semiconductor and PCB manufacturing.",
  },
  {
    name: "Thermal Interface Material",
    slug: "thermal-interface-material",
    image: "/images/applications/tim.png",
    description:
      "Thermal material dispensing for EV batteries and electronics cooling.",
  },
  {
    name: "Lubricant Dispensing",
    slug: "lubricant-dispensing",
    image: "/images/applications/lubricant.png",
    description:
      "Automated grease and lubricant dispensing for industrial production.",
  },
  {
    name: "UV Dispensing",
    slug: "uv-dispensing",
    image: "/images/applications/uv.png",
    description:
      "Precision dispensing of UV-curable adhesives and resins.",
  },
];

export default function ApplicationsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          <p className="mb-6 text-sm text-slate-500">
            Home / Applications
          </p>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

            <ApplicationSidebar />

            <div>

              <ApplicationCategoryHero
                title="Industrial Applications"
                description="Explore ADOfil dispensing solutions across a wide range of industrial applications including bonding, sealing, gasketing, potting, encapsulation, conformal coating, underfill and more."
              />

              <ApplicationGrid
                applications={applications}
              />

            </div>

          </div>

        </div>

      </main>

    </>
  );
}