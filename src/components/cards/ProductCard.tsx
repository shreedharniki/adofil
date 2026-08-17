import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  href: string;
}

export default function ProductCard({
  title,
  category,
  description,
  image,
  href,
}: ProductCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#3A5B7A]">
          {category}
        </p>

        <h3 className="mt-2 text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          {description}
        </p>

        <div className="mt-6 inline-flex items-center font-semibold text-[#3A5B7A] transition-transform group-hover:translate-x-1">
          View Details →
        </div>
      </div>
    </Link>
  );
}