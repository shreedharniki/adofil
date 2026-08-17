import Image from "next/image";
import Link from "next/link";
import Container from "../layout/Container";

const industries = [
  {
    title: "Automotive",
    description: "Adhesive dispensing, gasketing, sealing and structural bonding.",
    image: "/images/industries/automotive.jpg",
  },
  {
    title: "Electronics",
    description: "PCB dispensing, underfill, conformal coating and potting.",
    image: "/images/industries/electronics.jpg",
  },
  {
    title: "Medical Devices",
    description: "Precision fluid dispensing for regulated manufacturing.",
    image: "/images/industries/medical.jpg",
  },
  {
    title: "Aerospace",
    description: "High reliability sealing and composite bonding systems.",
    image: "/images/industries/aerospace.jpg",
  },
  {
    title: "EV Battery",
    description: "Gap filling, thermal interface materials and sealing.",
    image: "/images/industries/ev-battery.jpg",
  },
  {
    title: "General Manufacturing",
    description: "Automated dispensing solutions for industrial production.",
    image: "/images/industries/manufacturing.jpg",
  },
];

export default function Industries() {
  return (
    <section className="bg-slate-50 pt-12 pb-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="rounded-full bg-[#EAF1F6] px-5 py-2 text-sm font-semibold text-[#3A5B7A]">
            Industries We Serve
          </span>

          <h2 className="mt-5 text-5xl font-bold text-slate-900">
            Trusted Across Multiple Industries
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Delivering precision dispensing solutions across industries where
            reliability, repeatability and automation matter most.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <Link
              href="/industries"
              key={industry.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={industry.image}
                  alt={industry.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <h3 className="text-2xl font-bold">
                    {industry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-200">
                    {industry.description}
                  </p>

                  <span className="mt-6 inline-flex items-center font-semibold text-white transition-all group-hover:translate-x-2">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}