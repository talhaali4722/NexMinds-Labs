import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { processSteps } from '@/constants/data'

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="relative section-padding" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Our Process"
          title="From Vision to Victory"
          subtitle="A proven methodology that transforms ideas into market-leading digital products."
        />

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px hidden sm:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-highlight"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass rounded-2xl p-8 inline-block w-full md:max-w-md hover:bg-white/[0.08] transition-colors group"
                  >
                    <span className="font-display text-6xl font-bold text-white/[0.05] absolute top-4 right-6">
                      {step.number}
                    </span>
                    <span className="text-accent-secondary text-sm font-medium tracking-wider uppercase mb-3 block">
                      Step {step.number}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-accent-secondary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                  </motion.div>
                </div>

                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-bg-primary border-2 border-accent-primary z-10 hidden sm:block">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute inset-0 rounded-full bg-accent-primary animate-ping opacity-20"
                  />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
