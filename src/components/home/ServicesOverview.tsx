import { navigation } from '@/data/navigation';
import { ChevronRight } from 'lucide-react';

export default function ServicesOverview() {
  const services = navigation.find((n) => n.label === 'Services')?.children || [];

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-3">
            Our Services
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Stone Solutions
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            From material supply to professional installation, we provide end-to-end
            services for all your stone and construction needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <a
              key={service.label}
              href={service.href}
              className="group relative overflow-hidden rounded-md bg-gray-50 border border-gray-100 p-6 hover:bg-white hover:border-deep-red/20 hover:shadow-md transition-all duration-300"
            >
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2 group-hover:text-deep-red transition-colors">
                {service.label}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Professional {service.label.toLowerCase()} services for residential
                and commercial projects.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-400 group-hover:text-deep-red group-hover:gap-2 transition-all duration-300">
                Learn More <ChevronRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
