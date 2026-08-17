import MixPro50Hero from "@/components/products/MixPro50Hero";
import MixPro50Tabs from "@/components/products/MixPro50Tabs";

export const metadata = {
  title: "MIXPRO50 | ADOfil",
  description:
    "MIXPRO50 Meter Mix Dispensing System for precision two-component dispensing applications.",
};

export default function MixPro50Page() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      {/* Hero Section */}
      <MixPro50Hero />

      {/* Tabs Section */}
      <div className="mt-10">
        <MixPro50Tabs />
      </div>

    </main>
  );
}