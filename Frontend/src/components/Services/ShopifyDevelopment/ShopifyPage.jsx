import ShopifyHero from "./ShopifyHero";
import ShopifyStats from "./ShopifyStats";
import ShopifySolutions from "./ShopifySolutions";
import ShopifyProcess from "./ShopifyProcess";
import ShopifyCTA from "./ShopifyCTA";

export default function ShopifyPage() {
  return (
    <main className="bg-[#141414] font-['Manrope',sans-serif] text-white">
      <ShopifyHero />
      <ShopifyStats />
      <ShopifySolutions />
      <ShopifyProcess />
      <ShopifyCTA />
    </main>
  );
}
