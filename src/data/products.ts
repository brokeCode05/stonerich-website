export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  order: number;
  href: string;
  applications?: string[];
  finishes?: string[];
  thickness?: string;
  origin?: string;
  availability?: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: 'granite',
    name: 'Granite',
    description: 'Premium natural stone known for its durability and timeless beauty. Ideal for countertops, flooring, and cladding.',
    image: '/images/products/granite/hero.jpg',
    order: 1,
    href: '/products/granite',
    applications: ['Countertops', 'Flooring', 'Wall Cladding', 'Monuments'],
    finishes: ['Polished', 'Honed', 'Flamed', 'Leathered'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'marble',
    name: 'Marble',
    description: 'Elegant natural stone with distinctive veining patterns. Perfect for luxurious interior applications.',
    image: '/images/products/marble/hero.jpg',
    order: 2,
    href: '/products/marble',
    applications: ['Flooring', 'Countertops', 'Wall Panels', 'Decorative Features'],
    finishes: ['Polished', 'Honed', 'Tumbled'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'quartz',
    name: 'Quartz',
    description: 'Engineered stone combining natural quartz with resins for a non-porous, durable surface.',
    image: '/images/products/quartz/hero.jpg',
    order: 3,
    href: '/products/quartz',
    applications: ['Countertops', 'Vanity Tops', 'Backsplashes', 'Flooring'],
    finishes: ['Polished', 'Matte'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'solid-surface',
    name: 'Solid Surface',
    description: 'Versatile man-made material that offers seamless integration and easy maintenance.',
    image: '/images/products/solid-surface/hero.jpg',
    order: 4,
    href: '/products/solid-surface',
    applications: ['Countertops', 'Sinks', 'Furniture', 'Wall Panels'],
    finishes: ['Matte', 'Gloss', 'Textured'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'sintered-stone',
    name: 'Sintered Stone',
    description: 'Ultra-compact surface created through advanced sintering technology. Highly resistant to heat, scratches, and UV.',
    image: '/images/products/sintered-stone/hero.jpg',
    order: 5,
    href: '/products/sintered-stone',
    applications: ['Kitchen Countertops', 'Facades', 'Flooring', 'Outdoor Kitchen'],
    finishes: ['Matte', 'Polished', 'Textured'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'natural-stone',
    name: 'Natural Stone',
    description: 'A selection of other natural stone varieties for specialized applications.',
    image: '/images/products/natural-stone/hero.jpg',
    order: 6,
    href: '/products/natural-stone',
    applications: ['Flooring', 'Wall Cladding', 'Landscaping', 'Structural'],
    finishes: ['Natural', 'Honed', 'Polished'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'slate',
    name: 'Slate',
    description: 'Durable metamorphic stone with a natural cleft surface. Ideal for roofing, flooring, and exterior applications.',
    image: '/images/products/slate/hero.jpg',
    order: 7,
    href: '/products/slate',
    applications: ['Roofing', 'Flooring', 'Walkways', 'Wall Cladding'],
    finishes: ['Natural Cleft', 'Honed', 'Brushed'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'pebbles',
    name: 'Pebbles',
    description: 'Decorative natural stones perfect for landscaping, garden paths, and ornamental features.',
    image: '/images/products/pebbles/hero.jpg',
    order: 8,
    href: '/products/pebbles',
    applications: ['Gardens', 'Walkways', 'Water Features', 'Decorative Beds'],
    finishes: ['Natural', 'Polished'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
  {
    id: 'concrete-pavers',
    name: 'Concrete Pavers',
    description: 'High-quality concrete paving solutions for driveways, patios, walkways, and commercial areas.',
    image: '/images/products/concrete-pavers/hero.jpg',
    order: 9,
    href: '/products/concrete-pavers',
    applications: ['Driveways', 'Patios', 'Walkways', 'Commercial Areas'],
    finishes: ['Textured', 'Smooth', 'Flagstone'],
    thickness: 'Content Required',
    origin: 'Content Required',
    availability: 'Available',
  },
];

export const productCategoriesList = productCategories.map(c => ({
  id: c.id,
  name: c.name,
  href: `/products/${c.id}`,
}));
