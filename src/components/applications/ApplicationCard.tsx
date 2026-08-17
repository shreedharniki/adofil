import Image from "next/image";
import Link from "next/link";

type ApplicationCardProps = {
  name: string;
  slug: string;
  image: string;
  description: string;
};

export default function ApplicationCard({
  name,
  slug,
  image,
  description,
}: ApplicationCardProps) {
  return (
    <Link
      href={`/applications/${slug}`}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >

      {/* Image */}

      <div className="relative h-64 overflow-hidden bg-slate-50">

        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />

      </div>

      {/* Content */}

      <div className="p-6">

        <h3 className="text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#0099D8]">
          {name}
        </h3>

        <p className="mt-3 line-clamp-3 text-base leading-7 text-slate-600">
          {description}
        </p>

        <div className="mt-6 flex items-center font-semibold text-[#0099D8]">

          View Application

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

        </div>

      </div>

    </Link>
  );
}