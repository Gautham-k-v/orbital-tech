import { BadgeCheck, Lock, ShieldCheck, Truck } from 'lucide-react'

export const navLinks = [
  { to: '/products', label: 'Products', end: false },
  { to: '/collections', label: 'Collections', end: false },
  { to: '/new-arrivals', label: 'New Arrivals', end: true },
  { to: '/deals', label: 'Deals', end: true },
  { to: '/support', label: 'Support', end: true },
]

export const benefits = [
  {
    title: 'Authentic Products',
    description: '100% genuine technology from trusted brands.',
    icon: BadgeCheck,
  },
  {
    title: 'Fast Delivery',
    description: 'Technology delivered to your doorstep.',
    icon: Truck,
  },
  {
    title: 'Warranty Support',
    description: 'Reliable support when you need it.',
    icon: ShieldCheck,
  },
  {
    title: 'Secure Checkout',
    description: 'A secure and seamless shopping experience.',
    icon: Lock,
  },
]

export const testimonials = [
  {
    name: 'Ananya Rao',
    city: 'Bengaluru',
    product: 'NovaBook Pro 16',
    rating: 5,
    review:
      'I replaced two machines with the NovaBook. The screen stays calm, the fans stay quiet, and it still handles the grade of work I used to leave at my desk.',
  },
  {
    name: 'Kabir Menon',
    city: 'Mumbai',
    product: 'Titan Gaming Laptop',
    rating: 5,
    review:
      'The Titan stays composed in long sessions. Controls feel immediate, thermals stay honest, and the display is the first one I have trusted after midnight.',
  },
  {
    name: 'Meera Krishnan',
    city: 'Chennai',
    product: 'AeroPods Max',
    rating: 5,
    review:
      'AeroPods Max disappear in the best way. Voices stay clear on calls, and music has a weight I did not expect from something this comfortable.',
  },
]

export const articles = [
  {
    slug: 'future-of-personal-computing',
    category: 'Computing',
    title: 'The Future of Personal Computing',
    description: 'Why the next era of computing is quieter, thinner, and more personal than the one we just left.',
    image: '/images/journal-computing.jpg',
    alt: 'Close detail of a modern processor and circuitry',
    date: '12 March 2026',
    read: '6 min',
    body: [
      'Personal computers spent a decade getting louder about what they could do. The interesting shift now is the opposite: machines that disappear into the work, with thermals you cannot hear and batteries that outlast the day you actually have.',
      'The desk is changing shape around that idea. A single high-density display, a laptop that can be the only computer, and input devices that are precise without performing. Performance still matters. It just no longer needs to announce itself.',
      'What we look for at Orbital is not a longer list of ports. It is whether a machine holds its color at hour six, whether the trackpad still feels exact, and whether the thing you bought in January is the thing you trust in December.',
      'The future of personal computing is less a new category than a higher standard for the categories we already live with. Quieter. Truer. Ready when the work is, and silent when it is not.',
    ],
  },
  {
    slug: 'ai-everyday-technology',
    category: 'Intelligence',
    title: 'How AI Is Changing Everyday Technology',
    description: 'From cameras to earbuds, intelligence is moving into the devices you already carry.',
    image: '/images/journal-ai.jpg',
    alt: 'Abstract visualization of intelligent technology',
    date: '2 June 2026',
    read: '5 min',
    body: [
      'The useful version of intelligence in a device is rarely a chatbot. It is a camera that knows which face to hold in focus, a pair of earbuds that hears a platform announcement through the music, a watch that notices a week of poor sleep before you do.',
      'That kind of help has to stay on the device when it can, and it has to be legible. If you cannot tell what the product did, or undo it, it is not assistance. It is interference with a better battery.',
      'We evaluate everyday intelligence the way we evaluate a lens: by the frames it saves, not by the language on the box. The best of it is invisible until the moment it prevents a ruined photo, a missed cue, or a workout you would have talked yourself out of.',
      'The change is already in pockets and on wrists. The work now is taste — deciding which decisions a device should make, and which ones it should leave alone.',
    ],
  },
  {
    slug: 'choosing-the-perfect-setup',
    category: 'Guides',
    title: 'Choosing the Perfect Setup',
    description: 'A practical way to build a desk that serves deep work, play, and everything between.',
    image: '/images/journal-setup.jpg',
    alt: 'A modern technology desk setup',
    date: '18 September 2026',
    read: '7 min',
    body: [
      'A good setup is a short list. One machine you trust, one display large enough that you stop alt-tabbing your thinking, and input that does not fight you. Everything else is optional until the work proves otherwise.',
      'Start with the hours, not the catalog. If the day is documents, calls, and the occasional edit, a quiet laptop and a calibrated display will outperform a tower you feel obliged to justify. If the night is competitive, spend on the panel refresh and the mouse before the lights.',
      'Audio is the piece people underbuy and then live with. A considered pair of headphones changes calls more than a new keyboard changes emails. A soundbar changes a room more than a second streaming box.',
      'Leave space on the desk. The perfect setup is the one you can reset in a minute and still want to sit down at tomorrow. Buy fewer things. Buy the ones that earn the square of table they take.',
    ],
  },
]

export const faqs = [
  {
    question: 'When does shipping become free?',
    answer:
      'Orders of ₹5,000 and above ship free across India. Below that, a flat shipping fee of ₹199 is added at checkout.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Metro orders typically arrive in 2–4 business days. The rest of India is usually 4–7 business days from dispatch. You will see an estimate before you place the order.',
  },
  {
    question: 'Are the products genuine?',
    answer:
      'Yes. Orbital Tech sells authentic devices, sourced through authorized channels, with the manufacturer warranty intact.',
  },
  {
    question: 'What does the warranty cover?',
    answer:
      'Every device includes a two-year limited warranty against manufacturing defects. Accidental damage and wear are outside that cover. Our support desk helps you start a claim.',
  },
  {
    question: 'Can I return a product?',
    answer:
      'Unopened accessories can be returned within 7 days. Opened electronics are covered by warranty rather than a change-of-mind return, unless the item arrives damaged or incorrect.',
  },
  {
    question: 'Is checkout actually charging a card?',
    answer:
      'No. This storefront is a demonstration. Placing an order records it on this device only. No payment is taken and nothing is shipped.',
  },
]

export const footer = {
  products: [
    { label: 'Computers', to: '/products?category=Computers' },
    { label: 'Smartphones', to: '/products?category=Smartphones' },
    { label: 'Audio', to: '/products?category=Audio' },
    { label: 'Wearables', to: '/products?category=Wearables' },
    { label: 'Gaming', to: '/products?category=Gaming' },
  ],
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Story', to: '/story' },
    { label: 'Tech Journal', to: '/journal' },
    { label: 'Careers', to: '/careers' },
  ],
  support: [
    { label: 'Contact', to: '/contact' },
    { label: 'FAQs', to: '/faq' },
    { label: 'Warranty', to: '/warranty' },
    { label: 'Shipping & Returns', to: '/shipping' },
  ],
}

export function getArticle(slug) {
  return articles.find((article) => article.slug === slug)
}
