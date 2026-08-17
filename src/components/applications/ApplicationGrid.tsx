import ApplicationCard from "./ApplicationCard";

type Application = {
  name: string;
  slug: string;
  image: string;
  description: string;
};

type ApplicationGridProps = {
  applications: Application[];
};

export default function ApplicationGrid({
  applications,
}: ApplicationGridProps) {
  return (
    <section className="mt-8">

      {/* Heading */}

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            Industrial Applications
          </h2>

          <p className="mt-2 text-slate-600">
            Browse all ADOfil dispensing applications.
          </p>

        </div>

        <span className="rounded-full bg-[#EAF6FC] px-4 py-2 text-sm font-semibold text-[#0099D8]">
          {applications.length} Applications
        </span>

      </div>

      {/* Grid */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {applications.map((application) => (

          <ApplicationCard
            key={application.slug}
            name={application.name}
            slug={application.slug}
            image={application.image}
            description={application.description}
          />

        ))}

      </div>

    </section>
  );
}