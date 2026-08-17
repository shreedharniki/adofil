import Navbar from "@/components/layout/Navbar";
import ProductHero from "@/components/products/ProductHero";
import ProductTabs from "@/components/products/ProductTabs";

export default function Page() {
  return (
    <>
      <Navbar />
      <ProductHero />
      <ProductTabs />
    </>
  );
}