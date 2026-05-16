import { motion } from 'framer-motion'
import { ChevronDown, Star } from 'lucide-react'
import { IMAGES, WHATSAPP } from '../constants'
import { fadeIn, buttonHover, buttonTap } from '../utils/motion'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${IMAGES.hero})` }}
      />
      <div className="absolute inset-0 bg-espresso/60" />

      <motion.div
        className="absolute right-4 top-24 z-20 sm:right-8 sm:top-28"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="flex items-center gap-2 rounded-full bg-linen/95 px-4 py-2 shadow-card backdrop-blur-sm">
          <Star className="h-4 w-4 fill-crimson text-crimson" />
          <span className="text-sm font-semibold text-espresso">
            4.5 Rated · 378 Reviews
          </span>
        </div>
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-4 py-32 text-center sm:px-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } },
        }}
      >
        <motion.h1
          variants={fadeIn}
          className="font-display text-4xl font-bold leading-tight text-linen sm:text-5xl md:text-6xl lg:text-7xl"
        >
          El Jadida&apos;s Rooftop Café — Coffee, Live Music & Good Vibes
        </motion.h1>
        <motion.p
          variants={fadeIn}
          className="mx-auto mt-6 max-w-2xl text-lg text-linen/90 sm:text-xl"
        >
          Open every day from 9AM. Come for the coffee. Stay for the night.
        </motion.p>
        <motion.div
          variants={fadeIn}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#reservation"
            className="w-full rounded-full bg-crimson px-8 py-4 text-center font-semibold text-white sm:w-auto"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Reserve a Table
          </motion.a>
          <motion.a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border-2 border-linen px-8 py-4 text-center font-semibold text-linen transition-colors hover:bg-linen/10 sm:w-auto"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            WhatsApp Us
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#trust"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-linen"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8" />
      </motion.a>
    </section>
  )
}
