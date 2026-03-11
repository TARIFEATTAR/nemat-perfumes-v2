import { getAllProducts } from "@/lib/shopify/products";
import { HeroSection } from "@/components/sections/HeroSection";
import { CollectionsGrid } from "@/components/sections/CollectionsGrid";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { CraftsmanshipSection } from "@/components/sections/CraftsmanshipSection";
import { ProductGrid } from "@/components/products/ProductGrid";

export default async function Home() {
  const products = await getAllProducts();

  // PRD Section 6 mentions selecting 8 featured products
  const featuredProducts = products.slice(0, 8);

  return (
    <>
      <HeroSection />
      <CollectionsGrid />
      <HeritageSection />
      <ProductGrid
        products={featuredProducts}
        title="Bestselling Fragrances"
        actionHref="/collections/all"
        actionText="View All"
      />
      <CraftsmanshipSection />
    </>
  );
}
