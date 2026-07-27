import { Shield, Award, Truck } from 'lucide-react';

const pillars = [
  {
    icon: Shield,
    title: 'Premium Quality Materials',
    description:
      'We source only the finest natural and engineered stone materials. Every slab is inspected for quality, consistency, and durability before reaching our clients.',
  },
  {
    icon: Award,
    title: 'Expert Craftsmanship',
    description:
      'Our skilled team combines traditional stone-working techniques with modern fabrication technology to deliver precision results for every project.',
  },
  {
    icon: Truck,
    title: 'Reliable Supply & Delivery',
    description:
      'With a comprehensive inventory and efficient logistics, we ensure your materials arrive on time, every time — whether for a small renovation or large-scale development.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-light-gray">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-3">
            Why Choose Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Built on Trust &amp; Quality
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We are committed to providing exceptional stone products and services
            that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-md p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-md bg-deep-red/10 flex items-center justify-center mb-6">
                  <Icon size={24} className="text-deep-red" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
