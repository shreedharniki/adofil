import Link from "next/link";

type DownloadCardProps = {
  title: string;
  slug: string;
  description: string;
  category: string;
  fileType: string;
};

export default function DownloadCard({
  title,
  slug,
  description,
  category,
  fileType,
}: DownloadCardProps) {
  return (
    <Link
      href={`/downloads/${slug}`}
      className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      {/* File Icon */}

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF6FC] text-[#0099D8]">

        <svg
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
          />

          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 2v6h6"
          />

          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 13h8M8 17h6"
          />
        </svg>

      </div>

      {/* Category */}

      <div className="mt-6">

        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {category}
        </span>

      </div>

      {/* Title */}

      <h3 className="mt-4 text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#0099D8]">
        {title}
      </h3>

      {/* Description */}

      <p className="mt-3 line-clamp-3 text-base leading-7 text-slate-600">
        {description}
      </p>

      {/* File Type + Action */}

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

        <span className="rounded-full bg-[#F5F8FC] px-3 py-1 text-xs font-bold text-slate-600">
          {fileType}
        </span>

        <span className="flex items-center font-semibold text-[#0099D8]">
          View Download

          <svg
            className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </span>

      </div>

    </Link>
  );
}