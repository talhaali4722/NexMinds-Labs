import { lazy, Suspense, useState, useCallback } from 'react'
import { Loader } from '@/components/Loader'
import { CustomCursor } from '@/components/CustomCursor'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { Navbar } from '@/components/Navbar'
import { useLenis, useReducedMotion } from '@/hooks/useLenis'
import { Hero } from '@/sections/Hero'

const About = lazy(() => import('@/sections/About').then((m) => ({ default: m.About })))
const Services = lazy(() => import('@/sections/Services').then((m) => ({ default: m.Services })))
const WhyChooseUs = lazy(() => import('@/sections/WhyChooseUs').then((m) => ({ default: m.WhyChooseUs })))
const Process = lazy(() => import('@/sections/Process').then((m) => ({ default: m.Process })))
const TechStack = lazy(() => import('@/sections/TechStack').then((m) => ({ default: m.TechStack })))
const FeaturedProjects = lazy(() => import('@/sections/FeaturedProjects').then((m) => ({ default: m.FeaturedProjects })))
const Testimonials = lazy(() => import('@/sections/Testimonials').then((m) => ({ default: m.Testimonials })))
const Achievements = lazy(() => import('@/sections/Achievements').then((m) => ({ default: m.Achievements })))
const FAQ = lazy(() => import('@/sections/FAQ').then((m) => ({ default: m.FAQ })))
const Contact = lazy(() => import('@/sections/Contact').then((m) => ({ default: m.Contact })))
const Footer = lazy(() => import('@/sections/Footer').then((m) => ({ default: m.Footer })))

function SectionFallback() {
  return <div className="section-padding min-h-[200px]" />
}

function App() {
  const [loading, setLoading] = useState(true)
  const reducedMotion = useReducedMotion()
  useLenis(!reducedMotion && !loading)

  const handleLoadComplete = useCallback(() => {
    setLoading(false)
  }, [])

  return (
    <>
      {loading && <Loader onComplete={handleLoadComplete} />}
      <CustomCursor />
      <AnimatedBackground />
      <Navbar />

      <main className="relative z-10">
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <About />
          <Services />
          <WhyChooseUs />
          <Process />
          <TechStack />
          <FeaturedProjects />
          <Testimonials />
          <Achievements />
          <FAQ />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </>
  )
}

export default App
