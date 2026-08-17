import Navbar from "@/components/layout/Navbar";
import ApplicationHero from "@/components/applications/ApplicationHero";
import ApplicationTabs from "@/components/applications/ApplicationTabs";

type ApplicationPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ApplicationPage({
  params,
}: ApplicationPageProps) {
  const { slug } = await params;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-6 py-10">

          <ApplicationHero slug={slug} />

          <div className="mt-10">
            <ApplicationTabs slug={slug} />
          </div>

        </div>
      </main>
    </>
  );
}