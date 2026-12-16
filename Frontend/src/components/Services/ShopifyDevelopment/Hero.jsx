// import { FaShopify, FaGoogle, FaAmazon } from "react-icons/fa";

// const ACCENT = "bg-[#f0603a]";

// export default function Hero() {
//   return (
//     <>
//       <section
//         data-nav-hero
//         className="h-40 sm:h-52 md:h-[340px] flex items-center justify-center bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "linear-gradient(to bottom, rgba(0,0,0,0) 60%, #1c1c1c 100%), url('/images/shopify-banner.png')",
//         }}
//       >
//         <h1 className="rw-display text-white text-center">
//           Shopify Development
//         </h1>
//       </section>

//       <section className="bg-[#1c1c1c] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
//         <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
//           <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//             Shopify Stores Built
//             <span className="block text-[#f05a2d]">
//               To Sell, Scale &amp; Succeed
//             </span>
//           </h2>

//           <div>
//             <p className="rw-lead text-white light:text-[#555555] text-justify">
//               From startup brands to growing eCommerce businesses, we build
//               Shopify stores designed to attract customers, increase
//               conversions, and drive sustainable growth.
//             </p>

//             <div className="mt-8 flex flex-wrap items-center gap-3">
//               <a
//                 href="/contact"
//                 className={`${ACCENT} text-white rounded-full px-8 py-3`}
//               >
//                 Book A Discovery Call
//               </a>

//               <span className="flex-1" />

//               {[FaShopify, FaGoogle, FaAmazon].map((Icon, i) => (
//                 <span
//                   key={i}
//                   className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-neutral-800 text-white transition-colors duration-300 hover:bg-[#f15a3a] hover:text-white light:bg-[#eeeeee] light:text-[#1c1c1c] sm:h-12 sm:w-12"
//                 >
//                   <Icon />
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Full-width Shopify visual strip */}
//       <img
//         src="/images/shopify-strip.png"
//         alt="Shopify logo on a stack of phones"
//         className="w-full max-h-[710px] object-cover"
//         loading="lazy"
//       />
//     </>
//   );
// }



import { Link } from "react-router-dom";
import { FaShopify, FaGoogle, FaAmazon } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <>
      <section
        data-nav-hero
        className="flex h-40 items-center justify-center bg-cover bg-center px-4 sm:h-52 md:h-[340px]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 60%, #1c1c1c 100%), url('/images/shopify-banner.png')",
        }}
      >
        <h1 className="rw-display text-center text-white">
          Shopify Development
        </h1>
      </section>

      <section className="bg-[#1c1c1c] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="rw-heading text-white light:text-[#1c1c1c]">
            Shopify Stores Built
            <span className="block text-[#f05a2d]">
              To Sell, Scale &amp; Succeed
            </span>
          </h2>

          <div>
            <p className="rw-lead text-justify text-white light:text-[#555555]">
              From startup brands to growing eCommerce businesses, we build
              Shopify stores designed to attract customers, increase
              conversions, and drive sustainable growth.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f15a3a] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff704d] hover:shadow-[0_0_25px_rgba(241,90,58,0.2)] sm:w-auto sm:px-6 sm:text-base"
              >
                Book A Discovery Call
                <ArrowUpRight size={18} />
              </Link>

              <div className="flex items-center justify-center gap-2 sm:justify-end sm:gap-3">
                {[FaShopify, FaGoogle, FaAmazon].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-neutral-800 text-white transition-colors duration-300 hover:bg-[#f15a3a] hover:text-white light:bg-[#eeeeee] light:text-[#1c1c1c] sm:h-12 sm:w-12"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Shopify visual strip */}
      <img
        src="/images/shopify-strip.png"
        alt="Shopify logo on a stack of phones"
        className="max-h-[710px] w-full object-cover"
        loading="lazy"
      />
    </>
  );
}