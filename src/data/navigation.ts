export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Granite', href: '/products/granite' },
      { label: 'Marble', href: '/products/marble' },
      { label: 'Quartz', href: '/products/quartz' },
      { label: 'Solid Surface', href: '/products/solid-surface' },
      { label: 'Sintered Stone', href: '/products/sintered-stone' },
      { label: 'Natural Stone', href: '/products/natural-stone' },
      { label: 'Slate', href: '/products/slate' },
      { label: 'Pebbles', href: '/products/pebbles' },
      { label: 'Concrete Pavers', href: '/products/concrete-pavers' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Stone Supply', href: '/services/stone-supply' },
      { label: 'Stone Fabrication', href: '/services/stone-fabrication' },
      { label: 'Granite Installation', href: '/services/granite-installation' },
      { label: 'Construction Supply', href: '/services/construction-supply' },
      { label: 'Residential Projects', href: '/services/residential-projects' },
      { label: 'Commercial Projects', href: '/services/commercial-projects' },
      { label: 'Wholesale Supply', href: '/services/wholesale-supply' },
      { label: 'Retail Supply', href: '/services/retail-supply' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];
