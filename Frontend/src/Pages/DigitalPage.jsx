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
    <main data-nav-offset className="-mt-[var(--nav-h)] overflow-x-hidden bg-[#1a1a1a] font-sans text-white">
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
