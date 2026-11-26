export const FREE_SHIPPING_THRESHOLD = 5000
export const SHIPPING_FEE = 199

export const categories = [
  {
    id: 'Computers',
    title: 'Computers',
    description: 'Performance machines for work and creation.',
    image: '/images/cat-computers.jpg',
    alt: 'A premium laptop open on a dark desk',
  },
  {
    id: 'Smartphones',
    title: 'Smartphones',
    description: 'Flagship cameras. All-day power.',
    image: '/images/cat-phones.jpg',
    alt: 'A flagship smartphone standing upright',
  },
  {
    id: 'Audio',
    title: 'Audio',
    description: 'Sound, tuned to the last detail.',
    image: '/images/cat-audio.jpg',
    alt: 'Premium over-ear headphones',
  },
  {
    id: 'Wearables',
    title: 'Wearables',
    description: 'Intelligence that stays with you.',
    image: '/images/cat-wearables.jpg',
    alt: 'A precision smartwatch on a wrist',
  },
  {
    id: 'Gaming',
    title: 'Gaming',
    description: 'Play without compromise.',
    image: '/images/cat-gaming.jpg',
    alt: 'A gaming keyboard lit with cool accent light',
  },
]

export const products = [
  {
    id: 'novabook-pro-16',
    name: 'NovaBook Pro 16',
    price: 149999,
    category: 'Computers',
    description: 'Premium performance laptop for professionals.',
    details:
      'A quiet 16-inch machine built for long days of design, code, and film. The NovaBook Pro holds its color, its thermals, and its battery while the work gets heavier.',
    rating: 4.9,
    reviews: 214,
    badge: 'Featured',
    featured: true,
    isNew: true,
    image: '/images/novabook.jpg',
    images: ['/images/novabook.jpg', '/images/hero.jpg'],
    alt: 'NovaBook Pro 16 premium laptop',
    specs: [
      { label: 'Display', value: '16.2" Liquid panel' },
      { label: 'Chip', value: 'O-Series 9' },
      { label: 'Memory', value: '32GB unified' },
      { label: 'Storage', value: '1TB SSD' },
      { label: 'Battery', value: 'Up to 22 hours' },
      { label: 'Weight', value: '1.6 kg' },
    ],
  },
  {
    id: 'pulse-x',
    name: 'Pulse X Smartphone',
    price: 79999,
    category: 'Smartphones',
    description: 'Powerful photography and next-generation performance.',
    details:
      'Pulse X is a flagship camera system in a body that still disappears in a pocket. Night frames stay clean, and the display is bright enough for a noon street.',
    rating: 4.8,
    reviews: 186,
    badge: 'Featured',
    featured: true,
    isNew: true,
    image: '/images/pulse.jpg',
    images: ['/images/pulse.jpg', '/images/cat-phones.jpg'],
    alt: 'Pulse X flagship smartphone',
    specs: [
      { label: 'Display', value: '6.7" ProMotion' },
      { label: 'Camera', value: '50MP triple system' },
      { label: 'Chip', value: 'Pulse A2' },
      { label: 'Battery', value: 'All-day, 45W' },
      { label: 'Storage', value: '256GB' },
      { label: 'Resistance', value: 'IP68' },
    ],
  },
  {
    id: 'aeropods-max',
    name: 'AeroPods Max',
    price: 34999,
    originalPrice: 39999,
    category: 'Audio',
    description: 'Immersive premium audio experience.',
    details:
      'AeroPods Max tune silence and music with the same care. Calls stay intelligible, and long sessions never turn into a weight you notice.',
    rating: 4.7,
    reviews: 342,
    badge: 'Featured',
    featured: true,
    isNew: false,
    image: '/images/aeropods.jpg',
    images: ['/images/aeropods.jpg', '/images/cat-audio.jpg'],
    alt: 'AeroPods Max over-ear headphones',
    specs: [
      { label: 'Drivers', value: '40mm custom' },
      { label: 'Noise control', value: 'Adaptive' },
      { label: 'Battery', value: '36 hours' },
      { label: 'Audio', value: 'Spatial, hi-res' },
      { label: 'Weight', value: '248 g' },
      { label: 'Connection', value: 'Wireless + USB-C' },
    ],
  },
  {
    id: 'orbit-watch-ultra',
    name: 'Orbit Watch Ultra',
    price: 29999,
    category: 'Wearables',
    description: 'Precision technology for everyday life.',
    details:
      'Orbit Watch Ultra reads training, sleep, and the day between them without asking you to live inside an app. Sapphire glass. A quiet, exact face.',
    rating: 4.8,
    reviews: 156,
    badge: 'Featured',
    featured: true,
    isNew: false,
    image: '/images/watch.jpg',
    images: ['/images/watch.jpg', '/images/cat-wearables.jpg'],
    alt: 'Orbit Watch Ultra smartwatch',
    specs: [
      { label: 'Case', value: '49mm titanium' },
      { label: 'Display', value: 'Always-on retina' },
      { label: 'Battery', value: 'Up to 60 hours' },
      { label: 'Sensors', value: 'ECG, SpO2, GPS' },
      { label: 'Water', value: '100m' },
      { label: 'Glass', value: 'Sapphire' },
    ],
  },
  {
    id: 'titan-gaming',
    name: 'Titan Gaming Laptop',
    price: 189999,
    category: 'Gaming',
    description: 'Uncompromising power. Precision performance for those who play beyond limits.',
    details:
      'The Titan is built for locked frame rates and long nights. A high-refresh panel, a cool chassis, and a keyboard you can trust when the round is close.',
    rating: 4.9,
    reviews: 98,
    badge: 'New',
    featured: false,
    isNew: true,
    image: '/images/titan.jpg',
    images: ['/images/titan.jpg', '/images/gaming.jpg'],
    alt: 'Titan Gaming Laptop with accent lighting',
    specs: [
      { label: 'Display', value: '16" 240Hz' },
      { label: 'Graphics', value: 'Orbit RTX class' },
      { label: 'Memory', value: '32GB DDR5' },
      { label: 'Storage', value: '2TB SSD' },
      { label: 'Cooling', value: 'Vapor chamber' },
      { label: 'Keyboard', value: 'Per-key light' },
    ],
  },
  {
    id: 'echo-soundbar',
    name: 'Echo Soundbar',
    price: 24999,
    originalPrice: 29999,
    category: 'Audio',
    description: 'Room-filling sound with cinematic clarity.',
    details:
      'Echo stretches a film mix across the room without a nest of cables. Dialogue stays forward. Music keeps its low end honest.',
    rating: 4.6,
    reviews: 121,
    badge: 'New',
    featured: false,
    isNew: true,
    image: '/images/soundbar.jpg',
    images: ['/images/soundbar.jpg', '/images/cat-audio.jpg'],
    alt: 'Echo Soundbar in a dark listening room',
    specs: [
      { label: 'Channels', value: '5.1.2 virtual' },
      { label: 'Drivers', value: 'Nine, dedicated' },
      { label: 'Connection', value: 'HDMI eARC' },
      { label: 'Wireless', value: 'Wi-Fi + Bluetooth' },
      { label: 'Assistant', value: 'Multi-room ready' },
      { label: 'Finish', value: 'Matte graphite' },
    ],
  },
  {
    id: 'lumen-display-32',
    name: 'Lumen Display 32',
    price: 54999,
    category: 'Computers',
    description: 'A wide, color-true canvas for creators and engineers.',
    details:
      'Lumen Display 32 gives you room to keep references, timelines, and code in one field of view. Factory-tuned color. A stand that disappears.',
    rating: 4.7,
    reviews: 88,
    badge: 'Limited',
    featured: false,
    isNew: false,
    image: '/images/display.jpg',
    images: ['/images/display.jpg', '/images/cat-computers.jpg'],
    alt: 'Lumen Display 32 on a creator desk',
    specs: [
      { label: 'Size', value: '32" 6K-class' },
      { label: 'Panel', value: 'Mini-LED' },
      { label: 'Color', value: 'P3, factory tuned' },
      { label: 'Refresh', value: '120Hz' },
      { label: 'Ports', value: 'Thunderbolt' },
      { label: 'Stand', value: 'Height + tilt' },
    ],
  },
  {
    id: 'pulse-x-mini',
    name: 'Pulse X Mini',
    price: 54999,
    category: 'Smartphones',
    description: 'Compact flagship power, pocket-perfect.',
    details:
      'The same photographic nerve as Pulse X, in a size one hand can actually hold. For people who refuse to compromise and also refuse a slab.',
    rating: 4.6,
    reviews: 143,
    badge: 'Bestseller',
    featured: false,
    isNew: false,
    image: '/images/pulse-mini.jpg',
    images: ['/images/pulse-mini.jpg', '/images/pulse.jpg'],
    alt: 'Pulse X Mini compact smartphone',
    specs: [
      { label: 'Display', value: '6.1" OLED' },
      { label: 'Camera', value: '48MP dual' },
      { label: 'Chip', value: 'Pulse A2' },
      { label: 'Battery', value: 'All-day' },
      { label: 'Storage', value: '128GB' },
      { label: 'Weight', value: '168 g' },
    ],
  },
  {
    id: 'halo-earbuds',
    name: 'Halo Earbuds',
    price: 12999,
    originalPrice: 16999,
    category: 'Audio',
    description: 'All-day clarity with adaptive noise control.',
    details:
      'Halo is the pair you forget you are wearing. Commute, call, workout. The seal stays, and the case lives through a long weekend.',
    rating: 4.5,
    reviews: 410,
    badge: 'Sale',
    featured: false,
    isNew: false,
    image: '/images/halo.jpg',
    images: ['/images/halo.jpg', '/images/aeropods.jpg'],
    alt: 'Halo Earbuds and charging case',
    specs: [
      { label: 'Noise control', value: 'Adaptive ANC' },
      { label: 'Battery', value: '8h + 24h case' },
      { label: 'Fit', value: 'Four tip sizes' },
      { label: 'Resistance', value: 'IP54' },
      { label: 'Audio', value: 'Spatial' },
      { label: 'Charge', value: 'USB-C + wireless' },
    ],
  },
  {
    id: 'orbit-band',
    name: 'Orbit Band',
    price: 8999,
    originalPrice: 11999,
    category: 'Wearables',
    description: 'Essential health intelligence on your wrist.',
    details:
      'Orbit Band keeps the signals that matter — sleep, strain, heart — and leaves the rest. Light enough for a run and a night in the same stretch.',
    rating: 4.4,
    reviews: 267,
    badge: 'Sale',
    featured: false,
    isNew: false,
    image: '/images/band.jpg',
    images: ['/images/band.jpg', '/images/watch.jpg'],
    alt: 'Orbit Band fitness wearable',
    specs: [
      { label: 'Display', value: 'AMOLED' },
      { label: 'Battery', value: 'Up to 10 days' },
      { label: 'Sensors', value: 'Heart, SpO2' },
      { label: 'Water', value: '5 ATM' },
      { label: 'Strap', value: 'Fluoroelastomer' },
      { label: 'Weight', value: '28 g' },
    ],
  },
  {
    id: 'nexus-controller',
    name: 'Nexus Controller',
    price: 7999,
    category: 'Gaming',
    description: 'Precision inputs with adaptive triggers.',
    details:
      'Nexus is weighted for long sessions and tuned for short reactions. Triggers that answer, sticks that stay centered, a shape that fits more than one kind of hand.',
    rating: 4.7,
    reviews: 203,
    badge: 'Bestseller',
    featured: false,
    isNew: false,
    image: '/images/controller.jpg',
    images: ['/images/controller.jpg', '/images/cat-gaming.jpg'],
    alt: 'Nexus Controller for precision play',
    specs: [
      { label: 'Triggers', value: 'Adaptive' },
      { label: 'Connection', value: 'Wireless + USB-C' },
      { label: 'Battery', value: '30 hours' },
      { label: 'Layout', value: 'Hall-effect sticks' },
      { label: 'Profiles', value: 'On-device' },
      { label: 'Platforms', value: 'PC + console' },
    ],
  },
  {
    id: 'void-headset',
    name: 'Void Headset',
    price: 14999,
    category: 'Gaming',
    description: 'Spatial audio tuned for competitive play.',
    details:
      'Void keeps footsteps where they belong and your ears comfortable after the third match. A microphone that does not embarrass you on a call.',
    rating: 4.6,
    reviews: 176,
    badge: 'Limited',
    featured: false,
    isNew: false,
    image: '/images/headset.jpg',
    images: ['/images/headset.jpg', '/images/gaming.jpg'],
    alt: 'Void Headset gaming headphones',
    specs: [
      { label: 'Drivers', value: '50mm' },
      { label: 'Audio', value: 'Spatial, low latency' },
      { label: 'Mic', value: 'Detachable boom' },
      { label: 'Connection', value: '2.4GHz + cable' },
      { label: 'Battery', value: '40 hours' },
      { label: 'Weight', value: '290 g' },
    ],
  },
  {
    id: 'keystone-keyboard',
    name: 'Keystone Keyboard',
    price: 18999,
    category: 'Computers',
    description: 'Low-profile mechanical keys with silent precision.',
    details:
      'Keystone is the board you want in a quiet room and a late build. Aluminum body, a typing feel with intent, and light that stays out of your eyes.',
    rating: 4.8,
    reviews: 134,
    badge: 'Featured',
    featured: false,
    isNew: false,
    image: '/images/keyboard.jpg',
    images: ['/images/keyboard.jpg', '/images/journal-setup.jpg'],
    alt: 'Keystone Keyboard mechanical keyboard',
    specs: [
      { label: 'Switches', value: 'Low-profile tactile' },
      { label: 'Body', value: 'Machined aluminum' },
      { label: 'Layout', value: '75%' },
      { label: 'Connection', value: 'Bluetooth + USB-C' },
      { label: 'Battery', value: 'Multi-week' },
      { label: 'Keycaps', value: 'PBT' },
    ],
  },
  {
    id: 'prism-mouse',
    name: 'Prism Mouse',
    price: 6999,
    originalPrice: 8999,
    category: 'Gaming',
    description: 'Featherweight tracking for high-velocity play.',
    details:
      'Prism stays out of the way of a fast hand. A sensor that does not spin out, a shell that does not creak, and a cable you can leave in the drawer.',
    rating: 4.5,
    reviews: 251,
    badge: 'Sale',
    featured: false,
    isNew: false,
    image: '/images/mouse.jpg',
    images: ['/images/mouse.jpg', '/images/cat-gaming.jpg'],
    alt: 'Prism Mouse lightweight gaming mouse',
    specs: [
      { label: 'Weight', value: '58 g' },
      { label: 'Sensor', value: '26K optical' },
      { label: 'Polling', value: '8K wireless' },
      { label: 'Battery', value: '90 hours' },
      { label: 'Switches', value: 'Optical' },
      { label: 'Shape', value: 'Symmetrical' },
    ],
  },
]

