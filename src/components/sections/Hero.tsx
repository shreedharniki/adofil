import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[55vh] min-h-[460px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero/hero-machine.png"
        alt="Industrial Dispensing Automation"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/70 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-start pt-14 lg:pt-16">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
          <div className="max-w-2xl">

            {/* Badge */}
            <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
              Precision Fluid Dispensing Solutions
            </span>

            {/* Heading */}
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white lg:text-[52px]">
              Precision Fluid
              <br />
              Dispensing
              <br />
              Solutions
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-200">
              Advanced dispensing systems, robotic automation, meter mix
              solutions and precision fluid handling engineered for modern
              manufacturing.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-xl bg-[#3A5B7A] px-6 py-3 font-semibold text-white transition hover:bg-[#2E4A63]"
              >
                Explore Products
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
              >
                Contact Sales
              </Link>
            </div>

            {/* Features */}
            <div className="mt-7 flex flex-wrap gap-6 text-sm text-white">
              <span>✓ Precision Engineering</span>
              <span>✓ Robotic Automation</span>
              <span>✓ Global Support</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}