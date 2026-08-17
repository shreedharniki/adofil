import {
  Cpu,
  Bot,
  Wrench,
  Globe,
  ShieldCheck,
  Settings,
} from "lucide-react";

import Container from "../layout/Container";

const features = [
  {
    icon: Cpu,
    title: "Precision Engineering",
    description:
      "Engineered dispensing systems delivering exceptional accuracy, repeatability and process consistency.",
  },
  {
    icon: Bot,
    title: "Automation Solutions",
    description:
      "Integrated robotic dispensing systems designed to increase productivity and reduce manufacturing costs.",
  },
  {
    icon: Wrench,
    title: "Custom Machine Development",
    description:
      "Tailor-made dispensing solutions developed to match your production process and application requirements.",
  },
  {
    icon: Globe,
    title: "Global Technical Support",
    description:
      "Reliable installation, training and after-sales support for customers across multiple industries.",
  },
  {
    icon: ShieldCheck,
    title: "Proven Reliability",
    description:
      "Built using industrial-grade components for long service life and dependable performance.",
  },
  {
    icon: Settings,
    title: "Complete Dispensing Solutions",
    description:
      "From controllers and valves to robots and meter-mix systems, everything from a single source.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[#F4F7FB] py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#3A5B7A] shadow-sm">
            Why Choose ADOfil
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Trusted Partner for Precision Dispensing
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We combine engineering expertise, industrial automation and
            application knowledge to deliver dispensing solutions that improve
            productivity, accuracy and manufacturing efficiency.
          </p>
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF3F8]">
                  <Icon size={30} className="text-[#0099D8]" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}