import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        description="From material supply to professional installation, Stonerich offers comprehensive stone services for residential and commercial projects."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <a
                key={service.id}
                href={service.href}
                className="group relative overflow-hidden rounded-md bg-gray-100 aspect-[16/9] block"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundColor: '#f0f0f0',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">
                    Service
                  </span>
                  <h2 className="font-heading text-xl md:text-2xl font-semibold text-white mb-2">
                    {service.name}
                  </h2>
                  <p className="text-sm text-gray-300 line-clamp-2 mb-4 max-w-xl">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-deep-red group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-light-gray">
        <div className="container-main text-center">
          <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-8">
            Contact our team and we&apos;ll help determine the right solution for
            your project. Free consultations available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary">
              Contact Us
            </Button>
            <Button href="/request-a-quote" variant="secondary">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
