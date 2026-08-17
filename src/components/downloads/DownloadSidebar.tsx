"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  {
    name: "Product Brochures",
    href: "/downloads/product-brochures",
  },
  {
    name: "Datasheets",
    href: "/downloads/datasheets",
  },
  {
    name: "User Manuals",
    href: "/downloads/user-manuals",
  },
  {
    name: "CAD Files",
    href: "/downloads/cad-files",
  },
  {
    name: "Application Documents",
    href: "/downloads/application-documents",
  },
  {
    name: "Certificates",
    href: "/downloads/certificates",
  },
];

export default function DownloadSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 h-fit overflow-hidden rounded-xl border border-slate-200 bg-white">

      {/* Heading */}

      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-xl font-bold text-slate-900">
          Downloads
        </h2>
      </div>

      {/* Navigation */}

      <nav>

        {/* All Downloads */}

        <Link
          href="/downloads"
          className={`block border-b border-slate-100 px-6 py-4 text-[15px] transition-all duration-200 ${
            pathname === "/downloads"
              ? "border-l-4 border-l-[#0099D8] bg-[#F5FAFD] font-semibold text-[#0099D8]"
              : "text-slate-700 hover:bg-slate-50 hover:text-[#0099D8]"
          }`}
        >
          All Downloads
        </Link>

        {/* Categories */}

        {categories.map((category) => {
          const active = pathname.startsWith(category.href);

          return (
            <Link
              key={category.name}
              href={category.href}
              className={`block border-b border-slate-100 px-6 py-4 text-[15px] transition-all duration-200 ${
                active
                  ? "border-l-4 border-l-[#0099D8] bg-[#F5FAFD] font-semibold text-[#0099D8]"
                  : "text-slate-700 hover:bg-slate-50 hover:text-[#0099D8]"
              }`}
            >
              {category.name}
            </Link>
          );
        })}

      </nav>

    </aside>
  );
}