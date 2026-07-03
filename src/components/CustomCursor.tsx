import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useMediaQuery } from '@/hooks/useLenis'

export function CustomCursor() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [cursorText, setCursorText] = useState('')

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const dotX = useSpring(0, springConfig)
  const dotY = useSpring(0, springConfig)
  const ringX = useSpring(0, { ...springConfig, stiffness: 150 })
  const ringY = useSpring(0, { ...springConfig, stiffness: 150 })

  const moveCursor = useCallback(
    (e: MouseEvent) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
    },
    [dotX, dotY, ringX, ringY]
  )

  useEffect(() => {
    if (isMobile) return

    window.addEventListener('mousemove', moveCursor)

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const magnetic = target.closest('[data-cursor="hover"], a, button, [data-magnetic]')
      const view = target.closest('[data-cursor="view"]')

      if (view) {
        setIsHovering(true)
        setCursorText('View')
      } else if (magnetic) {
        setIsHovering(true)
        setCursorText('')
      } else {
        setIsHovering(false)
        setCursorText('')
      }
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isMobile, moveCursor])

  if (isMobile) return null

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none mix-blend-difference"
        style={{ x: dotX, y: dotY }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.5 : isHovering ? 0 : 1,
            opacity: isHovering ? 0 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        />
      </motion.div>

      <motion.div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          animate={{
            width: isHovering ? (cursorText ? 80 : 48) : 32,
            height: isHovering ? (cursorText ? 80 : 48) : 32,
            scale: isClicking ? 0.8 : 1,
          }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 flex items-center justify-center"
        >
          {cursorText && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] font-medium text-white uppercase tracking-wider"
            >
              {cursorText}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  )
}
