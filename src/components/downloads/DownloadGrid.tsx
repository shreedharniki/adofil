import DownloadCard from "./DownloadCard";

type Download = {
  title: string;
  slug: string;
  description: string;
  category: string;
  fileType: string;
};

type DownloadGridProps = {
  downloads: Download[];
};

export default function DownloadGrid({
  downloads,
}: DownloadGridProps) {
  return (
    <section className="mt-8">

      {/* Heading */}

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-bold text-slate-900">
            Downloads
          </h2>

          <p className="mt-2 text-slate-600">
            Access ADOfil product brochures, datasheets, manuals and technical documents.
          </p>
        </div>

        <span className="rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">
          {downloads.length} Documents
        </span>

      </div>

      {/* Download Grid */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {downloads.map((download) => (

          <DownloadCard
            key={download.slug}
            title={download.title}
            slug={download.slug}
            description={download.description}
            category={download.category}
            fileType={download.fileType}
          />

        ))}

      </div>

    </section>
  );
}