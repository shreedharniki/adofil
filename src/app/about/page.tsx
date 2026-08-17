import Navbar from "@/components/layout/Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Breadcrumb */}

          <p className="mb-6 text-sm text-slate-500">
            Home / About Us
          </p>

          {/* Hero Section */}

          <div className="rounded-3xl bg-white p-10 shadow-sm">
            <h1 className="mb-6 text-4xl font-bold text-slate-900">
              About ADOfil
            </h1>

            <p className="mb-4 text-lg leading-8 text-slate-600">
              ADOfil is a leading provider of precision dispensing solutions
              designed for modern manufacturing and industrial automation.
            </p>

            <p className="mb-4 leading-8 text-slate-600">
              We specialize in dispensing robots, automation systems, and
              advanced fluid dispensing technologies that improve production
              efficiency and product quality.
            </p>

            <p className="leading-8 text-slate-600">
              Our mission is to deliver reliable, innovative, and
              cost-effective automation solutions for customers worldwide.
            </p>
          </div>

          {/* Company Information */}

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">
                Our Vision
              </h3>

              <p className="text-slate-600">
                To become a global leader in dispensing and automation
                technology.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">
                Our Mission
              </h3>

              <p className="text-slate-600">
                To provide innovative solutions that help manufacturers
                increase productivity.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">
                Our Values
              </h3>

              <p className="text-slate-600">
                Innovation, quality, reliability, and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}