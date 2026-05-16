export const PHONE = '+212 6 63 11 99 21'
export const PHONE_TEL = 'tel:+212663119921'
export const WHATSAPP = 'https://wa.me/212665085052'
export const WHATSAPP_DISPLAY = '+212 665 085 052'
export const EMAIL = 'lokal.eljadida@gmail.com'
export const EMAIL_MAILTO = 'mailto:lokal.eljadida@gmail.com'
export const INSTAGRAM = 'https://www.instagram.com/lelokal_eljadida/'
export const FACEBOOK = 'https://www.facebook.com/LeLokalElJadida/'
export const MAPS_URL =
  'https://www.google.com/maps/place/Le+Lokal/data=!4m7!3m6!1s0xda91dede883706b:0x40a80740a3d5634f!8m2!3d33.2564375!4d-8.5021875'
export const MAPS_EMBED =
  'https://maps.google.com/maps?q=33.2564375,-8.5021875&z=15&output=embed'
export const ADDRESS = 'Le Lokal, El Jadida, Morocco'

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1920&q=80',
  rooftop: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
  coffee: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  music: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
  dessert: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
}

export const TIME_SLOTS = (() => {
  const slots = []
  let total = 9 * 60
  const end = 21 * 60 + 30
  while (total <= end) {
    const h = Math.floor(total / 60)
    const m = total % 60
    const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h
    const ampm = h >= 12 ? 'PM' : 'AM'
    slots.push(`${hour12}:${m === 0 ? '00' : '30'} ${ampm}`)
    total += 30
  }
  return slots
})()

export const MENU_CATEGORIES = [
  {
    id: 'breakfast',
    label: 'Breakfast & Brunch',
    items: [
      {
        name: 'Avocado Toast',
        desc: 'Sourdough, smashed avocado, poached egg, chili flakes.',
        price: 65,
      },
      {
        name: 'Eggs Benedict',
        desc: 'Hollandaise, smoked ham, English muffin, side salad.',
        price: 75,
      },
      {
        name: 'Granola Bowl',
        desc: 'House granola, Greek yogurt, seasonal fruit, honey drizzle.',
        price: 55,
      },
      {
        name: 'French Toast',
        desc: 'Brioche, cinnamon, maple syrup, fresh berries.',
        price: 60,
      },
      {
        name: 'Crêpes du Jour',
        desc: "Chef's daily crêpe — sweet or savoury, ask your server.",
        price: 58,
      },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee & Tea',
    items: [
      { name: 'Espresso', desc: 'Double shot, rich and bold.', price: 25 },
      { name: 'Flat White', desc: 'Silky microfoam, double ristretto.', price: 35 },
      { name: 'Matcha Latte', desc: 'Ceremonial grade matcha, oat or dairy milk.', price: 40 },
      {
        name: 'Moroccan Mint Tea',
        desc: 'Traditional gunpowder green tea with fresh mint.',
        price: 30,
      },
      { name: 'Cold Brew', desc: '12-hour steeped, served over ice.', price: 38 },
      { name: 'Chai Latte', desc: 'Spiced chai blend, steamed milk, cinnamon dust.', price: 42 },
    ],
  },
  {
    id: 'bites',
    label: 'Light Bites',
    items: [
      {
        name: 'Bruschetta',
        desc: 'Tomato, basil, olive oil on toasted baguette.',
        price: 52,
      },
      {
        name: 'Mixed Cheese Board',
        desc: 'Local and imported cheeses, nuts, fig jam, crackers.',
        price: 85,
      },
      {
        name: 'Seasonal Salad',
        desc: 'Greens, roasted vegetables, lemon vinaigrette.',
        price: 58,
      },
      {
        name: 'Hummus & Pita',
        desc: 'Creamy hummus, warm pita, olive oil, paprika.',
        price: 48,
      },
      {
        name: 'Club Sandwich',
        desc: 'Chicken, bacon, lettuce, tomato, fries on the side.',
        price: 72,
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { name: 'Tiramisu', desc: 'Classic Italian, espresso-soaked ladyfingers.', price: 55 },
      {
        name: 'Chocolate Lava Cake',
        desc: 'Warm fondant, vanilla ice cream.',
        price: 62,
      },
      { name: 'Crème Brûlée', desc: 'Vanilla custard, caramelized sugar crust.', price: 58 },
      {
        name: 'Cheesecake du Jour',
        desc: "Baker's daily cheesecake — ask for today's flavour.",
        price: 55,
      },
      { name: 'Macarons', desc: 'Assorted French macarons, set of six.', price: 50 },
    ],
  },
]

export const REVIEWS = [
  {
    name: 'Camille Dubois',
    text: 'Best rooftop view in El Jadida — the atmosphere is unmatched. Perfect for a date night.',
  },
  {
    name: 'Omar Benjelloun',
    text: 'Coffee is excellent, came back three days in a row. The flat white is my go-to.',
  },
  {
    name: 'Sarah Mitchell',
    text: 'Live music on Saturday night was incredible — we\'ll be back every weekend.',
  },
  {
    name: 'Yasmine Alaoui',
    text: 'Cosy, warm, and welcoming. Great spot to work with a laptop in the morning too.',
  },
]
