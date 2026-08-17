type DownloadHeroProps = {
  slug: string;
};

const downloadData: Record<
  string,
  {
    title: string;
    category: string;
    description: string;
    fileType: string;
  }
> = {
  "mixpro50-brochure": {
    title: "MIXPRO50 Product Brochure",
    category: "Product Brochure",
    description:
      "Product brochure covering the MIXPRO50 meter mix dispensing system, its features, applications and technical capabilities.",
    fileType: "PDF",
  },

  "pressure-tank-brochure": {
    title: "Pressure Tank Product Brochure",
    category: "Product Brochure",
    description:
      "Technical overview of ADOfil stainless steel pressure tanks for reliable industrial material supply.",
    fileType: "PDF",
  },

  "dsd55-datasheet": {
    title: "DSD55 Product Datasheet",
    category: "Datasheet",
    description:
      "Technical specifications and performance information for the ADOfil DSD55 dispensing controller.",
    fileType: "PDF",
  },

  "mixpro50-datasheet": {
    title: "MIXPRO50 Technical Datasheet",
    category: "Datasheet",
    description:
      "Detailed technical specifications and performance information for the MIXPRO50 meter mix dispensing system.",
    fileType: "PDF",
  },

  "dispensing-robot-catalogue": {
    title: "Dispensing Robot Product Catalogue",
    category: "Product Brochure",
    description:
      "Explore ADOfil dispensing robots and automated dispensing solutions for industrial manufacturing.",
    fileType: "PDF",
  },

  "dispensing-valve-catalogue": {
    title: "Dispensing Valve Catalogue",
    category: "Product Brochure",
    description:
      "Overview of ADOfil dispensing valves for adhesives, sealants, lubricants and other industrial materials.",
    fileType: "PDF",
  },

  "mixpro50-cad": {
    title: "MIXPRO50 CAD Files",
    category: "CAD Files",
    description:
      "CAD resources for MIXPRO50 integration and engineering design requirements.",
    fileType: "CAD",
  },

  "pressure-tank-cad": {
    title: "Pressure Tank Technical Drawing",
    category: "CAD Files",
    description:
      "Technical drawing resources for ADOfil stainless steel pressure tanks.",
    fileType: "CAD",
  },

  "dispensing-system-user-manual": {
    title: "Dispensing System User Manual",
    category: "User Manual",
    description:
      "Installation, operation and maintenance information for ADOfil dispensing systems.",
    fileType: "PDF",
  },
};

export default function DownloadHero({
  slug,
}: DownloadHeroProps) {
  const download = downloadData[slug] ?? {
    title: "Technical Document",
    category: "Download",
    description:
      "Technical resources and documentation from ADOfil.",
    fileType: "PDF",
  };

  return (
    <section className="mt-8">

      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0099D8] via-[#007BB5] to-[#005F8F] px-10 py-14 text-white shadow-lg">

        <div className="max-w-4xl">

          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold tracking-wide backdrop-blur-sm">
            {download.category.toUpperCase()}
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight">
            {download.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-9 text-blue-100">
            {download.description}
          </p>

          <div className="mt-8">

            <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              {download.fileType}
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}