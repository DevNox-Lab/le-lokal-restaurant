import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { REVIEWS } from '../constants'
import { fadeUp, viewport, cardHover } from '../utils/motion'

export default function Reviews() {
  return (
    <section className="grain-overlay bg-espresso section-padding">
      <motion.div
        className="container-narrow relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-center font-display text-3xl font-bold text-linen sm:text-4xl"
        >
          4.5 Stars. 378 Reviews. Here&apos;s What People Say.
        </motion.h2>

        <div className="scrollbar-hide mt-10 flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
          {REVIEWS.map((review) => (
            <motion.div
              key={review.name}
              variants={fadeUp}
              whileHover={cardHover}
              className="min-w-[280px] shrink-0 rounded-2xl border border-wood/25 bg-wood/15 p-6 md:min-w-0"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-crimson text-crimson"
                    strokeWidth={0}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-linen/90">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="mt-4 font-semibold text-linen">{review.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
