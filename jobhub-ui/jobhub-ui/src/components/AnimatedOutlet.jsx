import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useOutlet } from 'react-router-dom'

/**
 * Page transition. The surrounding layout (sidebar / header) stays mounted while only
 * the page content fades + slides. `useOutlet()` keeps the OLD page rendered while it
 * animates out, then the new page animates in (mode="wait").
 *
 * Tweak the feel here: duration / y offset / ease.
 */
const variants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.16, ease: 'easeIn' } },
}

export default function AnimatedOutlet({ className = '' }) {
  const location = useLocation()
  const outlet = useOutlet()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        className={className}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  )
}
