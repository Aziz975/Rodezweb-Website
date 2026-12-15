// import { FaCheck } from "react-icons/fa";

// const ACCENT = "bg-[#f0603a]";

// const checklist = [
//   "Increase conversions",
//   "Improve average order value",
//   "Build customer loyalty",
//   "Reduce cart abandonment",
//   "Support long-term growth",
// ];

// const stats = [
//   ["+83M", "Of businesses worldwide trust Shopify."],
//   ["+287", "Businesses Empowered"],
//   ["99%", "Client Satisfaction Rate"],
// ];

// function TrafficSection() {
//   return (
//     <section className="max-w-6xl mx-auto px-6 py-24 text-center bg-[#1c1c1c] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
//       <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//         Traffic Means Nothing If Your Store Doesn’t Convert
//       </h2>

//       <div className="text-white light:text-[#555555] mt-10 space-y-1">
//         <p>Getting visitors to your store is only half the battle.</p>
//         <p>The real challenge is turning those visitors into customers.</p>
//         <p>
//           A slow, confusing, or poorly designed store can lead to abandoned
//           carts, lost sales, and missed opportunities.
//         </p>
//         <p>
//           We create Shopify stores that combine great design, seamless user
//           experiences, and conversion-focused strategies to help businesses
//           sell more online.
//         </p>
//       </div>

//       <div className="mt-16 flex items-center justify-around gap-6">
//         <img
//           src="/images/shopify-phone-store.png"
//           alt="Phone showing an online store"
//           className="w-1/3 max-w-[320px]"
//           loading="lazy"
//         />

//         <img
//           src="/images/shopify-bag.png"
//           alt="Shopify shopping bag"
//           className="w-1/3 max-w-[260px]"
//           loading="lazy"
//         />
//       </div>
//     </section>
//   );
// }

// function RevenueEngines() {
//   return (
//     <section className="max-w-6xl mx-auto px-6 pb-20 text-center bg-[#1c1c1c] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
//       <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//         We Don’t Just Build Shopify Stores. We Build Revenue Engines.
//       </h2>

//       <p className="rw-lead text-white light:text-[#555555] mt-8">
//         A successful eCommerce store should do more than showcase products.
//       </p>

//       <p className="text-white light:text-[#555555]">It should:</p>

//       <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white light:text-[#555555]">
//         {checklist.map((c) => (
//           <li key={c} className="flex items-center gap-2">
//             <FaCheck className="text-[#f0603a] shrink-0" />
//             {c}
//           </li>
//         ))}
//       </ul>

//       <p className="text-white light:text-[#555555] mt-8">
//         At Rodez Web Technologies, every Shopify store is designed with sales,
//         scalability, and customer experience at its core.
//       </p>

//       <div className="mt-24 rounded-3xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-white">
//         {stats.map(([n, l]) => (
//           <div key={l}>
//             <div className="text-5xl md:text-7xl font-semibold">{n}</div>
//             <div className="text-sm mt-1">{l}</div>
//           </div>
//         ))}

//         <div className="col-span-2 md:col-span-1 text-xl font-bold text-left">
//           Why Shopify Powers Some Of The World’s Fastest Growing Brands
//         </div>
//       </div>
//     </section>
//   );
// }

// export default function ShopifyBusinessImpact() {
//   return (
//     <div className="bg-[#1c1c1c] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
//       <TrafficSection />
//       <RevenueEngines />
//     </div>
//   );
// }




import { FaCheck } from "react-icons/fa";

const checklist = [
  "Increase conversions",
  "Improve average order value",
  "Build customer loyalty",
  "Reduce cart abandonment",
  "Support long-term growth",
];

const stats = [
  ["+83M", "Of businesses worldwide trust Shopify."],
  ["+287", "Businesses Empowered"],
  ["99%", "Client Satisfaction Rate"],
];

function TrafficSection() {
  return (
    <section className="mx-auto max-w-6xl bg-[#1c1c1c] px-6 py-16 text-center text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c] md:py-24">
      <h2 className="rw-heading text-white light:text-[#1c1c1c]">
        Traffic Means Nothing If Your Store Doesn’t Convert
      </h2>

      <div className="mt-8 space-y-1 text-white light:text-[#555555] md:mt-10">
        <p>Getting visitors to your store is only half the battle.</p>
        <p>The real challenge is turning those visitors into customers.</p>
        <p>
          A slow, confusing, or poorly designed store can lead to abandoned
          carts, lost sales, and missed opportunities.
        </p>
        <p>
          We create Shopify stores that combine great design, seamless user
          experiences, and conversion-focused strategies to help businesses
          sell more online.
        </p>
      </div>

      <div className="mt-12 flex items-center justify-center gap-4 sm:justify-around sm:gap-6 md:mt-16">
        <img
          src="/images/shopify-phone-store.png"
          alt="Phone showing an online store"
          className="w-[45%] max-w-[320px] sm:w-1/3"
          loading="lazy"
        />

        <img
          src="/images/shopify-bag.png"
          alt="Shopify shopping bag"
          className="w-[40%] max-w-[260px] sm:w-1/3"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function RevenueEngines() {
  return (
    <section className="mx-auto max-w-6xl bg-[#1c1c1c] px-6 pb-16 text-center text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c] md:pb-20">
      <h2 className="rw-heading text-white light:text-[#1c1c1c]">
        We Don’t Just Build Shopify Stores. We Build Revenue Engines.
      </h2>

      <p className="rw-lead mt-8 text-white light:text-[#555555]">
        A successful eCommerce store should do more than showcase products.
      </p>

      <p className="text-white light:text-[#555555]">It should:</p>

      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white light:text-[#555555]">
        {checklist.map((c) => (
          <li key={c} className="flex items-center gap-2">
            <FaCheck className="shrink-0 text-[#f0603a]" />
            {c}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-white light:text-[#555555]">
        At Rodez Web Technologies, every Shopify store is designed with sales,
        scalability, and customer experience at its core.
      </p>

      <div className="mt-12 grid grid-cols-1 items-center gap-y-8 rounded-2xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-4 py-8 text-center text-white sm:mt-16 sm:gap-y-10 sm:rounded-3xl sm:px-6 sm:py-10 md:grid-cols-4 md:gap-8 md:text-left lg:mt-24">
        {/* Heading: first on mobile, last column on desktop */}
        <div className="order-first text-lg font-bold sm:text-xl md:order-last">
          Why Shopify Powers Some Of The World’s Fastest Growing Brands
        </div>

        {stats.map(([n, l]) => (
          <div key={l}>
            <div className="text-5xl font-semibold sm:text-6xl md:text-5xl lg:text-7xl">
              {n}
            </div>
            <div className="mt-1 text-sm sm:text-base md:text-sm">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ShopifyBusinessImpact() {
  return (
    <div className="bg-[#1c1c1c] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
      <TrafficSection />
      <RevenueEngines />
    </div>
  );
}