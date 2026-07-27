export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  category: string;
  description: string;
  icon: string;
  items: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    category: 'General',
    description: 'Common questions about Stonerich and our services.',
    icon: 'Building2',
    items: [
      {
        question: 'What is Stonerich Granite Construction and Supply?',
        answer:
          'Stonerich is a trusted supplier and fabricator of premium natural and engineered stone materials. We serve homeowners, contractors, architects, and businesses in Rodriguez (Montalban), Rizal and surrounding areas.',
      },
      {
        question: 'Where are you located?',
        answer:
          'We are located at Blk 1 Lot 29 Phase 9, Eastwood Residences, San Isidro, Rodriguez (Montalban), Rizal, Philippines 1860.',
      },
      {
        question: 'What are your business hours?',
        answer: 'Content Required',
      },
      {
        question: 'Do you serve both residential and commercial clients?',
        answer:
          'Yes, we serve both residential and commercial clients. From small home renovations to large commercial developments, we have the capacity and expertise to handle projects of all sizes.',
      },
      {
        question: 'Do you offer both wholesale and retail?',
        answer:
          'Yes, we cater to both wholesale and retail clients. Whether you need materials for a large development or a small renovation, we can accommodate your requirements.',
      },
    ],
  },
  {
    category: 'Products',
    description: 'Information about our stone and construction materials.',
    icon: 'Package',
    items: [
      {
        question: 'What types of stone do you offer?',
        answer:
          'We offer a comprehensive range of natural and engineered stone products including granite, marble, quartz, solid surface, sintered stone, natural stone, slate, pebbles, and concrete pavers. Each category features various colors, finishes, and thickness options.',
      },
      {
        question: 'Can I request samples before purchasing?',
        answer:
          'Yes, samples are available for evaluation. Contact our team to arrange sample viewing or delivery. We recommend seeing materials in person to ensure they match your expectations.',
      },
      {
        question: 'What finishes are available for stone products?',
        answer:
          'We offer various finishes depending on the stone type, including polished, honed, flamed, leathered, brushed, matte, and textured finishes. Each finish provides a different aesthetic and functional quality.',
      },
      {
        question: 'Do you carry materials for outdoor applications?',
        answer:
          'Yes, we carry materials suitable for outdoor use including granite, slate, pebbles, concrete pavers, and sintered stone. Our team can recommend the best options for your specific outdoor project requirements.',
      },
      {
        question: 'What is the difference between natural and engineered stone?',
        answer:
          'Natural stone (like granite and marble) is quarried from the earth and cut into slabs, offering unique patterns and variations. Engineered stone (like quartz and solid surface) is man-made, combining natural minerals with resins for greater consistency, non-porous surfaces, and easier maintenance.',
      },
    ],
  },
  {
    category: 'Services',
    description: 'Questions about fabrication, installation, and related services.',
    icon: 'Wrench',
    items: [
      {
        question: 'Do you provide stone fabrication services?',
        answer:
          'Yes, we offer professional stone fabrication services. Our team can cut, edge, and finish stone materials to your exact specifications using precision CNC equipment. We handle custom edge profiles, cutouts for sinks and cooktops, and complex designs.',
      },
      {
        question: 'Do you offer professional installation?',
        answer:
          'Yes, our experienced installation team ensures your stone surfaces are installed correctly and securely. From kitchen countertops and bathroom vanities to flooring and wall cladding, we handle installations of all scales.',
      },
      {
        question: 'How long does a typical installation take?',
        answer:
          'Countertop installations typically take 1-3 days depending on project size and complexity. Larger projects like flooring or commercial installations may require more time. We provide a timeline estimate during the quotation process.',
      },
      {
        question: 'Can you help me choose the right material for my project?',
        answer:
          'Absolutely. Our team provides expert guidance on material selection based on your application, budget, design preferences, and performance requirements. We can recommend the best stone type and finish for your specific needs.',
      },
      {
        question: 'Do you offer consultation services?',
        answer:
          'Yes, we offer consultations to discuss your project requirements. Contact us to schedule a consultation with our stone specialists.',
      },
    ],
  },
  {
    category: 'Ordering & Quotation',
    description: 'How to request a quote and place an order.',
    icon: 'FileText',
    items: [
      {
        question: 'How can I request a quotation?',
        answer:
          'You can request a quotation by filling out our online form, calling us directly at 0929-259-2512 or 0968-718-7170, or visiting our location. We will review your requirements and provide a detailed quotation promptly.',
      },
      {
        question: 'What information do I need to provide for a quote?',
        answer:
          'To provide an accurate quote, we need: project type, material preference, estimated area/quantity, project location, and any specific requirements like finishes or edge profiles. The more details you provide, the more accurate your quotation will be.',
      },
      {
        question: 'How quickly can I expect a response to my quote request?',
        answer:
          'We typically respond to quote requests within 24 hours during business days. For urgent inquiries, we recommend calling us directly.',
      },
      {
        question: 'Do you have minimum order requirements?',
        answer:
          'Content Required',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'Content Required',
      },
    ],
  },
  {
    category: 'Delivery',
    description: 'Information about delivery areas, timelines, and costs.',
    icon: 'Truck',
    items: [
      {
        question: 'What areas do you deliver to?',
        answer:
          'We are based in Rodriguez (Montalban), Rizal and serve clients throughout Metro Manila, Rizal province, and surrounding areas. Contact us to discuss delivery options for your specific location.',
      },
      {
        question: 'How long does delivery typically take?',
        answer:
          'Delivery timelines depend on product availability, order size, and your location. Standard delivery typically takes 1-3 business days for in-stock items. Custom fabrication orders may require additional lead time.',
      },
      {
        question: 'Do you charge for delivery?',
        answer:
          'Delivery charges vary based on order size, distance, and delivery requirements. We provide delivery cost details in your quotation. Bulk orders may qualify for free or discounted delivery.',
      },
      {
        question: 'Can I pick up my order from your location?',
        answer:
          'Yes, you are welcome to pick up your order from our location. Visit us at Blk 1 Lot 29 Phase 9, Eastwood Residences, San Isidro, Rodriguez (Montalban), Rizal.',
      },
    ],
  },
  {
    category: 'Maintenance & Care',
    description: 'Tips for maintaining your stone surfaces.',
    icon: 'Shield',
    items: [
      {
        question: 'How do I clean and maintain natural stone surfaces?',
        answer:
          'Clean natural stone surfaces with a mild, pH-neutral cleaner and a soft cloth. Avoid acidic or abrasive cleaners that can damage the surface. Wipe spills promptly and use coasters, trivets, and cutting boards to protect the stone.',
      },
      {
        question: 'Do stone countertops require sealing?',
        answer:
          'Some natural stones, particularly granite and marble, benefit from sealing to protect against stains. Our team can advise on whether sealing is recommended for your chosen material and how often it should be reapplied.',
      },
      {
        question: 'Can hot pans be placed directly on stone surfaces?',
        answer:
          'While many stone types are heat-resistant, we recommend using trivets or hot pads to protect your stone surfaces from thermal shock. Quartz and solid surface materials are more susceptible to heat damage and should always be protected.',
      },
      {
        question: 'How do I repair a chip or crack in my stone surface?',
        answer:
          'Minor chips and cracks can often be repaired by a professional. Contact our team to assess the damage and recommend the best repair approach. Prompt attention to damage can prevent it from worsening.',
      },
    ],
  },
];
