import ShopifyCTA from "../components/Services/ShopifyDevelopment/ShopifyCTA";
import ShopifyHero from "../components/Services/ShopifyDevelopment/ShopifyHero";
import ShopifyProcess from "../components/Services/ShopifyDevelopment/ShopifyProcess";
import ShopifySolutions from "../components/Services/ShopifyDevelopment/ShopifySolutions";
import ShopifyStats from "../components/Services/ShopifyDevelopment/ShopifyStats";
import ShopifyProjects from "../components/Services/ShopifyDevelopment/ShopifyProjects";


// Animations and hover effects used by the Shopify sections (sp- classes)
const SHOPIFY_FX = `
  @keyframes spFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-16px) } }
  @keyframes spSpin { to { transform: rotate(360deg) } }
  @keyframes spPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(240,90,45,.55), 0 0 12px #f05a2d } 70% { box-shadow: 0 0 0 10px rgba(240,90,45,0), 0 0 12px #f05a2d } }
  @keyframes spPop { from { opacity: 0; transform: translateY(14px) scale(.6) } to { opacity: 1; transform: none } }
  @keyframes spSweep { from { transform: translateX(-120%) skewX(-20deg) } to { transform: translateX(260%) skewX(-20deg) } }
  @keyframes spDrift { 0%,100% { transform: translate(0,0) } 50% { transform: translate(40px,30px) } }
  @keyframes spBreathe { 0%,100% { opacity: .55; transform: translate(-50%,-50%) scale(.9) } 50% { opacity: 1; transform: translate(-50%,-50%) scale(1.08) } }

  .sp-float { animation: spFloat 6s ease-in-out infinite; }

  /* hero logo tile */
  .sp-logo-tile { transition: box-shadow .4s ease, border-color .4s ease; }
  .sp-logo-tile:hover { border-color: rgba(240,90,45,.6); box-shadow: 0 0 120px rgba(240,90,45,.55); }
  .sp-ring {
    background: conic-gradient(from 0deg, transparent, rgba(240,90,45,.55), transparent 40%, rgba(149,191,71,.35), transparent 75%);
    filter: blur(18px); animation: spSpin 9s linear infinite;
  }
  .sp-orbit { animation: spSpin 14s linear infinite; }

  /* platform icons under the hero button */
  .sp-platform {
    opacity: 0; animation: spPop .6s cubic-bezier(.34,1.56,.64,1) forwards;
    transition: transform .35s cubic-bezier(.34,1.56,.64,1), background-color .3s ease, box-shadow .3s ease;
  }
  .sp-platform:hover { transform: translateY(-6px) scale(1.15) rotate(-6deg); background: rgba(255,255,255,.08); box-shadow: 0 10px 24px -8px rgba(240,90,45,.6); }
  html.light .sp-platform:hover { background: #f4f4f4; }

  /* cards: lift, orange border, glow and a spotlight that follows the pointer */
  .sp-card {
    position: relative; overflow: hidden; isolation: isolate;
    transition: transform .4s cubic-bezier(.22,1,.36,1), border-color .35s ease, box-shadow .4s ease;
  }
  .sp-card::before {
    content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .35s ease;
    background: radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(240,90,45,.18), transparent 70%);
  }
  .sp-card:hover { transform: translateY(-8px); border-color: rgba(240,90,45,.6); box-shadow: 0 22px 45px -18px rgba(240,90,45,.55); }
  .sp-card:hover::before { opacity: 1; }
  .sp-num, .sp-stat { display: inline-block; transition: transform .4s cubic-bezier(.34,1.56,.64,1); transform-origin: left center; }
  .sp-card:hover .sp-num, .sp-card:hover .sp-stat { transform: scale(1.12); }
  .sp-underline { width: 0; transition: width .5s cubic-bezier(.22,1,.36,1); }
  .sp-card:hover .sp-underline { width: 100%; }

  /* "Conversion focused" badge shine */
  .sp-shine { position: relative; overflow: hidden; }
  .sp-shine::after {
    content: ""; position: absolute; inset: 0; width: 40%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
    animation: spSweep 3.5s ease-in-out infinite 1s;
  }

  .sp-point { transition: transform .3s ease, color .3s ease; }
  .sp-point:hover { transform: translateX(6px); color: #f05a2d; }

  /* phone mockup */
  .sp-blob { animation: spBreathe 6s ease-in-out infinite; }
  .sp-phone { transition: filter .4s ease; }
  .sp-phone:hover { filter: drop-shadow(0 25px 40px rgba(240,90,45,.45)); }

  /* process */
  .sp-dot { animation: spPulse 2.2s ease-out infinite; }
  .sp-bar { position: relative; overflow: hidden; }
  .sp-bar::after {
    content: ""; position: absolute; inset: 0; width: 40%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent);
    animation: spSweep 2.4s ease-in-out infinite 1.8s;
  }

  /* call to action */
  .sp-cta::after {
    content: ""; position: absolute; inset: 0; width: 30%; pointer-events: none; transform: translateX(-120%) skewX(-20deg);
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
  }
  .sp-cta:hover::after { animation: spSweep 1.3s ease-in-out; }
  .sp-spot { animation: spDrift 9s ease-in-out infinite; }
  .sp-spot-2 { animation-duration: 12s; animation-direction: reverse; }
  .sp-btn { transition: transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease, background-color .3s ease, border-color .3s ease; }
  .sp-btn:hover { transform: translateY(-4px); }
  .sp-btn-main:hover { box-shadow: 0 14px 30px -10px rgba(0,0,0,.45); }
  .sp-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

  @media (prefers-reduced-motion: reduce) {
    .sp-float, .sp-ring, .sp-orbit, .sp-dot, .sp-blob, .sp-spot, .sp-shine::after, .sp-bar::after, .sp-cta:hover::after { animation: none !important; }
    .sp-platform { animation: none; opacity: 1; }
    .sp-card, .sp-btn, .sp-platform, .sp-num, .sp-stat, .sp-point { transition: none !important; }
    .sp-card:hover, .sp-btn:hover, .sp-platform:hover, .sp-point:hover,
    .sp-card:hover .sp-num, .sp-card:hover .sp-stat { transform: none !important; }
  }
`;


const ShopifyDevelopment = () => {
  return (
      <main data-nav-offset className="-mt-[var(--nav-h)] overflow-x-clip bg-[#141414] light:bg-white font-['Manrope',sans-serif] text-white light:text-[#1c1c1c]">
        <style>{SHOPIFY_FX}</style>
        <ShopifyHero />
        <ShopifyStats />
        <ShopifySolutions />
        <ShopifyProjects />
        <ShopifyProcess />
        <ShopifyCTA />
      </main>
    );
}

export default ShopifyDevelopment