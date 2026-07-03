import { useRef, useState, useCallback, type ReactNode, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  onClick?: () => void
  as?: 'button' | 'a'
  href?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'gradient'
  type?: 'button' | 'submit' | 'reset'
}

export function MagneticButton({
  children,
  className,
  strength = 0.3,
  onClick,
  as = 'button',
  href,
  variant = 'primary',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * strength
      const y = (e.clientY - rect.top - rect.height / 2) * strength
      setPosition({ x, y })
    },
    [strength]
  )

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  const variants = {
    primary: 'bg-accent-primary text-white hover:shadow-lg hover:shadow-indigo-500/30',
    secondary: 'glass text-white hover:bg-white/10',
    outline: 'border border-white/20 text-white hover:border-accent-secondary/50 hover:bg-white/5',
    gradient:
      'bg-gradient-to-r from-accent-primary via-accent-highlight to-accent-secondary text-white hover:opacity-90 shadow-lg shadow-purple-500/20',
  }

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium transition-all duration-300 cursor-none data-magnetic',
        variants[variant],
        className
      )}
      data-cursor="hover"
    >
      {children}
    </motion.div>
  )

  if (as === 'a' && href) {
    return (
      <a href={href} onClick={onClick} className="inline-block">
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className="inline-block border-none bg-transparent p-0">
      {content}
    </button>
  )
}
