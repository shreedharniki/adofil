"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const industries = [
  {
    name: "Automotive",
    href: "/industries/automotive",
  },
  {
    name: "EV & Battery",
    href: "/industries/ev-battery",
  },
  {
    name: "Electronics",
    href: "/industries/electronics",
  },
  {
    name: "PCB Manufacturing",
    href: "/industries/pcb-manufacturing",
  },
  {
    name: "Appliances",
    href: "/industries/appliances",
  },
  {
    name: "Medical Devices",
    href: "/industries/medical-devices",
  },
  {
    name: "Aerospace",
    href: "/industries/aerospace",
  },
  {
    name: "Industrial Equipment",
    href: "/industries/industrial-equipment",
  },
  {
    name: "Solar & Renewable Energy",
    href: "/industries/solar-renewable-energy",
  },
  {
    name: "Consumer Products",
    href: "/industries/consumer-products",
  },
];

export default function IndustrySidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 h-fit rounded-xl border border-slate-200 bg-white">

      {/* Heading */}

      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-xl font-bold text-slate-900">
          Industries
        </h2>
      </div>

      {/* Navigation */}

      <nav>

        {/* All Industries */}

        <Link
          href="/industries"
          className={`block border-b border-slate-100 px-6 py-4 text-[15px] transition-all duration-200 ${
            pathname === "/industries"
              ? "border-l-4 border-l-[#0099D8] bg-[#F5FAFD] font-semibold text-[#0099D8]"
              : "text-slate-700 hover:bg-slate-50 hover:text-[#0099D8]"
          }`}
        >
          All Industries
        </Link>

        {/* Industry Links */}

        {industries.map((industry) => {
          const active = pathname.startsWith(industry.href);

          return (
            <Link
              key={industry.name}
              href={industry.href}
              className={`block border-b border-slate-100 px-6 py-4 text-[15px] transition-all duration-200 ${
                active
                  ? "border-l-4 border-l-[#0099D8] bg-[#F5FAFD] font-semibold text-[#0099D8]"
                  : "text-slate-700 hover:bg-slate-50 hover:text-[#0099D8]"
              }`}
            >
              {industry.name}
            </Link>
          );
        })}

      </nav>

    </aside>
  );
}