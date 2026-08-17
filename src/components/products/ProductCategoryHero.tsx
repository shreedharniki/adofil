interface ProductCategoryHeroProps {
  title: string;
  description: string;
}

export default function ProductCategoryHero({
  title,
  description,
}: ProductCategoryHeroProps) {
  return (
    <section className="mb-8">

      {/* Breadcrumb */}

      <div className="text-sm text-slate-500">
        Home
        <span className="mx-2">/</span>
        Products
      </div>

      {/* Title */}

      <div className="mt-4 flex items-end justify-between border-b border-slate-200 pb-5">

        <div>

          <h1 className="text-4xl font-bold text-slate-900">
            {title}
          </h1>

          <p className="mt-3 max-w-4xl text-[15px] leading-7 text-slate-600">
            {description}
          </p>

        </div>

        <div className="text-right">

          <p className="text-sm text-slate-500">
            Products
          </p>

          <h3 className="text-3xl font-bold text-[#0099D8]">
            4
          </h3>

        </div>

      </div>

    </section>
  );
}