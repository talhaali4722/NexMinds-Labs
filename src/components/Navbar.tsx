import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks } from '@/constants/data'
import { SITE } from '@/constants/site'
import { cn } from '@/utils/cn'

function NavCTA({
  href = '#contact',
  onClick,
  className,
  size = 'default',
}: {
  href?: string
  onClick?: () => void
  className?: string
  size?: 'default' | 'sm'
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      data-cursor="hover"
      className={cn(
        'nav-cta group relative inline-flex items-center gap-2 font-medium text-white/90 transition-all duration-300 hover:text-white',
        size === 'default' ? 'px-5 py-2.5 text-[13px]' : 'px-4 py-2 text-xs',
        className
      )}
    >
      <span className="relative z-10">Get Started</span>
      <ArrowUpRight
        size={size === 'default' ? 14 : 12}
        className="relative z-10 opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''))
    const observers: IntersectionObserver[] = []

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-[1000] transition-[padding,background] duration-700 ease-out',
          scrolled ? 'py-3' : 'py-5 md:py-6'
        )}
      >
        <div
          className={cn(
            'absolute inset-0 transition-all duration-700 pointer-events-none',
            scrolled
              ? 'bg-bg-primary/70 backdrop-blur-2xl border-b border-white/[0.06]'
              : 'bg-transparent'
          )}
        />

        <nav className="relative max-w-[1400px] mx-auto px-5 md:px-8 lg:px-10">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center w-fit group"
              data-cursor="hover"
              aria-label={`${SITE.name} home`}
            >
              <span className="font-display text-[15px] md:text-base font-semibold tracking-[0.14em] uppercase text-white/95 transition-opacity group-hover:opacity-80">
                NexMind
              </span>
              <span className="font-display text-[15px] md:text-base font-light tracking-[0.14em] uppercase text-white/35 ml-1.5">
                Labs
              </span>
            </a>

            {/* Desktop nav pill — centered */}
            <div className="hidden lg:block">
              <div
                className={cn(
                  'nav-pill flex items-center gap-0.5 px-1.5 py-1 transition-all duration-500',
                  scrolled && 'nav-pill-scrolled'
                )}
              >
                {navLinks.map((link) => {
                  const id = link.href.replace('#', '')
                  const isActive = activeSection === id
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      data-cursor="hover"
                      className={cn(
                        'relative px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300',
                        isActive
                          ? 'text-white bg-white/[0.08]'
                          : 'text-white/45 hover:text-white/90 hover:bg-white/[0.04]'
                      )}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </div>
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center justify-end gap-3">
              <div className="hidden lg:block">
                <NavCTA />
              </div>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] text-white/80 hover:text-white hover:bg-white/[0.08] transition-all duration-300"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[72px] left-4 right-4 nav-pill p-2"
            >
              <div className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => setMobileOpen(false)}
                    className="px-5 py-3.5 text-[15px] font-medium text-white/60 hover:text-white hover:bg-white/[0.04] rounded-xl transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="p-3 pt-2 border-t border-white/[0.06] mt-1">
                  <NavCTA
                    onClick={() => setMobileOpen(false)}
                    className="w-full justify-center"
                  />
                </div>
              </div>
            </motion.div>

            <p className="absolute bottom-8 left-0 right-0 text-center text-xs text-white/25 tracking-wide">
              {SITE.email}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
