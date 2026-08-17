type DownloadDetailsProps = {
  slug: string;
};

const downloadFiles: Record<
  string,
  {
    fileName: string;
    fileType: string;
    description: string;
  }
> = {
  "mixpro50-brochure": {
    fileName: "MIXPRO50 Product Brochure",
    fileType: "PDF",
    description:
      "Complete product information, applications and technical highlights for the MIXPRO50.",
  },

  "pressure-tank-brochure": {
    fileName: "Pressure Tank Product Brochure",
    fileType: "PDF",
    description:
      "Product information for ADOfil stainless steel pressure tanks.",
  },

  "dsd55-datasheet": {
    fileName: "DSD55 Product Datasheet",
    fileType: "PDF",
    description:
      "Technical specifications for the DSD55 dispensing controller.",
  },

  "mixpro50-datasheet": {
    fileName: "MIXPRO50 Technical Datasheet",
    fileType: "PDF",
    description:
      "Detailed technical information for the MIXPRO50 meter mix dispensing system.",
  },
};

export default function DownloadDetails({
  slug,
}: DownloadDetailsProps) {
  const file = downloadFiles[slug] ?? {
    fileName: "Technical Document",
    fileType: "PDF",
    description:
      "Technical documentation from ADOfil.",
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">

        {/* Information */}

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            Document Information
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            {file.description}
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

              <p className="text-sm text-slate-500">
                Document
              </p>

              <p className="mt-2 font-semibold text-slate-900">
                {file.fileName}
              </p>

            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

              <p className="text-sm text-slate-500">
                File Type
              </p>

              <p className="mt-2 font-semibold text-slate-900">
                {file.fileType}
              </p>

            </div>

          </div>

        </div>

        {/* Download */}

        <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-8">

          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl bg-[#0099D8] px-8 py-4 font-semibold text-white transition hover:bg-[#007BB5]"
          >
            Download {file.fileType}
          </a>

        </div>

      </div>

    </section>
  );
}