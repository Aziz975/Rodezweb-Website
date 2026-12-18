
import React from 'react'
import Hero from '../components/Services/WordpressDevelopment/Hero'
import WordpressBusinessImpact from '../components/Services/WordpressDevelopment/WordpressBusinessImpact'
import WordpressGrowthSection from '../components/Services/WordpressDevelopment/WordpressGrowthSection'
import WordpressProcessFaqSection from '../components/Services/WordpressDevelopment/WordpressProcessFaqSection'
import TrustedBySection from '../components/Services/WordpressDevelopment/TrustedBySection'
import WordpressProjects from '../components/Services/WordpressDevelopment/WordpressProjects'

const WordpressPage = () => {
  return (
    <main
      data-nav-offset
      className="wp-root -mt-[var(--nav-h)] overflow-x-hidden bg-[color:var(--wp-bg)] font-sans text-[color:var(--wp-text)]"
    >
      <style>{`
        .wp-root {
          --wp-bg: #1a1a1a;
          --wp-bg2: #222222;
          --wp-card: #262626;
          --wp-line: rgba(255,255,255,.1);
          --wp-chip: rgba(255,255,255,.1);
          --wp-grid-line: rgba(255,255,255,.06);
          --wp-text: #ffffff;
          --wp-soft: rgba(255,255,255,.65);
          --wp-mute: rgba(255,255,255,.5);
          transition: background-color .3s ease, color .3s ease;
        }

        html.light .wp-root {
          --wp-bg: #ffffff;
          --wp-bg2: #f6f6f6;
          --wp-card: #f1f1f1;
          --wp-line: rgba(0,0,0,.1);
          --wp-chip: rgba(0,0,0,.08);
          --wp-grid-line: rgba(28,28,28,.08);
          --wp-text: #1c1c1c;
          --wp-soft: rgba(28,28,28,.7);
          --wp-mute: rgba(28,28,28,.55);
        }
      `}</style>

      <Hero />
      <WordpressBusinessImpact />
      <WordpressGrowthSection />
      <WordpressProjects />
      <WordpressProcessFaqSection />
      <TrustedBySection />
    </main>
  )
}

export default WordpressPage
