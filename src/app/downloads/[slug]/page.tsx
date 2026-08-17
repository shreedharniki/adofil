import Navbar from "@/components/layout/Navbar";

import DownloadHero from "@/components/downloads/DownloadHero";
import DownloadDetails from "@/components/downloads/DownloadDetails";

type DownloadPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DownloadPage({
  params,
}: DownloadPageProps) {
  const { slug } = await params;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Hero */}

          <DownloadHero slug={slug} />

          {/* Details */}

          <div className="mt-10">

            <DownloadDetails slug={slug} />

          </div>

        </div>

      </main>
    </>
  );
}