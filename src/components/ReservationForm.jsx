import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { PHONE, PHONE_TEL, WHATSAPP, TIME_SLOTS } from '../constants'
import { fadeUp, viewport, buttonHover, buttonTap } from '../utils/motion'

const partySizes = ['1', '2–3', '4–6', '7+']
const seatingOptions = ['Rooftop', 'Indoor', 'Outdoor', 'No Preference']
const occasions = [
  'None',
  'Date Night',
  'Birthday',
  'Friends Gathering',
  'Work Meetup',
]

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reservation" className="grain-overlay bg-espresso section-padding">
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
        <motion.div variants={fadeUp} className="text-center">
          <h2 className="font-display text-3xl font-bold text-linen sm:text-4xl">
            Grab Your Spot
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-linen/75">
            Evenings — especially weekends — fill up fast. Book ahead.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-10 max-w-md rounded-2xl border border-wood/30 bg-wood/20 p-8 text-center"
            >
              <CheckCircle className="mx-auto h-14 w-14 text-crimson" />
              <h3 className="mt-4 font-display text-2xl font-bold text-linen">
                You&apos;re on the List!
              </h3>
              <p className="mt-2 text-linen/75">
                We&apos;ll confirm your spot shortly. For instant booking, message us on
                WhatsApp.
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-crimson hover:underline"
              >
                Open WhatsApp →
              </a>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="mx-auto mt-10 max-w-2xl space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-linen">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-linen">
                    Phone Number *
                  </span>
                  <input
                    type="tel"
                    required
                    className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                    placeholder="+212 6..."
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-linen">Date *</span>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-linen">Time *</span>
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                  >
                    <option value="" disabled>
                      Select a time
                    </option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-linen">
                    Party Size *
                  </span>
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                  >
                    <option value="" disabled>
                      How many guests?
                    </option>
                    {partySizes.map((size) => (
                      <option key={size} value={size}>
                        {size} {size === '1' ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-linen">
                    Seating Preference *
                  </span>
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                  >
                    <option value="" disabled>
                      Choose seating
                    </option>
                    {seatingOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-linen">Occasion</span>
                <select className="w-full rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20">
                  {occasions.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-linen">
                  Notes (optional)
                </span>
                <textarea
                  rows={3}
                  className="w-full resize-none rounded-xl border border-wood/40 bg-linen px-4 py-3 text-espresso outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                  placeholder="Rooftop table, birthday setup, dietary needs..."
                />
              </label>

              <motion.button
                type="submit"
                className="w-full rounded-full bg-crimson py-4 font-semibold text-white sm:w-auto sm:px-12"
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                Confirm My Spot
              </motion.button>

              <p className="text-center text-sm text-linen/60">
                Prefer WhatsApp?{' '}
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-crimson hover:underline"
                >
                  Message us →
                </a>
                {' · '}
                <a href={PHONE_TEL} className="font-semibold text-linen hover:underline">
                  {PHONE}
                </a>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
