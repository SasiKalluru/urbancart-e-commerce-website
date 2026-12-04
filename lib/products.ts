import type { Category, CategoryId, Product } from './types'

export const categories: Category[] = [
  {
    id: 'men',
    name: "Men's",
    description: 'Tailoring, knitwear and easy layers',
    image: '/images/cat-men.png',
  },
  {
    id: 'women',
    name: "Women's",
    description: 'Fluid silhouettes in natural fibres',
    image: '/images/cat-women.png',
  },
  {
    id: 'shoes',
    name: 'Shoes',
    description: 'Leather and suede, built to last',
    image: '/images/cat-shoes.png',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Bags, watches and finishing details',
    image: '/images/cat-accessories.png',
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    description: 'Objects for a slower home',
    image: '/images/cat-lifestyle.png',
  },
]

const apparelSizes = ['XS', 'S', 'M', 'L', 'XL']
const shoeSizes = ['39', '40', '41', '42', '43', '44']

const img = (name: string) => `/images/products/${name}.png`

export const products: Product[] = [
  {
    id: 'p01',
    slug: 'merino-crew-sweater',
    name: 'Merino Crew Sweater',
    category: 'men',
    price: 128,
    compareAtPrice: 160,
    rating: 4.8,
    reviewCount: 214,
    popularity: 96,
    createdAt: '2026-10-02',
    images: [img('merino-sweater'), '/images/cat-men.png'],
    description:
      'A clean crew-neck knit spun from extra-fine Australian merino. Light enough to layer under a coat, warm enough to wear on its own through the shoulder seasons.',
    colors: [
      { name: 'Oat', hex: '#d9cdb8' },
      { name: 'Charcoal', hex: '#3a3a3a' },
      { name: 'Navy', hex: '#243047' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '100% extra-fine merino wool' },
      { label: 'Fit', value: 'Regular, true to size' },
      { label: 'Care', value: 'Hand wash cold, dry flat' },
      { label: 'Origin', value: 'Knitted in Portugal' },
    ],
    badge: 'Bestseller',
    trending: true,
    bestseller: true,
  },
  {
    id: 'p02',
    slug: 'washed-linen-shirt',
    name: 'Washed Linen Shirt',
    category: 'men',
    price: 89,
    rating: 4.6,
    reviewCount: 132,
    popularity: 81,
    createdAt: '2026-11-12',
    images: [img('linen-shirt'), '/images/cat-men.png'],
    description:
      'Garment-washed European linen with a soft, lived-in hand. A relaxed button-down that only gets better with every wear.',
    colors: [
      { name: 'White', hex: '#f3f1ec' },
      { name: 'Sky', hex: '#b9c9d6' },
      { name: 'Sand', hex: '#cdb894' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '100% European flax linen' },
      { label: 'Fit', value: 'Relaxed' },
      { label: 'Care', value: 'Machine wash cold' },
      { label: 'Origin', value: 'Made in Lithuania' },
    ],
    badge: 'New',
    trending: true,
  },
  {
    id: 'p03',
    slug: 'tailored-chino',
    name: 'Tailored Stretch Chino',
    category: 'men',
    price: 98,
    rating: 4.5,
    reviewCount: 98,
    popularity: 70,
    createdAt: '2026-08-20',
    images: [img('tailored-chino'), '/images/cat-men.png'],
    description:
      'A sharp, tapered chino cut from brushed cotton twill with a touch of stretch for all-day ease. Dress it up or down.',
    colors: [
      { name: 'Khaki', hex: '#b9a47e' },
      { name: 'Olive', hex: '#5b5d43' },
      { name: 'Black', hex: '#1c1c1c' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    specs: [
      { label: 'Material', value: '98% cotton, 2% elastane' },
      { label: 'Fit', value: 'Slim tapered' },
      { label: 'Rise', value: 'Mid rise' },
      { label: 'Care', value: 'Machine wash cold' },
    ],
    bestseller: true,
  },
  {
    id: 'p04',
    slug: 'wool-overshirt',
    name: 'Brushed Wool Overshirt',
    category: 'men',
    price: 165,
    compareAtPrice: 195,
    rating: 4.7,
    reviewCount: 76,
    popularity: 78,
    createdAt: '2026-11-28',
    images: [img('wool-overshirt'), '/images/cat-men.png'],
    description:
      'Our heaviest shirt-jacket in brushed Italian wool blend. Twin chest pockets, horn buttons and a boxy cut made for layering.',
    colors: [
      { name: 'Camel', hex: '#a57f55' },
      { name: 'Graphite', hex: '#4a4a4a' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '70% wool, 30% polyamide' },
      { label: 'Fit', value: 'Boxy, size down for a closer fit' },
      { label: 'Lining', value: 'Unlined' },
      { label: 'Care', value: 'Dry clean only' },
    ],
    badge: 'New',
    trending: true,
  },
  {
    id: 'p05',
    slug: 'silk-slip-dress',
    name: 'Silk Slip Dress',
    category: 'women',
    price: 210,
    rating: 4.9,
    reviewCount: 187,
    popularity: 94,
    createdAt: '2026-09-15',
    images: [img('silk-dress'), '/images/cat-women.png'],
    description:
      'Bias-cut mulberry silk that drapes and moves beautifully. Adjustable straps and a midi hem make it an evening essential.',
    colors: [
      { name: 'Champagne', hex: '#d8c3a0' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Sage', hex: '#9aa58e' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '100% mulberry silk, 22 momme' },
      { label: 'Length', value: 'Midi' },
      { label: 'Care', value: 'Dry clean recommended' },
      { label: 'Origin', value: 'Made in Italy' },
    ],
    badge: 'Bestseller',
    trending: true,
    bestseller: true,
  },
  {
    id: 'p06',
    slug: 'cashmere-cardigan',
    name: 'Cashmere V-Cardigan',
    category: 'women',
    price: 245,
    compareAtPrice: 290,
    rating: 4.8,
    reviewCount: 143,
    popularity: 90,
    createdAt: '2026-10-10',
    images: [img('cashmere-cardigan'), '/images/cat-women.png'],
    description:
      'Grade-A Mongolian cashmere in a softly relaxed V-neck cardigan with mother-of-pearl buttons. Featherlight and endlessly cosy.',
    colors: [
      { name: 'Ivory', hex: '#efe8da' },
      { name: 'Taupe', hex: '#9b8b78' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '100% Grade-A cashmere' },
      { label: 'Fit', value: 'Relaxed' },
      { label: 'Care', value: 'Hand wash cold, dry flat' },
      { label: 'Origin', value: 'Knitted in Scotland' },
    ],
    bestseller: true,
  },
  {
    id: 'p07',
    slug: 'wide-leg-trousers',
    name: 'Pleated Wide-Leg Trousers',
    category: 'women',
    price: 135,
    rating: 4.6,
    reviewCount: 88,
    popularity: 74,
    createdAt: '2026-11-20',
    images: [img('wide-leg-trousers'), '/images/cat-women.png'],
    description:
      'High-waisted trousers with front pleats and a fluid wide leg, cut from a crease-resistant wool-feel twill.',
    colors: [
      { name: 'Stone', hex: '#c9bba5' },
      { name: 'Black', hex: '#1b1b1b' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '64% polyester, 32% viscose, 4% elastane' },
      { label: 'Rise', value: 'High rise' },
      { label: 'Inseam', value: '31 in / 79 cm' },
      { label: 'Care', value: 'Machine wash cold' },
    ],
    badge: 'New',
  },
  {
    id: 'p08',
    slug: 'classic-trench-coat',
    name: 'Classic Cotton Trench',
    category: 'women',
    price: 320,
    compareAtPrice: 380,
    rating: 4.9,
    reviewCount: 264,
    popularity: 99,
    createdAt: '2026-07-30',
    images: [img('trench-coat'), '/images/hero.png'],
    description:
      'A timeless double-breasted trench in water-repellent cotton gabardine, finished with a storm flap, belted cuffs and a removable belt.',
    colors: [
      { name: 'Honey', hex: '#c2a073' },
      { name: 'Navy', hex: '#243047' },
    ],
    sizes: apparelSizes,
    specs: [
      { label: 'Material', value: '100% cotton gabardine' },
      { label: 'Finish', value: 'Water-repellent' },
      { label: 'Length', value: 'Knee length' },
      { label: 'Care', value: 'Dry clean only' },
    ],
    badge: 'Limited',
    trending: true,
    bestseller: true,
  },
  {
    id: 'p09',
    slug: 'leather-court-sneaker',
    name: 'Leather Court Sneaker',
    category: 'shoes',
    price: 145,
    rating: 4.7,
    reviewCount: 312,
    popularity: 97,
    createdAt: '2026-09-01',
    images: [img('court-sneaker'), '/images/cat-shoes.png'],
    description:
      'A minimal low-top in full-grain Italian leather on a stitched rubber cupsole. Clean lines that go with absolutely everything.',
    colors: [
      { name: 'White', hex: '#f4f2ee' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    sizes: shoeSizes,
    specs: [
      { label: 'Upper', value: 'Full-grain Italian leather' },
      { label: 'Sole', value: 'Stitched natural rubber' },
      { label: 'Lining', value: 'Calf leather' },
      { label: 'Fit', value: 'True to size' },
    ],
    badge: 'Bestseller',
    trending: true,
    bestseller: true,
  },
  {
    id: 'p10',
    slug: 'suede-chelsea-boot',
    name: 'Suede Chelsea Boot',
    category: 'shoes',
    price: 195,
    compareAtPrice: 230,
    rating: 4.6,
    reviewCount: 121,
    popularity: 83,
    createdAt: '2026-10-22',
    images: [img('chelsea-boot'), '/images/cat-shoes.png'],
    description:
      'Water-resistant suede Chelsea boots with elasticated gussets and a lightweight commando sole for city grip.',
    colors: [
      { name: 'Tan', hex: '#a9784c' },
      { name: 'Espresso', hex: '#3f2c22' },
    ],
    sizes: shoeSizes,
    specs: [
      { label: 'Upper', value: 'Water-resistant suede' },
      { label: 'Sole', value: 'Lightweight commando rubber' },
      { label: 'Heel', value: '1.2 in / 3 cm' },
      { label: 'Origin', value: 'Made in Portugal' },
    ],
    trending: true,
  },
  {
    id: 'p11',
    slug: 'penny-loafer',
    name: 'Polished Penny Loafer',
    category: 'shoes',
    price: 175,
    rating: 4.5,
    reviewCount: 67,
    popularity: 66,
    createdAt: '2026-11-25',
    images: [img('leather-loafer'), '/images/cat-shoes.png'],
    description:
      'Hand-finished brush-off leather loafers, Blake-stitched for a sleek profile and a flexible, comfortable break-in.',
    colors: [
      { name: 'Black', hex: '#141414' },
      { name: 'Cognac', hex: '#8a4f2a' },
    ],
    sizes: shoeSizes,
    specs: [
      { label: 'Upper', value: 'Polished calf leather' },
      { label: 'Construction', value: 'Blake stitched' },
      { label: 'Sole', value: 'Leather with rubber insert' },
      { label: 'Fit', value: 'Half size up recommended' },
    ],
    badge: 'New',
  },
  {
    id: 'p12',
    slug: 'structured-leather-tote',
    name: 'Structured Leather Tote',
    category: 'accessories',
    price: 260,
    rating: 4.8,
    reviewCount: 156,
    popularity: 91,
    createdAt: '2026-08-05',
    images: [img('leather-tote'), '/images/cat-accessories.png'],
    description:
      'A roomy everyday tote in vegetable-tanned leather that develops a rich patina. Fits a 14" laptop with an interior zip pocket.',
    colors: [
      { name: 'Cognac', hex: '#9a5b30' },
      { name: 'Black', hex: '#161616' },
    ],
    specs: [
      { label: 'Material', value: 'Vegetable-tanned leather' },
      { label: 'Dimensions', value: '15 × 12 × 5 in' },
      { label: 'Closure', value: 'Magnetic snap' },
      { label: 'Origin', value: 'Made in Spain' },
    ],
    badge: 'Bestseller',
    bestseller: true,
  },
  {
    id: 'p13',
    slug: 'minimal-steel-watch',
    name: 'Minimal Steel Watch',
    category: 'accessories',
    price: 185,
    compareAtPrice: 220,
    rating: 4.7,
    reviewCount: 203,
    popularity: 88,
    createdAt: '2026-09-28',
    images: [img('minimal-watch'), '/images/cat-accessories.png'],
    description:
      'A 38mm brushed steel case, sapphire crystal and Japanese quartz movement on an Italian leather strap. Quietly considered.',
    colors: [
      { name: 'Steel / Black', hex: '#c0c0c0' },
      { name: 'Gold / Tan', hex: '#c8a96a' },
    ],
    specs: [
      { label: 'Case', value: '38mm brushed 316L steel' },
      { label: 'Crystal', value: 'Sapphire' },
      { label: 'Movement', value: 'Japanese quartz' },
      { label: 'Water resistance', value: '5 ATM' },
    ],
    trending: true,
    bestseller: true,
  },
  {
    id: 'p14',
    slug: 'tortoise-sunglasses',
    name: 'Tortoise Round Sunglasses',
    category: 'accessories',
    price: 120,
    rating: 4.4,
    reviewCount: 59,
    popularity: 62,
    createdAt: '2026-11-30',
    images: [img('sunglasses'), '/images/cat-accessories.png'],
    description:
      'Handmade acetate frames with polarised CR-39 lenses and 100% UV protection, supplied with a vegan leather case.',
    colors: [
      { name: 'Tortoise', hex: '#6e4a2c' },
      { name: 'Black', hex: '#151515' },
    ],
    specs: [
      { label: 'Frame', value: 'Italian acetate' },
      { label: 'Lens', value: 'Polarised CR-39' },
      { label: 'Protection', value: 'UV400' },
      { label: 'Fit', value: 'Medium' },
    ],
    badge: 'New',
    trending: true,
  },
  {
    id: 'p15',
    slug: 'stoneware-mug-set',
    name: 'Stoneware Mug Set of 2',
    category: 'lifestyle',
    price: 48,
    rating: 4.9,
    reviewCount: 178,
    popularity: 85,
    createdAt: '2026-10-18',
    images: [img('stoneware-mugs'), '/images/cat-lifestyle.png'],
    description:
      'Wheel-thrown stoneware mugs with a speckled cream glaze. Each one is slightly unique. Holds 12 oz of your morning ritual.',
    colors: [
      { name: 'Speckled Cream', hex: '#e9e1d2' },
      { name: 'Charcoal', hex: '#3b3a38' },
    ],
    specs: [
      { label: 'Material', value: 'High-fire stoneware' },
      { label: 'Capacity', value: '12 oz / 350 ml' },
      { label: 'Care', value: 'Dishwasher and microwave safe' },
      { label: 'Origin', value: 'Handmade in Japan' },
    ],
    bestseller: true,
  },
  {
    id: 'p16',
    slug: 'herringbone-wool-throw',
    name: 'Herringbone Wool Throw',
    category: 'lifestyle',
    price: 140,
    compareAtPrice: 170,
    rating: 4.7,
    reviewCount: 92,
    popularity: 72,
    createdAt: '2026-11-08',
    images: [img('wool-throw'), '/images/cat-lifestyle.png'],
    description:
      'Woven on traditional looms from soft lambswool in a classic herringbone, finished with a hand-knotted fringe.',
    colors: [
      { name: 'Ash', hex: '#a7a39c' },
      { name: 'Oatmeal', hex: '#d6c9b2' },
    ],
    specs: [
      { label: 'Material', value: '100% lambswool' },
      { label: 'Dimensions', value: '55 × 75 in' },
      { label: 'Care', value: 'Dry clean or gentle hand wash' },
      { label: 'Origin', value: 'Woven in Wales' },
    ],
    trending: true,
  },
]

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id)
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)
}

export function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  )
  const others = products
    .filter((p) => p.category !== product.category)
    .sort((a, b) => b.popularity - a.popularity)
  return [...sameCategory, ...others].slice(0, limit)
}

export const PRICE_MIN = 0
export const PRICE_MAX = Math.ceil(Math.max(...products.map((p) => p.price)) / 50) * 50
