import PressureTankHero from "@/components/products/PressureTankHero";
import PressureTankTabs from "@/components/products/PressureTankTabs";

export const metadata = {
  title: "Pressure Tank | ADOfil",
  description:
    "ADOfil Stainless Steel Pressure Tank for adhesive, sealant and fluid dispensing applications.",
};

export default function PressureTankPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <PressureTankHero />

      <div className="mt-10">
        <PressureTankTabs />
      </div>

    </main>
  );
}