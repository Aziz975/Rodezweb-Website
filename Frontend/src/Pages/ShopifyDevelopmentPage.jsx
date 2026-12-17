import ShopifyCTA from "../components/Services/ShopifyDevelopment/ShopifyCTA";
import ShopifyHero from "../components/Services/ShopifyDevelopment/ShopifyHero";
import ShopifyProcess from "../components/Services/ShopifyDevelopment/ShopifyProcess";
import ShopifySolutions from "../components/Services/ShopifyDevelopment/ShopifySolutions";
import ShopifyStats from "../components/Services/ShopifyDevelopment/ShopifyStats";


const ShopifyDevelopment = () => {
  return (
      <main data-nav-offset className="-mt-[var(--nav-h)] bg-[#141414] light:bg-white font-['Manrope',sans-serif] text-white light:text-[#1c1c1c]">
        <ShopifyHero />
        <ShopifyStats />
        <ShopifySolutions />
        <ShopifyProcess />
        <ShopifyCTA />
      </main>
    );
}

export default ShopifyDevelopment