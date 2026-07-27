export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  bgColor: string;
  span?: 'tall' | 'wide' | 'large';
}

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'stone', label: 'Stone Close-ups' },
  { id: 'materials', label: 'Material Textures' },
  { id: 'products', label: 'Products' },
  { id: 'installations', label: 'Installations' },
];

export const galleryItems: GalleryItem[] = [
  // Stone Close-ups
  {
    id: 'granite-closeup',
    title: 'Granite Texture',
    description: 'Close-up of premium granite surface showing natural crystalline patterns.',
    category: 'stone',
    image: '/images/gallery/granite-closeup.jpg',
    bgColor: '#4a4a4a',
    span: 'tall',
  },
  {
    id: 'marble-veining',
    title: 'Marble Veining',
    description: 'Elegant marble veining patterns in classic white and gray.',
    category: 'stone',
    image: '/images/gallery/marble-veining.jpg',
    bgColor: '#d4d0c8',
  },
  {
    id: 'slate-texture',
    title: 'Slate Surface',
    description: 'Natural cleft slate surface with rich charcoal tones.',
    category: 'stone',
    image: '/images/gallery/slate-texture.jpg',
    bgColor: '#3a3a3a',
    span: 'wide',
  },
  {
    id: 'quartz-sparkle',
    title: 'Quartz Sparkle',
    description: 'Engineered quartz with subtle sparkle finish.',
    category: 'stone',
    image: '/images/gallery/quartz-sparkle.jpg',
    bgColor: '#e8e4dc',
  },

  // Material Textures
  {
    id: 'polished-finish',
    title: 'Polished Finish',
    description: 'High-gloss polished surface with mirror-like reflection.',
    category: 'materials',
    image: '/images/gallery/polished-finish.jpg',
    bgColor: '#2a2a2a',
    span: 'large',
  },
  {
    id: 'honed-finish',
    title: 'Honed Finish',
    description: 'Matte honed surface with smooth, low-sheen appearance.',
    category: 'materials',
    image: '/images/gallery/honed-finish.jpg',
    bgColor: '#8a8078',
  },
  {
    id: 'leathered-finish',
    title: 'Leathered Finish',
    description: 'Textured leathered finish with rich tactile quality.',
    category: 'materials',
    image: '/images/gallery/leathered-finish.jpg',
    bgColor: '#5a4a3a',
    span: 'tall',
  },
  {
    id: 'flamed-finish',
    title: 'Flamed Finish',
    description: 'Rough flamed texture ideal for outdoor applications.',
    category: 'materials',
    image: '/images/gallery/flamed-finish.jpg',
    bgColor: '#6a5a4a',
  },
  {
    id: 'sintered-pattern',
    title: 'Sintered Stone Pattern',
    description: 'Ultra-compact sintered stone with sophisticated pattern.',
    category: 'materials',
    image: '/images/gallery/sintered-pattern.jpg',
    bgColor: '#c8c0b8',
  },

  // Products
  {
    id: 'granite-slabs',
    title: 'Granite Slabs',
    description: 'Premium granite slabs available in various colors and patterns.',
    category: 'products',
    image: '/images/gallery/granite-slabs.jpg',
    bgColor: '#3a3a3a',
    span: 'wide',
  },
  {
    id: 'marble-slabs',
    title: 'Marble Slabs',
    description: 'Luxurious marble slabs with distinctive veining.',
    category: 'products',
    image: '/images/gallery/marble-slabs.jpg',
    bgColor: '#e0d8d0',
  },
  {
    id: 'pebbles-assorted',
    title: 'Decorative Pebbles',
    description: 'Assorted natural pebbles for landscaping and garden features.',
    category: 'products',
    image: '/images/gallery/pebbles-assorted.jpg',
    bgColor: '#9a9288',
  },
  {
    id: 'concrete-pavers',
    title: 'Concrete Pavers',
    description: 'High-quality concrete pavers for driveways and walkways.',
    category: 'products',
    image: '/images/gallery/concrete-pavers.jpg',
    bgColor: '#7a7268',
    span: 'tall',
  },
  {
    id: 'solid-surface-slab',
    title: 'Solid Surface Sheets',
    description: 'Versatile solid surface material in pristine white.',
    category: 'products',
    image: '/images/gallery/solid-surface-slab.jpg',
    bgColor: '#f0ece4',
  },
  {
    id: 'natural-stone-variety',
    title: 'Natural Stone Selection',
    description: 'Curated selection of natural stone varieties.',
    category: 'products',
    image: '/images/gallery/natural-stone-variety.jpg',
    bgColor: '#5a5248',
  },

  // Installations
  {
    id: 'kitchen-countertop',
    title: 'Kitchen Countertop',
    description: 'Completed granite kitchen countertop installation with waterfall edge.',
    category: 'installations',
    image: '/images/gallery/kitchen-countertop.jpg',
    bgColor: '#4a4238',
    span: 'large',
  },
  {
    id: 'bathroom-vanity',
    title: 'Bathroom Vanity',
    description: 'Marble bathroom vanity with integrated sink top.',
    category: 'installations',
    image: '/images/gallery/bathroom-vanity.jpg',
    bgColor: '#d8d0c8',
    span: 'tall',
  },
  {
    id: 'flooring-installation',
    title: 'Stone Flooring',
    description: 'Elegant marble flooring installation in a residential lobby.',
    category: 'installations',
    image: '/images/gallery/flooring-installation.jpg',
    bgColor: '#c8c0b0',
  },
  {
    id: 'wall-cladding',
    title: 'Wall Cladding',
    description: 'Natural stone wall cladding for interior feature wall.',
    category: 'installations',
    image: '/images/gallery/wall-cladding.jpg',
    bgColor: '#8a8278',
    span: 'wide',
  },
  {
    id: 'outdoor-kitchen',
    title: 'Outdoor Kitchen',
    description: 'Weather-resistant sintered stone outdoor kitchen countertop.',
    category: 'installations',
    image: '/images/gallery/outdoor-kitchen.jpg',
    bgColor: '#6a6258',
  },
  {
    id: 'commercial-reception',
    title: 'Commercial Reception',
    description: 'Granite reception desk and feature wall in corporate office.',
    category: 'installations',
    image: '/images/gallery/commercial-reception.jpg',
    bgColor: '#3a3428',
    span: 'tall',
  },
  {
    id: 'fireplace-surround',
    title: 'Fireplace Surround',
    description: 'Marble fireplace surround with classic design.',
    category: 'installations',
    image: '/images/gallery/fireplace-surround.jpg',
    bgColor: '#b8b0a0',
  },
];
