// import React from 'react'
// import DigitalMarketing from '../components/Services/DigitalMarketing/DigitalMarketing'
// import BeingOnline from '../components/Services/DigitalMarketing/BeingOnline'
// import DigitalMarketingGrowth from '../components/Services/DigitalMarketing/DigitalMarketingGrowth'
// import DigitalMarketingProcess from '../components/Services/DigitalMarketing/DigitalMarketingProcess'
// import DigitalMarketingFaq from '../components/Services/DigitalMarketing/DigitalMarketingFaq'
// import DigitalMarketingCta from '../components/Services/DigitalMarketing/DigitalMarketingCta'

// const DigitalPage = () => {
//   return (
//        <>
//        <DigitalMarketing></DigitalMarketing>
//        <BeingOnline></BeingOnline>
//        <DigitalMarketingGrowth></DigitalMarketingGrowth>
//        <DigitalMarketingProcess></DigitalMarketingProcess>
//        <DigitalMarketingFaq></DigitalMarketingFaq>
//        <DigitalMarketingCta></DigitalMarketingCta>
       
//        </>
//   )
// }

// export default DigitalPage



import React from 'react'
import DigitalMarketing from '../components/Services/DigitalMarketing/DigitalMarketing'
import BeingOnline from '../components/Services/DigitalMarketing/BeingOnline'
import DigitalMarketingGrowth from '../components/Services/DigitalMarketing/DigitalMarketingGrowth'
import DigitalMarketingProcess from '../components/Services/DigitalMarketing/DigitalMarketingProcess'
import DigitalMarketingFaq from '../components/Services/DigitalMarketing/DigitalMarketingFaq'
import DigitalMarketingCta from '../components/Services/DigitalMarketing/DigitalMarketingCta'

const DigitalPage = () => {
  return (
<<<<<<< HEAD
    <main data-nav-offset className="-mt-[var(--nav-h)] overflow-x-hidden bg-[#1a1a1a] font-sans text-white">
=======
    <main className="dm-root overflow-x-hidden bg-[color:var(--dm-bg)] font-sans text-[color:var(--dm-text)]">
      <style>{`
        .dm-root {
          --dm-bg: #1a1a1a;
          --dm-bg2: #222222;
          --dm-card: #262626;
          --dm-line: rgba(255,255,255,.1);
          --dm-chip: rgba(255,255,255,.1);
          --dm-text: #ffffff;
          --dm-soft: rgba(255,255,255,.65);
          --dm-mute: rgba(255,255,255,.5);
          transition: background-color .3s ease, color .3s ease;
        }
        html.light .dm-root {
          --dm-bg: #ffffff;
          --dm-bg2: #f6f6f6;
          --dm-card: #f1f1f1;
          --dm-line: rgba(0,0,0,.1);
          --dm-chip: rgba(0,0,0,.08);
          --dm-text: #1c1c1c;
          --dm-soft: rgba(28,28,28,.7);
          --dm-mute: rgba(28,28,28,.55);
        }
      `}</style>

>>>>>>> d55856333daf42cbaffb6fb96adbb23053cc5b49
      <DigitalMarketing />
      <BeingOnline />
      <DigitalMarketingGrowth />
      <DigitalMarketingProcess />
      <DigitalMarketingFaq />
      <DigitalMarketingCta />
    </main>
  )
}

export default DigitalPage