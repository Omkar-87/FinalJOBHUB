import { motion } from 'framer-motion'
import AnimatedOutlet from './AnimatedOutlet'

/** Wrapper for /login and /register. Switching between them cross-fades via AnimatedOutlet. */
export default function AuthLayout() {
  return (
    <motion.div className="bg-surface min-h-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <main className="w-full bg-surface">
        <AnimatedOutlet />
      </main>
    </motion.div>
  )
}
