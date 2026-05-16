import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { buttonHover, buttonTap } from '../utils/motion'

const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Rooftop', href: '#rooftop' },
  { label: 'Live Events', href: '#live-music' },
  { label: 'Reserve', href: '#reservation' },
  { label: 'Contact', href: '#location' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-wood/20 bg-linen shadow-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="group">
          <span className="font-display text-2xl font-bold text-espresso">
            Le Lokal
          </span>
          <span className="mt-0.5 block h-0.5 w-8 bg-crimson transition-all group-hover:w-12" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso/75 transition-colors hover:text-crimson"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <motion.a
          href="#reservation"
          className="hidden rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white lg:inline-flex"
          whileHover={buttonHover}
          whileTap={buttonTap}
        >
          Book a Table
        </motion.a>

        <button
          type="button"
          className="rounded-lg p-2 text-espresso lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-wood/20 bg-linen lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-espresso hover:bg-wood/10"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={() => setOpen(false)}
                className="mt-2 flex justify-center rounded-full bg-crimson px-4 py-3 font-semibold text-white"
              >
                Book a Table
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
