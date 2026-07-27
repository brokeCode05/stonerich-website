import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CheckCircle, ArrowRight, ChevronDown } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { services } from '@/data/services';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.id === params.slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: `${service.name} — Stonerich Granite & Construction Supply`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.name} — Stonerich`,
      description: service.shortDescription,
    },
  };
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.id === params.slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader
        title={service.name}
        description={service.shortDescription}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.name, href: `/services/${service.id}` },
        ]}
      />

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">
                Overview
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {service.description}
              </p>

              {/* Image */}
              <div className="rounded-md bg-gray-100 aspect-[16/9] overflow-hidden mb-8">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundColor: '#f0f0f0',
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-md p-6 lg:sticky lg:top-24">
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-4">
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-deep-red flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-gray-200 mt-6 pt-6 space-y-3">
                  <Button href="/request-a-quote" className="w-full justify-center">
                    Request a Quote
                  </Button>
                  <Button href="/contact" variant="secondary" className="w-full justify-center">
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-light-gray">
        <div className="container-main">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold text-deep-red uppercase tracking-wider mb-2">
              Our Process
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900">
              How We Work
            </h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Our streamlined process ensures quality results from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, index) => (
              <div key={step.step} className="relative">
                <div className="bg-white rounded-md p-6 h-full">
                  <div className="w-10 h-10 rounded-full bg-deep-red flex items-center justify-center mb-4">
                    <span className="text-white font-bold text-sm">{step.step}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {/* Connector line */}
                {index < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-3 w-6">
                    <ArrowRight size={20} className="text-deep-red/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-xs font-semibold text-deep-red uppercase tracking-wider mb-2">
                FAQ
              </span>
              <h2 className="font-heading text-3xl font-bold text-gray-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {service.faq.map((item) => (
                <details
                  key={item.question}
                  className="group border border-gray-200 rounded-md overflow-hidden"
                >
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-medium text-gray-900 pr-4">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={16}
                      className="text-gray-400 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-5 pb-4">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section variant="dark">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Contact us today to discuss your {service.name.toLowerCase()} needs.
            Our team is ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/request-a-quote" variant="primary">
              Request a Free Quote
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
