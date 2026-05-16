import { motion } from 'framer-motion'
import { Star, MessageSquare, Building2, Music, Clock } from 'lucide-react'
import { fadeUp, viewport } from '../utils/motion'

const signals = [
  { icon: Star, label: '4.5 Google Rating' },
  { icon: MessageSquare, label: '378 Reviews' },
  { icon: Building2, label: 'Rooftop Seating' },
  { icon: Music, label: 'Live Music & Performances' },
  { icon: Clock, label: 'Open Daily 9AM–10PM' },
]

export default function TrustBar() {
  return (
    <section id="trust" className="bg-linen py-8 sm:py-10">
      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 sm:gap-6 sm:px-6 lg:grid-cols-5 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {signals.map(({ icon: Icon, label }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="flex flex-col items-center gap-2 rounded-2xl border border-wood/15 bg-white/60 px-3 py-4 text-center"
          >
            <Icon className="h-5 w-5 text-crimson" strokeWidth={1.75} />
            <span className="text-xs font-semibold text-espresso sm:text-sm">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
