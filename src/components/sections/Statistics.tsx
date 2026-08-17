import Container from "../layout/Container";

const stats = [
  {
    value: "12+",
    title: "Years of Experience",
    description:
      "Delivering precision dispensing and automation solutions across industries.",
  },
  {
    value: "Custom",
    title: "Machine Development",
    description:
      "Tailor-made dispensing systems designed to match unique production requirements.",
  },
  {
    value: "Precision",
    title: "Dispensing Expertise",
    description:
      "High-accuracy fluid dispensing solutions engineered for consistent performance.",
  },
  {
    value: "End-to-End",
    title: "Solutions",
    description:
      "From material supply to robotic dispensing, complete solutions from a single source.",
  },
];

export default function Statistics() {
  return (
    <section className="bg-[#0F172A] py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-[#1E293B] px-5 py-2 text-sm font-semibold text-[#7DD3FC]">
            Our Expertise
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Engineering Excellence in Dispensing Automation
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            ADOfil delivers innovative dispensing technologies backed by
            engineering knowledge, application expertise and customer-focused
            solutions.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-3xl border border-slate-700 bg-slate-800/50 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#0099D8] hover:shadow-2xl"
            >
              <h3 className="text-5xl font-extrabold text-[#00AEEF]">
                {stat.value}
              </h3>

              <h4 className="mt-5 text-xl font-semibold text-white">
                {stat.title}
              </h4>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}