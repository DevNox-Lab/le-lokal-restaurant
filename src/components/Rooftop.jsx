import { motion } from 'framer-motion'
import { IMAGES } from '../constants'
import { fadeUp, slideLeft, slideRight, viewport } from '../utils/motion'

const pills = [
  { emoji: '🏙️', label: 'Rooftop' },
  { emoji: '🌿', label: 'Outdoor Seating' },
  { emoji: '💑', label: 'Romantic' },
  { emoji: '👨‍💻', label: 'Laptop Friendly' },
]

export default function Rooftop() {
  return (
    <section id="rooftop" className="grain-overlay bg-espresso section-padding">
      <div className="container-narrow relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={slideLeft}
            className="overflow-hidden rounded-2xl shadow-card"
          >
            <img
              src={IMAGES.rooftop}
              alt="Le Lokal rooftop terrace with warm evening lights"
              className="h-72 w-full object-cover sm:h-96 lg:h-[28rem]"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={slideRight}
          >
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl font-bold text-linen sm:text-4xl lg:text-5xl"
            >
              A Rooftop Worth the Climb
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg leading-relaxed text-linen/85"
            >
              El Jadida&apos;s most atmospheric spot — romantic evenings under the stars,
              cosy corners inside, and a rooftop terrace that feels like your best-kept
              secret. Whether you&apos;re on a date, with friends, visiting from abroad,
              or settling in with a laptop and a flat white, Le Lokal was made for you.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              {pills.map((pill) => (
                <span
                  key={pill.label}
                  className="rounded-full border border-wood/40 bg-wood/20 px-4 py-2 text-sm font-medium text-linen"
                >
                  {pill.emoji} {pill.label}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
