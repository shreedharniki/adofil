import Navbar from "@/components/layout/Navbar";

import IndustryHero from "@/components/industries/IndustryHero";
import IndustryTabs from "@/components/industries/IndustryTabs";

type IndustryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function IndustryPage({
  params,
}: IndustryPageProps) {
  const { slug } = await params;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Hero */}

          <IndustryHero slug={slug} />

          {/* Tabs */}

          <div className="mt-10">

            <IndustryTabs slug={slug} />

          </div>

        </div>

      </main>
    </>
  );
}