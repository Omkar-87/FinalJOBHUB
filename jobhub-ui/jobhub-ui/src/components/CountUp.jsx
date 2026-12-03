import { animate } from 'framer-motion'
import { useEffect, useRef } from 'react'

/** Animated number: <CountUp value={348} /> , <CountUp value={92} suffix="%" /> */
export default function CountUp({ value, suffix = '', decimals = 0, duration = 0.9 }) {
  const ref = useRef(null)
  const prev = useRef(0)
  useEffect(() => {
    const to = Number(value) || 0
    const controls = animate(prev.current, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix },
    })
    prev.current = to
    return () => controls.stop()
  }, [value, suffix, decimals, duration])
  return <span ref={ref}>{(Number(value) || 0).toFixed(decimals) + suffix}</span>
}
