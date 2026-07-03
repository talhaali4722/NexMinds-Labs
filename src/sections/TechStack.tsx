import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { techStack } from '@/constants/data'

function TechIcon({ tech, index }: { tech: typeof techStack[0]; index: number }) {
  const Icon = tech.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.15, y: -5 }}
      className="flex flex-col items-center gap-3 group cursor-none"
      data-cursor="hover"
    >
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl glass flex items-center justify-center group-hover:bg-white/10 group-hover:shadow-lg transition-all duration-300"
        style={{ boxShadow: `0 0 0 0 ${tech.color}00` }}
      >
        <Icon
          className="w-8 h-8 md:w-10 md:h-10 transition-colors duration-300"
          style={{ color: tech.color }}
        />
      </div>
      <span className="text-xs text-gray-400 group-hover:text-white transition-colors">
        {tech.name}
      </span>
    </motion.div>
  )
}

export function TechStack() {
  const row1 = techStack.slice(0, 8)
  const row2 = techStack.slice(8)

  return (
    <section id="tech" className="relative section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Technology"
          title="Powered by Modern Stack"
          subtitle="We leverage cutting-edge technologies to build robust, scalable, and future-proof solutions."
        />

        <div className="space-y-8">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8 md:gap-12 w-max"
          >
            {[...row1, ...row1].map((tech, i) => (
              <TechIcon key={`r1-${i}`} tech={tech} index={i % row1.length} />
            ))}
          </motion.div>

          <motion.div
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8 md:gap-12 w-max"
          >
            {[...row2, ...row2].map((tech, i) => (
              <TechIcon key={`r2-${i}`} tech={tech} index={i % row2.length} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
