import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU_CATEGORIES } from '../constants'
import { fadeUp, viewport, cardHover } from '../utils/motion'

export default function Menu() {
  const [activeTab, setActiveTab] = useState(0)
  const category = MENU_CATEGORIES[activeTab]

  return (
    <section id="menu" className="bg-linen section-padding">
      <motion.div
        className="container-narrow"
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
          className="text-center font-display text-3xl font-bold text-espresso sm:text-4xl"
        >
          On the Menu, All Day Long
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="scrollbar-hide mt-8 flex gap-1 overflow-x-auto border-b border-wood/25 pb-px"
        >
          {MENU_CATEGORIES.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`relative shrink-0 px-4 py-3 text-sm font-semibold transition-colors sm:px-6 ${
                activeTab === i ? 'text-crimson' : 'text-espresso/60 hover:text-espresso'
              }`}
            >
              {cat.label}
              {activeTab === i && (
                <motion.span
                  layoutId="menu-tab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-crimson"
                />
              )}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-4 sm:grid-cols-2"
          >
            {category.items.map((item) => (
              <motion.div
                key={item.name}
                whileHover={cardHover}
                className="rounded-2xl border border-wood/25 bg-white p-5 shadow-sm transition-shadow hover:shadow-card"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-espresso">{item.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-wood">{item.desc}</p>
                  </div>
                  <span className="shrink-0 font-bold text-crimson">{item.price} MAD</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
