import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { WHATSAPP, PHONE_TEL } from '../constants'
import { fadeUp, viewport, buttonHover, buttonTap } from '../utils/motion'

const pills = ['Ready in Minutes', 'MAD 50–100', 'Pick Up at the Counter']

export default function Takeaway() {
  return (
    <section id="takeaway" className="bg-linen section-padding">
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
          className="font-display text-3xl font-bold text-espresso sm:text-4xl"
        >
          Order for Takeaway
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-wood">
          No delivery — but our takeaway is ready when you are. Place your order via
          WhatsApp or give us a call.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 font-semibold text-white sm:w-auto"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp Order
          </motion.a>
          <motion.a
            href={PHONE_TEL}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-espresso px-8 py-4 font-semibold text-espresso hover:bg-espresso/5 sm:w-auto"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            <Phone className="h-5 w-5" />
            Call Us
          </motion.a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {pills.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-wood/30 bg-white px-5 py-2 text-sm font-medium text-espresso"
            >
              {pill}
            </span>
          ))}
        </motion.div>

        <motion.p variants={fadeUp} className="mt-8 text-sm text-wood/80">
          We don&apos;t offer delivery — walk-in or takeaway only.
        </motion.p>
      </motion.div>
    </section>
  )
}
