


import Hero from '../components/Services/AppDevelopment/Hero'
import TrustedBySection from '../components/Services/AppDevelopment/TrustedBySection'
import AppBusinessImpact from '../components/Services/AppDevelopment/AppBusinessImpact'
import AppGrowthSection from '../components/Services/AppDevelopment/AppGrowthSection'
import PhoneShowcase from '../components/Services/AppDevelopment/PhoneShowCase'
import AppProcessFaqSection from '../components/Services/AppDevelopment/AppProcessFaqSection'

const AppDevelopment = () => {
  return (
    <main data-nav-offset className="ap-root -mt-[var(--nav-h)] overflow-x-hidden bg-[color:var(--ap-bg)] font-sans text-[color:var(--ap-text)]">
      <style>{`
        .ap-root {
          --ap-bg: #1a1a1a;
          --ap-bg2: #222222;
          --ap-card: #242424;
          --ap-line: rgba(255,255,255,.1);
          --ap-chip: rgba(255,255,255,.05);
          --ap-text: #ffffff;
          --ap-soft: rgba(255,255,255,.65);
          --ap-mute: rgba(255,255,255,.5);
          transition: background-color .3s ease, color .3s ease;
        }
        html.light .ap-root {
          --ap-bg: #ffffff;
          --ap-bg2: #f6f6f6;
          --ap-card: #f1f1f1;
          --ap-line: rgba(0,0,0,.1);
          --ap-chip: rgba(0,0,0,.05);
          --ap-text: #1c1c1c;
          --ap-soft: rgba(28,28,28,.7);
          --ap-mute: rgba(28,28,28,.55);
        }
      `}</style>

      <Hero />
      <TrustedBySection />
      <AppBusinessImpact />
      <AppGrowthSection />
      <PhoneShowcase />
      <AppProcessFaqSection />
    </main>
  )
}

export default AppDevelopment