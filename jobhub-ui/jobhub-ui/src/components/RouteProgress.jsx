import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

/** Thin violet bar that sweeps across the top on every navigation. */
export default function RouteProgress() {
  const { pathname } = useLocation()
  return (
    <motion.div
      key={pathname}
      className="fixed top-0 left-0 right-0 h-0.5 bg-primary-container z-[60] origin-left pointer-events-none"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: [0, 0.65, 1], opacity: [1, 1, 0] }}
      transition={{ duration: 0.7, times: [0, 0.5, 1], ease: 'easeOut' }}
    />
  )
}
