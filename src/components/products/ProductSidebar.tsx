"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  {
    name: "Dispensing Robots",
    href: "/products/dispensing-robots",
  },
  {
    name: "Dispensing Controllers",
    href: "/products/dispensing-controllers",
  },
  {
    name: "Dispensing Valves",
    href: "/products/dispensing-valves",
  },
  {
    name: "Meter Mix Dispensing",
    href: "/products/meter-mix-dispensing",
  },
  {
    name: "Material Supply Systems",
    href: "/products/material-supply-systems",
  },
  {
    name: "Dispensing Accessories",
    href: "/products/dispensing-accessories",
  },
];

export default function ProductSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 rounded-xl border border-slate-200 bg-white">

      {/* Heading */}

      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-xl font-bold text-slate-900">
          Our Products
        </h2>
      </div>

      {/* Menu */}

      <nav>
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