import { motion } from 'framer-motion'
import { Guitar, Mic2, Moon } from 'lucide-react'
import { fadeUp, viewport, buttonHover, buttonTap, cardHover } from '../utils/motion'
import WoodDivider from './WoodDivider'

const events = [
  {
    icon: Guitar,
    title: 'Live Music Nights',
    desc: 'Acoustic sets and curated playlists that fill the rooftop with warmth.',
  },
  {
    icon: Mic2,
    title: 'Live Performances',
    desc: 'Local artists and special guests — the stage comes alive after dark.',
  },
  {
    icon: Moon,
    title: 'Peak Evenings: Fri · Sat · Sun',
    desc: 'Saturday 9PM is peak. Arrive by 6PM or book ahead for the best seats.',
  },
]

export default function LiveMusic() {
  return (
    <>
      <WoodDivider />
      <section id="live-music" className="bg-crimson section-padding">
        <motion.div
          className="container-narrow"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          <motion.div variants={fadeUp} className="text-center">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Live Music. Real Performances. Every Week.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/85">
              Le Lokal comes alive in the evenings — live music nights, performances,
              and a rooftop atmosphere unlike anywhere else in El Jadida.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {events.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={cardHover}
                className="rounded-2xl bg-espresso p-6 text-linen shadow-card"
              >
                <Icon className="h-8 w-8 text-crimson" />
                <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-linen/75">{desc}</p>
              </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="mt-10 text-center">
            <motion.a
              href="#reservation"
              className="inline-flex rounded-full bg-white px-10 py-4 font-semibold text-crimson"
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              Reserve for Tonight
            </motion.a>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
