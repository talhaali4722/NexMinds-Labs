import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { aboutContent } from '@/constants/data'
import { fadeInUp, staggerContainer } from '@/animations/variants'

const pillars = [
  { key: 'whoWeAre', label: 'Who We Are', icon: '◈' },
  { key: 'vision', label: 'Our Vision', icon: '◇' },
  { key: 'mission', label: 'Our Mission', icon: '◆' },
  { key: 'philosophy', label: 'Our Philosophy', icon: '◉' },
] as const

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="about" className="relative section-padding" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="About Us"
          title="Crafting the Future of Digital Innovation"
          subtitle="We are architects of intelligent systems, building technology that empowers businesses to lead in the digital age."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden gradient-border">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="NexMind Labs team collaboration"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent" />
            </div>
            <motion.div
              style={{ y }}
              className="absolute -bottom-8 -right-8 w-48 h-48 rounded-2xl glass p-6 hidden md:flex flex-col justify-center"
            >
              <span className="font-display text-4xl font-bold text-gradient-primary">8+</span>
              <span className="text-sm text-gray-300 mt-1">Years of Excellence</span>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.key}
                variants={fadeInUp}
                className="group relative pl-8 border-l-2 border-white/10 hover:border-accent-primary transition-colors duration-500"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-bg-primary border-2 border-accent-primary group-hover:scale-125 transition-transform" />
                <span className="text-accent-secondary text-sm mb-2 block">{pillar.icon} {pillar.label}</span>
                <p className="text-gray-300 leading-relaxed">
                  {aboutContent[pillar.key]}
                </p>
                <span className="absolute top-0 right-0 font-display text-6xl font-bold text-white/[0.03]">
                  0{i + 1}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary/30 to-transparent hidden md:block" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['2018', '2020', '2023', '2026'].map((year, i) => (
              <motion.div
                key={year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 text-center hover:bg-white/[0.08] transition-colors"
              >
                <div className="font-display text-2xl font-bold text-accent-secondary mb-2">{year}</div>
                <div className="text-sm text-gray-400">
                  {['Founded', 'Global Expansion', 'AI Division Launch', 'Industry Leader'][i]}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
