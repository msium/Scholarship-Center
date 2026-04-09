import Header from '../components/Header'
import Hero from '../components/Hero'
import FeatureCards from '../components/FeatureCards'
import StatsSection from '../components/StatsSection'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import NewsPreview from '../components/NewsPreview'
import ScholarshipGrid from '../components/ScholarshipGrid'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeatureCards />
        <StatsSection />
        <About />
        <WhyChooseUs />
        <NewsPreview />
        <ScholarshipGrid />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
