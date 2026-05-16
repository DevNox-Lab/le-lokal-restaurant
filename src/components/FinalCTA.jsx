import { motion } from 'framer-motion'
import { WHATSAPP } from '../constants'
import { fadeUp, viewport, buttonHover, buttonTap } from '../utils/motion'

export default function FinalCTA() {
  return (
    <section className="bg-crimson section-padding">
      <motion.div
        className="container-narrow text-center"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        <motion.h2
          variants={fadeUp}
          className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
        >
          Come Up. Grab a Table. Stay a While.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-4 max-w-2xl text-lg text-white/90"
        >
          The rooftop is open. The coffee is ready. The music starts tonight.
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#reservation"
            className="w-full rounded-full bg-white px-10 py-4 font-semibold text-crimson sm:w-auto"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Reserve a Table
          </motion.a>
          <motion.a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border-2 border-white px-10 py-4 font-semibold text-white hover:bg-white/10 sm:w-auto"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            WhatsApp Us
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}
