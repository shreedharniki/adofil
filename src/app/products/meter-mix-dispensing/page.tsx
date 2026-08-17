import Link from "next/link";
import Image from "next/image";

export default function MeterMixDispensingPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <h1 className="text-4xl font-bold text-slate-900">
        Meter Mix Dispensing Systems
      </h1>

      <p className="mt-4 text-slate-600">
        High-performance meter mix dispensing systems for precise
        two-component material metering, mixing and dispensing.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        <Link
          href="/products/meter-mix-dispensing/mixpro50"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
        >
          <div className="relative h-64 bg-slate-50">

            <Image
              src="/images/products/mixpro50.png"
              alt="MIXPRO50"
              fill
              className="object-contain p-6"
            />

          </div>

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              MIXPRO50
            </h2>

            <p className="mt-3 text-slate-600">
              Precision two-component meter mix dispensing system.
            </p>

          </div>

        </Link>

      </div>

    </main>
  );
}