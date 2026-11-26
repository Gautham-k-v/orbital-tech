import Hero from '../components/Hero'
import CategorySection from '../components/CategorySection'
import FeaturedProducts from '../components/FeaturedProducts'
import NewArrivals from '../components/NewArrivals'
import GamingCampaign from '../components/GamingCampaign'
import BenefitsSection from '../components/BenefitsSection'
import Testimonials from '../components/Testimonials'
import TechJournal from '../components/TechJournal'
import Newsletter from '../components/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <NewArrivals />
      <GamingCampaign />
      <BenefitsSection />
      <Testimonials />
      <TechJournal />
      <Newsletter />
    </>
  )
}
