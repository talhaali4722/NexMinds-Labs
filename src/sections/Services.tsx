import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { services } from '@/constants/data'
import { fadeInUp, staggerContainer } from '@/animations/variants'

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="relative group cursor-none"
      data-cursor="hover"
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
      <div className="relative glass rounded-2xl p-8 h-full transition-all duration-500 group-hover:bg-white/[0.08] group-hover:border-accent-primary/30 border border-transparent">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1, rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl mb-6"
        >
          {service.icon}
        </motion.div>
        <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-accent-secondary transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '100%' : '2rem' }}
          className="mt-6 h-px bg-gradient-to-r from-accent-primary to-accent-secondary"
        />
        <span className="absolute top-6 right-6 font-display text-5xl font-bold text-white/[0.03]">
          0{index + 1}
        </span>
      </div>
    </motion.div>
  )
}

export function Services() {
  return (
    <section id="services" className="relative section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Services"
          title="Solutions That Transform Industries"
          subtitle="From concept to deployment, we deliver end-to-end technology solutions tailored to your unique business challenges."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ perspective: 1000 }}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