export const collections = [
  {
    slug: 'flagship',
    title: 'Flagship',
    description: 'The pieces that define the house standard.',
    image: '/images/hero.jpg',
    alt: 'Flagship laptop in low light',
    productIds: ['novabook-pro-16', 'pulse-x', 'aeropods-max', 'orbit-watch-ultra', 'titan-gaming'],
  },
  {
    slug: 'creator-studio',
    title: 'Creator Studio',
    description: 'Displays, keys, and machines for deep work.',
    image: '/images/journal-setup.jpg',
    alt: 'A creator workstation with a laptop and display',
    productIds: ['novabook-pro-16', 'lumen-display-32', 'keystone-keyboard', 'pulse-x'],
  },
  {
    slug: 'gaming-realm',
    title: 'Gaming Realm',
    description: 'Power, precision, and controlled light.',
    image: '/images/gaming.jpg',
    alt: 'A cinematic gaming setup',
    productIds: ['titan-gaming', 'nexus-controller', 'void-headset', 'prism-mouse'],
  },
  {
    slug: 'sonic',
    title: 'Sonic Atelier',
    description: 'Headphones, earbuds, and room-filling sound.',
    image: '/images/aeropods.jpg',
    alt: 'Premium headphones in studio light',
    productIds: ['aeropods-max', 'echo-soundbar', 'halo-earbuds', 'void-headset'],
  },
  {
    slug: 'everyday',
    title: 'Everyday Orbit',
    description: 'The devices you actually live with.',
    image: '/images/watch.jpg',
    alt: 'A smartwatch prepared for the day',
    productIds: ['pulse-x-mini', 'orbit-band', 'halo-earbuds', 'orbit-watch-ultra'],
  },
]

export function getProduct(id) {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category) {
  if (!category || category === 'All') return products
  return products.filter((product) => product.category === category)
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured)
}

export function getNewArrivals() {
  const order = ['titan-gaming', 'echo-soundbar', 'pulse-x', 'novabook-pro-16']
  return order.map((id) => getProduct(id)).filter(Boolean)
}

export function getDeals() {
  return products.filter((product) => product.originalPrice && product.originalPrice > product.price)
}

export function getCollection(slug) {
  return collections.find((collection) => collection.slug === slug)
}

export function getCollectionProducts(slug) {
  const collection = getCollection(slug)
  if (!collection) return []
  return collection.productIds.map((id) => getProduct(id)).filter(Boolean)
}

export function searchProducts(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return products.filter((product) => {
    const haystack = [product.name, product.category, product.description, product.details]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

export function relatedProducts(product, count = 4) {
  const same = products.filter((item) => item.category === product.category && item.id !== product.id)
  const rest = products.filter((item) => item.category !== product.category && item.id !== product.id)
  return [...same, ...rest].slice(0, count)
}

export function shippingFor(subtotal) {
  if (subtotal <= 0) return 0
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
}
