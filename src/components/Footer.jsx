import { Instagram, Facebook, Mail, MessageCircle } from 'lucide-react'
import {
  ADDRESS,
  PHONE,
  PHONE_TEL,
  EMAIL,
  EMAIL_MAILTO,
  WHATSAPP,
  INSTAGRAM,
  FACEBOOK,
} from '../constants'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-espresso py-12">
      <div className="container-narrow px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-display text-2xl font-bold text-linen">Le Lokal</p>
            <p className="mt-2 text-sm text-linen/60">
              Coffee · Rooftop · Live Music · El Jadida
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-linen/20 text-linen hover:border-crimson hover:text-crimson"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-linen/20 text-linen hover:border-crimson hover:text-crimson"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-linen/20 text-linen hover:border-crimson hover:text-crimson"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={EMAIL_MAILTO}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-linen/20 text-linen hover:border-crimson hover:text-crimson"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-linen/10 pt-8 text-center text-sm text-linen/50">
          <p>{ADDRESS}</p>
          <p className="mt-1">
            <a href={PHONE_TEL} className="hover:text-linen hover:underline">
              {PHONE}
            </a>
            {' · '}
            <a href={EMAIL_MAILTO} className="hover:text-linen hover:underline">
              {EMAIL}
            </a>
          </p>
          <p className="mt-4">© {year} Le Lokal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
