import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { MagneticButton } from '@/components/MagneticButton'
import { SITE } from '@/constants/site'
import { fadeInUp, staggerContainer } from '@/animations/variants'

const ContactScene = lazy(() =>
  import('@/three/ContactScene').then((m) => ({ default: m.ContactScene }))
)

export function Contact() {
  const [formState, setFormState] = useState({ email: '', phone: '', message: '' })
  const [focused, setFocused] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const fields = [
    { id: 'email', label: 'Email Address', type: 'email', icon: Mail },
    { id: 'phone', label: 'Phone Number', type: 'tel', icon: Phone },
  ] as const

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Contact"
          title="Let's Build Something Extraordinary"
          subtitle="Ready to transform your vision into reality? We'd love to hear about your project."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.form
              variants={fadeInUp}
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 md:p-10 space-y-6"
            >
              {fields.map((field) => (
                <div key={field.id} className="relative">
                  <field.icon
                    size={18}
                    className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                      focused === field.id ? 'text-accent-secondary' : 'text-gray-500'
                    }`}
                  />
                  <input
                    type={field.type}
                    id={field.id}
                    value={formState[field.id]}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, [field.id]: e.target.value }))
                    }
                    onFocus={() => setFocused(field.id)}
                    onBlur={() => setFocused(null)}
                    placeholder=" "
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-transparent peer focus:border-accent-primary/50 focus:outline-none focus:ring-1 focus:ring-accent-primary/30 transition-all"
                  />
                  <label
                    htmlFor={field.id}
                    className="absolute left-12 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:left-4 peer-focus:text-xs peer-focus:text-accent-secondary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-secondary bg-transparent px-1"
                  >
                    {field.label}
                  </label>
                </div>
              ))}

              <div className="relative">
                <textarea
                  id="message"
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  placeholder=" "
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white placeholder-transparent peer focus:border-accent-primary/50 focus:outline-none focus:ring-1 focus:ring-accent-primary/30 transition-all resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent-secondary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-secondary px-1"
                >
                  Your Message
                </label>
              </div>

              <MagneticButton
                variant="gradient"
                strength={0.15}
                type="submit"
              >
                {submitted ? (
                  <span className="flex items-center gap-2">
                    Message Sent ✓
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message <Send size={16} />
                  </span>
                )}
              </MagneticButton>
            </motion.form>

            <motion.div variants={fadeInUp} className="mt-8 space-y-4">
              {[
                { icon: Mail, text: SITE.email },
                { icon: Phone, text: SITE.phone },
                { icon: MapPin, text: SITE.address },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-gray-400">
                  <item.icon size={18} className="text-accent-secondary" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[500px] hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-accent-highlight/10 rounded-2xl" />
            <Suspense fallback={null}>
              <ContactScene />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
