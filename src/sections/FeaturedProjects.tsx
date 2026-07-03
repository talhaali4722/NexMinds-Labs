import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { SectionHeading } from '@/components/SectionHeading'
import { MagneticButton } from '@/components/MagneticButton'
import { projects } from '@/constants/data'

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[500px] lg:w-[600px] cursor-none"
      data-cursor="view"
    >
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full glass text-xs text-accent-secondary">
            {project.category}
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <a
            href={project.liveUrl}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors"
            data-cursor="hover"
          >
            <ExternalLink size={16} />
          </a>
          <a
            href={project.githubUrl}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors"
            data-cursor="hover"
          >
            <FaGithub size={16} />
          </a>
        </motion.div>
      </div>

      <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-accent-secondary transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-400 mb-4 leading-relaxed line-clamp-2">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-full text-xs text-gray-300 bg-white/5 border border-white/10"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['5%', '-15%'])

  return (
    <section id="projects" className="relative section-padding overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto mb-16">
        <SectionHeading
          label="Featured Work"
          title="Projects That Define Excellence"
          subtitle="Explore our portfolio of transformative digital products that have reshaped industries."
          align="left"
        />
      </div>

      <div className="relative">
        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12 lg:px-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 text-center">
        <MagneticButton href="#contact" variant="outline">
          View All Projects
        </MagneticButton>
      </div>
    </section>
  )
}
