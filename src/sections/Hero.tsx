import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, wordReveal } from '@/animations/variants'
import { SITE } from '@/constants/site'
import { MagneticButton } from '@/components/MagneticButton'
import { ScrollIndicator } from '@/components/ScrollIndicator'

const NeuralNetwork = lazy(() =>
  import('@/three/NeuralNetwork').then((m) => ({ default: m.NeuralNetwork }))
)

const headline = SITE.tagline.split(' ')

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding pt-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          <motion.div variants={wordReveal} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-accent-secondary">
              <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
              Next-Gen Software Engineering
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-8">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                variants={wordReveal}
                className="inline-block mr-[0.25em] last:mr-0"
              >
                {i >= headline.length - 2 ? (
                  <span className="text-gradient">{word}</span>
                ) : (
                  <span className="text-white">{word}</span>
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={wordReveal}
            className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed mb-10"
          >
            {SITE.description}
          </motion.p>

          <motion.div variants={wordReveal} className="flex flex-wrap gap-4">
            <MagneticButton href="#projects" variant="gradient">
              Explore Our Work
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              Start Your Project
            </MagneticButton>
          </motion.div>

          <motion.div
            variants={wordReveal}
            className="mt-16 flex items-center gap-8"
          >
            {[
              { value: '250+', label: 'Projects' },
              { value: '98%', label: 'Success Rate' },
              { value: '35+', label: 'Countries' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative h-[400px] md:h-[500px] lg:h-[600px]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/25 via-accent-secondary/10 to-accent-highlight/20 rounded-full blur-[80px] scale-90 animate-pulse" />
          <div className="absolute inset-[10%] border border-accent-secondary/10 rounded-full" />
          <div className="absolute inset-[20%] border border-accent-primary/5 rounded-full" />
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-primary to-accent-highlight animate-pulse" />
              </div>
            }
          >
            <NeuralNetwork className="w-full h-full" />
          </Suspense>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  )
}
