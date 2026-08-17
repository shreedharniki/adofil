import IndustryCard from "./IndustryCard";

type Industry = {
  name: string;
  slug: string;
  image: string;
  description: string;
};

type IndustryGridProps = {
  industries: Industry[];
};

export default function IndustryGrid({
  industries,
}: IndustryGridProps) {
  return (
    <section className="mt-8">

      {/* Heading */}

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            Industries We Serve
          </h2>

          <p className="mt-2 text-slate-600">
            Discover dispensing solutions across multiple industries.
          </p>

        </div>

        <span className="rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">
          {industries.length} Industries
        </span>

      </div>

      {/* Industry Grid */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {industries.map((industry) => (

          <IndustryCard
            key={industry.slug}
            name={industry.name}
            slug={industry.slug}
            image={industry.image}
            description={industry.description}
          />

        ))}

      </div>

    </section>
  );
}