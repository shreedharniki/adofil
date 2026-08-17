"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const applications = [
  {
    name: "Bonding",
    href: "/applications/bonding",
  },
  {
    name: "Sealing",
    href: "/applications/sealing",
  },
  {
    name: "Gasketing",
    href: "/applications/gasketing",
  },
  {
    name: "Potting",
    href: "/applications/potting",
  },
  {
    name: "Encapsulation",
    href: "/applications/encapsulation",
  },
  {
    name: "Conformal Coating",
    href: "/applications/conformal-coating",
  },
  {
    name: "Underfill",
    href: "/applications/underfill",
  },
  {
    name: "Thermal Interface Material",
    href: "/applications/thermal-interface-material",
  },
  {
    name: "Lubricant Dispensing",
    href: "/applications/lubricant-dispensing",
  },
  {
    name: "UV Dispensing",
    href: "/applications/uv-dispensing",
  },
];

export default function ApplicationSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 rounded-xl border border-slate-200 bg-white">

      {/* Heading */}

      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-xl font-bold text-slate-900">
          Applications
        </h2>

      </div>

      {/* Navigation */}

      <nav>

        <Link
          href="/applications"
          className={`block border-b border-slate-100 px-6 py-4 text-[15px] transition-all duration-200 ${
            pathname === "/applications"
              ? "border-l-4 border-l-[#0099D8] bg-[#F5FAFD] font-semibold text-[#0099D8]"
              : "text-slate-700 hover:bg-slate-50 hover:text-[#0099D8]"
          }`}
        >
          All Applications
        </Link>

        {applications.map((application) => {

          const active = pathname.startsWith(application.href);

          return (

            <Link
              key={application.name}
              href={application.href}
              className={`block border-b border-slate-100 px-6 py-4 text-[15px] transition-all duration-200 ${
                active
                  ? "border-l-4 border-l-[#0099D8] bg-[#F5FAFD] font-semibold text-[#0099D8]"
                  : "text-slate-700 hover:bg-slate-50 hover:text-[#0099D8]"
              }`}
            >
              {application.name}
            </Link>

          );

        })}

      </nav>

    </aside>
  );
}