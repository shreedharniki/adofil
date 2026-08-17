interface ApplicationCategoryHeroProps {
  title: string;
  description: string;
}

export default function ApplicationCategoryHero({
  title,
  description,
}: ApplicationCategoryHeroProps) {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0099D8] via-[#007BB5] to-[#005F8F] px-10 py-14 text-white shadow-lg">

      <div className="max-w-4xl">

        <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold tracking-wide backdrop-blur-sm">
          INDUSTRIAL APPLICATIONS
        </span>

        <h1 className="mt-6 text-5xl font-bold leading-tight">

          {title}

        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-9 text-blue-100">

          {description}

        </p>

      </div>

    </section>
  );
}