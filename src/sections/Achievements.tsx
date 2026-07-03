import { motion } from 'framer-motion'
import { Award, Shield, Trophy } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { achievements } from '@/constants/data'
import { useCountUp } from '@/hooks/useLenis'
import { fadeInUp, staggerContainer } from '@/animations/variants'

const achievementStats = [
  { label: 'Awards Won', value: 15, suffix: '+' },
  { label: 'Certifications', value: 12, suffix: '' },
  { label: 'Industry Partners', value: 25, suffix: '+' },
]

function AchievementStat({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { count, ref } = useCountUp(value, 2000, true)

  return (
    <motion.div ref={ref} variants={fadeInUp} className="text-center">
      <div className="font-display text-4xl md:text-5xl font-bold text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-400">{label}</div>
    </motion.div>
  )
}

const icons = [Trophy, Award, Shield]

export function Achievements() {
  return (
    <section id="achievements" className="relative section-padding">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-highlight/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Achievements"
          title="Recognition & Excellence"
          subtitle="Our commitment to quality and innovation has been recognized by industry leaders worldwide."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 mb-20"
        >
          {achievementStats.map((stat) => (
            <AchievementStat key={stat.label} {...stat} />
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-6 hover:bg-white/[0.08] transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors">
                    <Icon size={24} className="text-accent-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-accent-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-400">{item.organization}</p>
                    <span className="text-xs text-accent-primary mt-2 inline-block">{item.year}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
