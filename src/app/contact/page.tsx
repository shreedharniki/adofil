import Navbar from "@/components/layout/Navbar";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Breadcrumb */}

          <p className="mb-6 text-sm text-slate-500">
            Home / Contact
          </p>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Information */}

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h1 className="mb-6 text-4xl font-bold text-slate-900">
                Contact Us
              </h1>

              <div className="space-y-4 text-slate-600">
                <p>
                  <strong>Address:</strong>
                  <br />
                  ADOfil Limited
                  <br />
                  London, United Kingdom
                </p>

                <p>
                  <strong>Phone:</strong>
                  <br />
                  +44 1234 567890
                </p>

                <p>
                  <strong>Email:</strong>
                  <br />
                  info@adofil.com
                </p>
              </div>
            </div>

            {/* Contact Form */}

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-semibold">
                Send a Message
              </h2>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-lg border p-3"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-lg border p-3"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-lg border p-3"
                />

                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="w-full rounded-lg border p-3"
                />

                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-6 py-3 text-white"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}