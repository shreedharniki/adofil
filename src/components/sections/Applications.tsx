import Image from "next/image";
import Link from "next/link";
import Container from "../layout/Container";

const applications = [
  {
    title: "Gap Filling",
    slug: "gap-filling",
    description:
      "Precision dispensing of thermal interface materials and structural gap fillers.",
    image: "/images/applications/gap-filling.jpg",
  },
  {
    title: "Gasketing",
    slug: "gasketing",
    description:
      "Automated form-in-place gasketing for sealing and environmental protection.",
    image: "/images/applications/gasketing.jpg",
  },
  {
    title: "Potting",
    slug: "potting",
    description:
      "Reliable encapsulation for electronic protection and long-term durability.",
    image: "/images/applications/potting.jpg",
  },
];

export default function Applications() {
  return (
    <section className="bg-white py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-[#EAF1F6] px-5 py-2 text-sm font-semibold text-[#3A5B7A]">
            Applications
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Precision Dispensing Applications
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Discover dispensing solutions engineered for demanding industrial
            applications across automotive, electronics and advanced manufacturing.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {applications.map((application) => (
            <Link
              key={application.slug}
              href={`/applications/${application.slug}`}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={application.image}
                  alt={application.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <h3 className="text-2xl font-bold">
                    {application.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-200">
                    {application.description}
                  </p>

                  <span className="mt-6 inline-flex items-center font-semibold transition-all duration-300 group-hover:translate-x-2">
                    Explore Solution →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link
            href="/applications"
            className="inline-flex items-center rounded-xl bg-[#0099D8] px-8 py-4 font-semibold text-white transition hover:bg-[#0086C2]"
          >
            View All Applications →
          </Link>
        </div>
      </Container>
    </section>
  );
}