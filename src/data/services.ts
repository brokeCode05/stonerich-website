export interface Service {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  faq: { question: string; answer: string }[];
  image: string;
  href: string;
  order: number;
}

export const services: Service[] = [
  {
    id: 'stone-supply',
    name: 'Stone Supply',
    shortDescription: 'Premium natural and engineered stone materials for every project.',
    description:
      'We supply a comprehensive range of natural and engineered stone materials sourced from trusted quarries and manufacturers. Whether you need granite for a kitchen renovation, marble for a luxury lobby, or quartz for a commercial space, our extensive inventory ensures you find the perfect material. Our team provides expert guidance on material selection, ensuring the right stone for your specific application, budget, and design vision.',
    image: '/images/services/stone-supply.jpg',
    href: '/services/stone-supply',
    order: 1,
    benefits: [
      'Extensive inventory of premium stone materials',
      'Expert guidance on material selection',
      'Competitive pricing for all project sizes',
      'Reliable delivery to your project site',
      'Samples available for evaluation',
    ],
    process: [
      {
        step: 1,
        title: 'Consultation',
        description:
          'Discuss your project requirements, design preferences, and budget with our stone specialists.',
      },
      {
        step: 2,
        title: 'Material Selection',
        description:
          'Browse our inventory and select from a wide range of natural and engineered stone materials.',
      },
      {
        step: 3,
        title: 'Quotation & Ordering',
        description:
          'Receive a detailed quotation and place your order with confirmed lead times.',
      },
      {
        step: 4,
        title: 'Delivery',
        description:
          'We coordinate delivery to your project site with proper handling and packaging.',
      },
    ],
    faq: [
      {
        question: 'What types of stone do you supply?',
        answer:
          'We supply granite, marble, quartz, solid surface, sintered stone, natural stone, slate, pebbles, and concrete pavers.',
      },
      {
        question: 'Can I request samples?',
        answer:
          'Yes, samples are available for evaluation. Contact our team to arrange sample viewing or delivery.',
      },
    ],
  },
  {
    id: 'stone-fabrication',
    name: 'Stone Fabrication',
    shortDescription:
      'Precision stone cutting, shaping, and finishing for custom installations.',
    description:
      'Our stone fabrication services combine skilled craftsmanship with modern technology to transform raw stone into precision-cut components ready for installation. From custom countertops and vanity tops to complex architectural features, our fabrication team handles every detail with care. We work with all stone types and can accommodate custom edge profiles, cutouts, and special requirements.',
    image: '/images/services/stone-fabrication.jpg',
    href: '/services/stone-fabrication',
    order: 2,
    benefits: [
      'Precision CNC cutting and shaping',
      'Custom edge profiles and finishes',
      'Expert craftsmanship for complex designs',
      'Quality control at every stage',
      'Fast turnaround times',
    ],
    process: [
      {
        step: 1,
        title: 'Design Review',
        description:
          'We review your design specifications, templates, and measurements.',
      },
      {
        step: 2,
        title: 'Material Preparation',
        description:
          'Selected stone slabs are inspected and prepared for fabrication.',
      },
      {
        step: 3,
        title: 'Cutting & Shaping',
        description:
          'Precision cutting using advanced CNC equipment for accurate dimensions.',
      },
      {
        step: 4,
        title: 'Finishing & Quality Check',
        description:
          'Edges are polished, surfaces finished, and final quality inspection performed.',
      },
    ],
    faq: [
      {
        question: 'What finishes do you offer for fabricated stone?',
        answer:
          'We offer polished, honed, flamed, leathered, brushed, and matte finishes depending on the stone type.',
      },
      {
        question: 'Can you fabricate custom shapes and designs?',
        answer:
          'Yes, we handle custom designs including curved edges, custom cutouts, and complex architectural features.',
      },
    ],
  },
  {
    id: 'granite-installation',
    name: 'Granite Installation',
    shortDescription:
      'Professional installation services for granite and other stone surfaces.',
    description:
      'Our experienced installation team ensures your stone surfaces are installed correctly, securely, and beautifully. From kitchen countertops and bathroom vanities to flooring and wall cladding, we handle installations of all scales. Every installation is performed by trained professionals who understand the specific requirements of working with natural and engineered stone.',
    image: '/images/services/granite-installation.jpg',
    href: '/services/granite-installation',
    order: 3,
    benefits: [
      'Experienced and trained installation crews',
      'Proper handling and safety protocols',
      'Seamless seams and precise fit',
      'Post-installation cleanup and care instructions',
      'Warranty on installation workmanship',
    ],
    process: [
      {
        step: 1,
        title: 'Site Assessment',
        description:
          'Our team visits your site to take precise measurements and assess the installation area.',
      },
      {
        step: 2,
        title: 'Preparation',
        description:
          'The installation area is prepared, including subfloor checks or cabinet leveling.',
      },
      {
        step: 3,
        title: 'Installation',
        description:
          'Stone components are carefully installed, secured, and sealed.',
      },
      {
        step: 4,
        title: 'Final Inspection',
        description:
          'We perform a thorough inspection and provide care and maintenance guidance.',
      },
    ],
    faq: [
      {
        question: 'How long does granite installation take?',
        answer:
          'Typical countertop installation takes 1-3 days depending on the project size and complexity.',
      },
      {
        question: 'Do you provide after-installation support?',
        answer:
          'Yes, we provide care instructions and ongoing support to maintain your stone surfaces.',
      },
    ],
  },
  {
    id: 'construction-supply',
    name: 'Construction Supply',
    shortDescription:
      'Quality construction materials and supplies for builders and contractors.',
    description:
      'Beyond stone, Stonerich supplies a wide range of construction materials essential for building projects. From concrete products and aggregates to adhesives and sealants, we provide contractors and builders with the supplies they need to complete projects efficiently. Our construction supply division supports both residential and commercial construction with reliable products and competitive pricing.',
    image: '/images/services/construction-supply.jpg',
    href: '/services/construction-supply',
    order: 4,
    benefits: [
      'Comprehensive range of construction materials',
      'Bulk pricing for contractors and builders',
      'Consistent product quality and availability',
      'Timely delivery schedules',
      'Expert product recommendations',
    ],
    process: [
      {
        step: 1,
        title: 'Material Takeoff',
        description:
          'Review your project requirements and prepare a complete material list.',
      },
      {
        step: 2,
        title: 'Quotation',
        description:
          'Provide competitive pricing with bulk discounts for qualified orders.',
      },
      {
        step: 3,
        title: 'Order Processing',
        description:
          'Process your order and coordinate delivery logistics.',
      },
      {
        step: 4,
        title: 'Delivery & Support',
        description:
          'Deliver materials to your site with ongoing support throughout your project.',
      },
    ],
    faq: [
      {
        question: 'Do you offer bulk pricing for contractors?',
        answer:
          'Yes, we offer competitive bulk pricing for contractors and volume orders. Contact us for a customized quotation.',
      },
      {
        question: 'What construction supplies do you carry?',
        answer:
          'Content Required',
      },
    ],
  },
  {
    id: 'residential-projects',
    name: 'Residential Projects',
    shortDescription:
      'Complete stone solutions for homes, from kitchens to outdoor spaces.',
    description:
      'We specialize in transforming residential spaces with premium stone materials. From elegant kitchen countertops and bathroom vanities to stunning fireplace surrounds and outdoor living areas, our residential project team works closely with homeowners, architects, and interior designers to bring your vision to life. Every residential project receives personalized attention and meticulous craftsmanship.',
    image: '/images/services/residential-projects.jpg',
    href: '/services/residential-projects',
    order: 5,
    benefits: [
      'Personalized design consultation',
      'Wide material selection for every budget',
      'Professional installation with minimal disruption',
      'Attention to detail and craftsmanship',
      'Post-project support and care guidance',
    ],
    process: [
      {
        step: 1,
        title: 'Home Consultation',
        description:
          'We visit your home to discuss your vision, take measurements, and provide expert recommendations.',
      },
      {
        step: 2,
        title: 'Design & Material Selection',
        description:
          'Choose from our extensive range of materials and finalize your design preferences.',
      },
      {
        step: 3,
        title: 'Fabrication & Installation',
        description:
          'Your stone is precision-fabricated and professionally installed.',
      },
      {
        step: 4,
        title: 'Completion & Care',
        description:
          'Final walkthrough, cleanup, and guidance on maintaining your new stone surfaces.',
      },
    ],
    faq: [
      {
        question: 'Do you work with interior designers?',
        answer:
          'Yes, we collaborate with interior designers and architects to ensure seamless project execution.',
      },
      {
        question: 'What residential areas do you serve?',
        answer:
          'We primarily serve Rodriguez (Montalban), Rizal and nearby areas. Contact us to discuss your location.',
      },
    ],
  },
  {
    id: 'commercial-projects',
    name: 'Commercial Projects',
    shortDescription:
      'Large-scale stone supply and installation for commercial developments.',
    description:
      'Our commercial project division delivers stone solutions for businesses, institutions, and developers. We have the capacity and expertise to handle large-scale projects including office buildings, hotels, restaurants, retail spaces, and institutional facilities. From material sourcing to installation, we provide end-to-end service for commercial clients, ensuring projects are completed on time and within budget.',
    image: '/images/services/commercial-projects.jpg',
    href: '/services/commercial-projects',
    order: 6,
    benefits: [
      'Large project capacity and resources',
      'Competitive commercial pricing',
      'Project management and coordination',
      'Timely delivery and installation scheduling',
      'Consistent quality across volume orders',
    ],
    process: [
      {
        step: 1,
        title: 'Project Assessment',
        description:
          'Evaluate project scope, timeline, and material requirements.',
      },
      {
        step: 2,
        title: 'Proposal & Contracting',
        description:
          'Provide detailed proposals with pricing, timeline, and terms.',
      },
      {
        step: 3,
        title: 'Supply & Installation',
        description:
          'Coordinate material supply and installation according to project schedule.',
      },
      {
        step: 4,
        title: 'Project Closeout',
        description:
          'Final inspection, punch list completion, and project handover.',
      },
    ],
    faq: [
      {
        question: 'What size commercial projects do you handle?',
        answer:
          'We handle projects of all sizes, from small commercial renovations to large-scale developments.',
      },
      {
        question: 'Do you provide project management for commercial projects?',
        answer:
          'Yes, we assign dedicated project managers for commercial projects to ensure smooth coordination and execution.',
      },
    ],
  },
  {
    id: 'wholesale-supply',
    name: 'Wholesale Supply',
    shortDescription:
      'Bulk stone and construction materials at wholesale prices for businesses.',
    description:
      'Our wholesale supply program offers competitive pricing on bulk orders of stone and construction materials for businesses, contractors, and resellers. We maintain a robust inventory to fulfill large orders with consistent quality and timely delivery. As a wholesale partner, you benefit from preferred pricing, priority allocation, and dedicated account management.',
    image: '/images/services/wholesale-supply.jpg',
    href: '/services/wholesale-supply',
    order: 7,
    benefits: [
      'Competitive wholesale pricing',
      'Priority inventory allocation',
      'Dedicated account management',
      'Flexible delivery scheduling',
      'Volume order discounts',
    ],
    process: [
      {
        step: 1,
        title: 'Account Setup',
        description:
          'Register as a wholesale partner and set up your account.',
      },
      {
        step: 2,
        title: 'Price Agreement',
        description:
          'Agree on pricing terms based on volume and commitment.',
      },
      {
        step: 3,
        title: 'Order Placement',
        description:
          'Place orders through your dedicated account manager.',
      },
      {
        step: 4,
        title: 'Fulfillment & Support',
        description:
          'Orders are fulfilled with priority processing and ongoing support.',
      },
    ],
    faq: [
      {
        question: 'How do I become a wholesale partner?',
        answer:
          'Contact our team to discuss your requirements and set up a wholesale account.',
      },
      {
        question: 'What is the minimum order quantity for wholesale pricing?',
        answer:
          'Content Required',
      },
    ],
  },
  {
    id: 'retail-supply',
    name: 'Retail Supply',
    shortDescription:
      'Stone and construction materials available for individual homeowners and small projects.',
    description:
      'Stonerich welcomes individual homeowners, DIY enthusiasts, and small project owners. Our retail supply service provides access to professional-grade stone and construction materials without requiring bulk quantities. Visit our location to browse available materials, get expert advice, and purchase what you need for your project. We also offer cutting and fabrication services for retail customers.',
    image: '/images/services/retail-supply.jpg',
    href: '/services/retail-supply',
    order: 8,
    benefits: [
      'No minimum order requirements',
      'Professional-grade materials for any project size',
      'Expert advice and guidance',
      'On-site material viewing and selection',
      'Cutting and fabrication services available',
    ],
    process: [
      {
        step: 1,
        title: 'Visit or Inquire',
        description:
          'Visit our location or contact us to discuss your material needs.',
      },
      {
        step: 2,
        title: 'Material Selection',
        description:
          'Browse our available materials and select what fits your project.',
      },
      {
        step: 3,
        title: 'Purchase & Pickup',
        description:
          'Purchase your materials with convenient pickup options.',
      },
      {
        step: 4,
        title: 'After-Sales Support',
        description:
          'Get guidance on installation, care, and maintenance for your materials.',
      },
    ],
    faq: [
      {
        question: 'Can I visit your location to see materials in person?',
        answer:
          'Yes, we welcome walk-in customers. Visit us at Blk 1 Lot 29 Phase 9, Eastwood Residences, San Isidro, Rodriguez (Montalban), Rizal.',
      },
      {
        question: 'Do you offer cutting services for retail customers?',
        answer:
          'Yes, we offer cutting and basic fabrication services for retail customers. Contact us for details.',
      },
    ],
  },
];

export const servicesList = services.map((s) => ({
  id: s.id,
  name: s.name,
  href: `/services/${s.id}`,
}));
