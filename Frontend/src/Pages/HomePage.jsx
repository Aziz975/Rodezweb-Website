import HeroMarquee from '../components/Home/HeroMarquee'
import BrandShowcase from '../components/Home/BrandShowcase'
import DigitalMarketing from '../components/Home/DigitalMarketing'
import ServicesSection from '../components/Home/ServiceSection'
import ProcessSection from '../components/Home/ProcessSection'
import TestimonialsSection from '../components/Home/TestimonialsSection'
import BlogSection from '../components/Home/BlogSection'
import WhyChooseSection from '../components/Home/WhyChooseSection'
import FaqSection from '../components/Home/FaqSection'
import Ourteam from '../components/Home/OurTeam'


const Home = () => {
  return (
   <>
  <HeroMarquee></HeroMarquee>
  <BrandShowcase></BrandShowcase>
  <DigitalMarketing></DigitalMarketing>
  <ServicesSection></ServicesSection>
  {/* <Ourteam></Ourteam> */}
  <ProcessSection></ProcessSection>
  <TestimonialsSection></TestimonialsSection>
  <BlogSection></BlogSection>
  <WhyChooseSection></WhyChooseSection>
  <FaqSection></FaqSection>
   </>
  )
}

export default Home
