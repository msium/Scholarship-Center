import Header from '../components/Header'
import Hero from '../components/Hero'
import FeatureCards from '../components/FeatureCards'
import StatsSection from '../components/StatsSection'
import AboutSection from '../components/AboutSection'
import WhyChooseUs from '../components/WhyChooseUs'
import NewsSection from '../components/NewsSection'
import ScholarshipGrid from '../components/ScholarshipGrid'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <FeatureCards />
        <StatsSection />
        <AboutSection />
        <WhyChooseUs />
        <NewsSection />
        <ScholarshipGrid />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
