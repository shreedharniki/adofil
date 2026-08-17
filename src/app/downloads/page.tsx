import Navbar from "@/components/layout/Navbar";

import DownloadSidebar from "@/components/downloads/DownloadSidebar";
import DownloadCategoryHero from "@/components/downloads/DownloadCategoryHero";
import DownloadGrid from "@/components/downloads/DownloadGrid";

const downloads = [
  {
    title: "MIXPRO50 Product Brochure",
    slug: "mixpro50-brochure",
    description:
      "Product brochure covering the MIXPRO50 meter mix dispensing system, features, applications and technical highlights.",
    category: "Product Brochure",
    fileType: "PDF",
  },
  {
    title: "Pressure Tank Product Brochure",
    slug: "pressure-tank-brochure",
    description:
      "Technical overview of ADOfil stainless steel pressure tanks for industrial material supply applications.",
    category: "Product Brochure",
    fileType: "PDF",
  },
  {
    title: "DSD55 Product Datasheet",
    slug: "dsd55-datasheet",
    description:
      "Technical specifications and performance information for the DSD55 dispensing controller.",
    category: "Datasheet",
    fileType: "PDF",
  },
  {
    title: "MIXPRO50 Technical Datasheet",
    slug: "mixpro50-datasheet",
    description:
      "Detailed technical specifications and performance information for the MIXPRO50 meter mix dispensing system.",
    category: "Datasheet",
    fileType: "PDF",
  },
  {
    title: "Dispensing Robot Product Catalogue",
    slug: "dispensing-robot-catalogue",
    description:
      "Explore ADOfil dispensing robots and automated dispensing solutions for industrial manufacturing.",
    category: "Product Brochure",
    fileType: "PDF",
  },
  {
    title: "Dispensing Valve Catalogue",
    slug: "dispensing-valve-catalogue",
    description:
      "Overview of ADOfil dispensing valves for adhesives, sealants, lubricants and other industrial materials.",
    category: "Product Brochure",
    fileType: "PDF",
  },
  {
    title: "MIXPRO50 CAD Files",
    slug: "mixpro50-cad",
    description:
      "CAD resources for integration and engineering design requirements.",
    category: "CAD Files",
    fileType: "CAD",
  },
  {
    title: "Pressure Tank Technical Drawing",
    slug: "pressure-tank-cad",
    description:
      "Technical drawing resources for ADOfil stainless steel pressure tanks.",
    category: "CAD Files",
    fileType: "CAD",
  },
  {
    title: "Dispensing System User Manual",
    slug: "dispensing-system-user-manual",
    description:
      "Installation, operation and maintenance information for ADOfil dispensing systems.",
    category: "User Manual",
    fileType: "PDF",
  },
];

export default function DownloadsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Breadcrumb */}

          <p className="mb-6 text-sm text-slate-500">
            Home / Downloads
          </p>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

            {/* Sidebar */}

            <DownloadSidebar />

            {/* Main Content */}

            <div>

              <DownloadCategoryHero
                title="Technical Resources & Downloads"
                description="Access ADOfil product brochures, datasheets, user manuals, CAD files and application documents for our precision dispensing solutions."
              />

              <DownloadGrid
                downloads={downloads}
              />

            </div>

          </div>

        </div>

      </main>
    </>
  );
}