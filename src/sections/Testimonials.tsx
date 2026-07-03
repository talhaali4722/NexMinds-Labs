import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { testimonials } from '@/constants/data'

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="flex-shrink-0 w-[350px] md:w-[400px] glass rounded-2xl p-8 mx-4 hover:bg-white/[0.08] transition-colors">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-accent-secondary text-accent-secondary" />
        ))}
      </div>
      <p className="text-gray-300 leading-relaxed mb-6 text-sm">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-accent-primary/30"
          loading="lazy"
        />
        <div>
          <div className="font-medium text-white text-sm">{testimonial.name}</div>
          <div className="text-xs text-gray-400">
            {testimonial.role}, {testimonial.company}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16">
        <SectionHeading
          label="Testimonials"
          title="Trusted by Industry Leaders"
          subtitle="Don't just take our word for it - hear from the companies we've helped transform."
        />
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-primary to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="flex w-max"
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={`${t.id}-${i}`} testimonial={t} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
