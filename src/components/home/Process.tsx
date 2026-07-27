import { ClipboardCheck, Ruler, Truck } from 'lucide-react';

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Consultation & Selection',
    description:
      'Discuss your project requirements with our team. Browse our stone collection and select the perfect materials for your vision.',
  },
  {
    icon: Ruler,
    title: 'Fabrication & Preparation',
    description:
      'Our skilled craftsmen precisely cut, finish, and prepare your selected materials using state-of-the-art equipment.',
  },
  {
    icon: Truck,
    title: 'Delivery & Installation',
    description:
      'We carefully transport and install your stone materials with professional precision, ensuring a flawless finish.',
  },
];

export default function Process() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-3">
            How It Works
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Simple Process
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            From selection to installation, we make it easy to bring premium stone
            into your project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden md:block absolute top-12 left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] h-0.5 bg-gray-200"
            aria-hidden="true"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative text-center">
                {/* Number */}
                <div className="w-24 h-24 rounded-full bg-deep-red/5 border-2 border-deep-red/20 flex items-center justify-center mx-auto mb-6 relative z-10 bg-white">
                  <Icon size={32} className="text-deep-red" />
                </div>
                {/* Step number badge */}
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-deep-red text-white text-sm font-bold -mt-12 mb-4 relative z-20 mx-auto">
                  {index + 1}
                </span>
                <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
