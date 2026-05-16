import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  MessageCircle,
} from 'lucide-react'
import {
  ADDRESS,
  PHONE,
  PHONE_TEL,
  WHATSAPP,
  WHATSAPP_DISPLAY,
  EMAIL,
  EMAIL_MAILTO,
  INSTAGRAM,
  FACEBOOK,
  MAPS_EMBED,
  MAPS_URL,
} from '../constants'
import { fadeUp, viewport } from '../utils/motion'

export default function Location() {
  return (
    <section id="location" className="bg-linen section-padding">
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
        <motion.h2
          variants={fadeUp}
          className="mb-10 text-center font-display text-3xl font-bold text-espresso sm:text-4xl"
        >
          Find Us in El Jadida
        </motion.h2>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div variants={fadeUp} className="overflow-hidden rounded-2xl shadow-card">
            <iframe
              title="Le Lokal on Google Maps"
              src={MAPS_EMBED}
              className="h-72 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col justify-center space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p className="font-semibold text-espresso">Address</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-wood hover:text-crimson hover:underline"
                >
                  {ADDRESS}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p className="font-semibold text-espresso">Phone</p>
                <a href={PHONE_TEL} className="text-wood hover:text-crimson hover:underline">
                  {PHONE}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p className="font-semibold text-espresso">WhatsApp</p>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-wood hover:text-crimson hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p className="font-semibold text-espresso">Email</p>
                <a
                  href={EMAIL_MAILTO}
                  className="text-wood hover:text-crimson hover:underline"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p className="font-semibold text-espresso">Hours</p>
                <p className="text-wood">Open Daily · 9:00 AM – 10:00 PM</p>
                <p className="mt-2 text-sm text-wood/80">
                  <span className="font-medium text-espresso">Best time:</span> Evenings
                  from 6PM · Peak: Fri–Sun nights
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-crimson text-white transition-colors hover:bg-crimson/90"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-crimson text-white transition-colors hover:bg-crimson/90"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
