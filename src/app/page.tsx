import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Industries from "@/components/sections/Industries";
import Applications from "@/components/sections/Applications";
import WhyChoose from "@/components/sections/WhyChoose";
import Statistics from "@/components/sections/Statistics";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <FeaturedProducts />

        <Industries />

        <Applications />

        <WhyChoose />

        <Statistics />
      </main>
    </>
  );
}