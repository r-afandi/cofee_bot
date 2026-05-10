export interface Product {
  id: string
  image: string
  title: string
  origin: string
  description: string
  available: boolean
  tags: { label: string; color: string }[]
  price: string
  rating: number
}

export const products: Product[] = [
  {
    id: '1',
    image: '/images/gayo-natural.jpg',
    title: 'Gayo Natural Process',
    origin: 'Aceh, Indonesia',
    description:
      'Kopi arabika dengan proses natural yang menghasilkan karakter fruity, body tebal, dan aroma winey khas dataran tinggi Gayo.',
    available: true,
    tags: [
      { label: 'Medium-Dark', color: 'bg-amber-100 text-amber-800' },
      { label: 'Fruity', color: 'bg-orange-100 text-orange-700' },
      { label: 'Arabica', color: 'bg-emerald-100 text-emerald-800' },
    ],
    price: 'Rp 110.000',
    rating: 4.8,
  },
  {
    id: '2',
    image: '/images/toraja-peaberry.jpg',
    title: 'Toraja Peaberry',
    origin: 'Sulawesi, Indonesia',
    description:
      'Single origin peaberry dari Toraja dengan rasa earthy, aftertaste clean, dan tingkat keasaman seimbang.',
    available: true,
    tags: [
      { label: 'Medium', color: 'bg-stone-200 text-stone-700' },
      { label: 'Earthy', color: 'bg-amber-50 text-amber-700' },
      { label: 'Arabica', color: 'bg-emerald-100 text-emerald-800' },
    ],
    price: 'Rp 140.000',
    rating: 4.7,
  },
  {
    id: '3',
    image: '/images/bali-kintamani.jpg',
    title: 'Bali Kintamani Honey',
    origin: 'Bali, Indonesia',
    description:
      'Diproses dengan metode honey untuk menghasilkan rasa floral, manis alami, dan citrus yang menyegarkan.',
    available: false,
    tags: [
      { label: 'Light', color: 'bg-yellow-100 text-yellow-800' },
      { label: 'Floral', color: 'bg-pink-100 text-pink-700' },
      { label: 'Arabica', color: 'bg-emerald-100 text-emerald-800' },
    ],
    price: 'Rp 130.000',
    rating: 4.9,
  },
  {
    id: '4',
    image: '/images/flores-bajawa.jpg',
    title: 'Flores Bajawa Natural',
    origin: 'Flores, Indonesia',
    description:
      'Kopi natural process dengan dominasi rasa dark chocolate, body creamy, dan aroma rempah khas Flores.',
    available: true,
    tags: [
      { label: 'Dark', color: 'bg-stone-300 text-stone-800' },
      { label: 'Chocolate', color: 'bg-amber-200 text-amber-900' },
      { label: 'Robusta', color: 'bg-red-100 text-red-800' },
    ],
    price: 'Rp 95.000',
    rating: 4.6,
  },
  {
    id: '5',
    image: '/images/ethiopia-yirgacheffe.jpg',
    title: 'Ethiopia Yirgacheffe Wash',
    origin: 'Yirgacheffe, Ethiopia',
    description: 'Kopi legendaris dengan profil rasa floral (jasmine), bergamot, dan tea-like body yang sangat elegan.',
    available: true,
    tags: [
      { label: 'Light', color: 'bg-yellow-100 text-yellow-800' },
      { label: 'Floral', color: 'bg-pink-100 text-pink-700' },
      { label: 'Arabica', color: 'bg-emerald-100 text-emerald-800' },
    ],
    price: 'Rp 165.000',
    rating: 4.9,
  },
  {
    id: '6',
    image: '/images/hario-v60.jpg',
    title: 'Hario V60 Dripper Size 02',
    origin: 'Japan',
    description: 'Dripper kopi ikonik berbahan keramik, cocok untuk menyeduh 1-4 cangkir kopi dengan profil clean.',
    available: true,
    tags: [
      { label: 'Alat Seduh', color: 'bg-slate-100 text-slate-800' },
      { label: 'Dripper', color: 'bg-blue-100 text-blue-800' },
    ],
    price: 'Rp 285.000',
    rating: 4.8,
  },
  {
    id: '7',
    image: '/images/aeropress.jpg',
    title: 'AeroPress Coffee Maker',
    origin: 'USA',
    description: 'Alat seduh serbaguna, ringan, dan travel-friendly. Bisa menghasilkan profil espresso-style atau filter coffee.',
    available: true,
    tags: [
      { label: 'Alat Seduh', color: 'bg-slate-100 text-slate-800' },
      { label: 'Manual Press', color: 'bg-purple-100 text-purple-800' },
    ],
    price: 'Rp 550.000',
    rating: 4.9,
  },
  {
    id: '8',
    image: '/images/timemore-c2.jpg',
    title: 'Timemore Chestnut C2 Grinder',
    origin: 'China',
    description: 'Hand grinder manual terbaik untuk pemula dengan mata pisau stainless steel yang presisi dan hasil gilingan konsisten.',
    available: false,
    tags: [
      { label: 'Alat Seduh', color: 'bg-slate-100 text-slate-800' },
      { label: 'Grinder', color: 'bg-zinc-100 text-zinc-800' },
    ],
    price: 'Rp 750.000',
    rating: 4.7,
  },
]
