import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { stats } from '@/constants/data'
import { useCountUp } from '@/hooks/useLenis'
import { fadeInUp, staggerContainer } from '@/animations/variants'

function StatCounter({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { count, ref } = useCountUp(value, 2000, true)

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      className="text-center group"
    >
      <div className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-gradient mb-3 group-hover:scale-105 transition-transform">
        {count}{suffix}
      </div>
      <div className="text-gray-400 text-sm uppercase tracking-wider">{label}</div>
    </motion.div>
  )
}

const comparisons = [
  { us: 'Dedicated AI specialists', them: 'Generalist developers' },
  { us: 'End-to-end delivery', them: 'Fragmented outsourcing' },
  { us: 'Agile with weekly demos', them: 'Waterfall with surprises' },
  { us: '24/7 post-launch support', them: 'Limited warranty period' },
  { us: 'Transparent pricing', them: 'Hidden costs & overruns' },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Why Choose Us"
          title="The NexMind Advantage"
          subtitle="We don't just build software - we engineer competitive advantages that propel your business forward."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 mb-24"
        >
          {stats.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-accent-secondary mb-8 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-accent-secondary" />
                NexMind Labs
              </h3>
              <div className="space-y-4">
                {comparisons.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-gray-200"
                  >
                    <span className="text-accent-secondary">✓</span>
                    {item.us}
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-gray-500 mb-8 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-gray-600" />
                Others
              </h3>
              <div className="space-y-4">
                {comparisons.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-gray-500"
                  >
                    <span className="text-gray-600">✗</span>
                    {item.them}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
