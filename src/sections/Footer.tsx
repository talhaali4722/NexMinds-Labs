import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FaTwitter, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa6'
import { footerLinks } from '@/constants/data'
import { SITE } from '@/constants/site'
import { MagneticButton } from '@/components/MagneticButton'

export function Footer() {
  const [email, setEmail] = useState('')

  const socialLinks = [
    { icon: FaTwitter, href: SITE.social.twitter, label: 'Twitter' },
    { icon: FaLinkedin, href: SITE.social.linkedin, label: 'LinkedIn' },
    { icon: FaGithub, href: SITE.social.github, label: 'GitHub' },
    { icon: FaInstagram, href: SITE.social.instagram, label: 'Instagram' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-accent-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary to-accent-highlight flex items-center justify-center">
                <span className="font-display text-lg font-bold text-white">N</span>
              </div>
              <span className="font-display text-xl font-bold text-white">
                NexMind <span className="text-accent-secondary">Labs</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Engineering tomorrow&apos;s digital intelligence. We build the software that powers the future.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-accent-secondary hover:bg-white/10 transition-colors"
                  aria-label={social.label}
                  data-cursor="hover"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-6">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-accent-secondary transition-colors"
                      data-cursor="hover"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-6">
              Newsletter
            </h4>
            <p className="text-sm text-gray-400 mb-4">
              Stay updated with our latest insights and projects.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-accent-primary/50 transition-colors"
              />
              <MagneticButton variant="primary" strength={0.15}>
                Join
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-accent-secondary transition-colors"
            aria-label="Scroll to top"
            data-cursor="hover"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>

      <div className="mt-16 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-[8vw] font-bold text-white/[0.03] mx-8"
            >
              NEXMIND LABS
            </span>
          ))}
        </motion.div>
      </div>
    </footer>
  )
}
