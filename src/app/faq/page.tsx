import { ChevronDown, Building2, Package, Wrench, FileText, Truck, Shield } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { faqCategories } from '@/data/faq';

const categoryIcons: Record<string, typeof Building2> = {
  Building2,
  Package,
  Wrench,
  FileText,
  Truck,
  Shield,
};

export default function FAQPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Find answers to common questions about our products, services, ordering process, and more. If you can't find what you're looking for, please contact us."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'FAQ', href: '/faq' },
        ]}
      />

      {/* Category Navigation */}
      <section className="bg-light-gray border-b border-gray-100">
        <div className="container-main">
          <div className="flex flex-wrap gap-2 py-6">
            {faqCategories.map((cat) => (
              <a
                key={cat.category}
                href={`#category-${cat.category.toLowerCase().replace(/[\s&]+/g, '-')}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-md border border-gray-200 hover:border-deep-red/30 hover:text-deep-red transition-all"
              >
                {cat.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      {faqCategories.map((cat) => {
        const IconComponent = categoryIcons[cat.icon] || Building2;
        const categoryId = `category-${cat.category.toLowerCase().replace(/[\s&]+/g, '-')}`;

        return (
          <section key={cat.category} id={categoryId} className="section-padding bg-white border-b border-gray-100 last:border-b-0">
            <div className="container-main">
              <div className="max-w-3xl mx-auto">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center flex-shrink-0">
                    <IconComponent size={22} className="text-deep-red" />
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-gray-900">
                      {cat.category}
                    </h2>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Accordion */}
                <div className="space-y-2">
                  {cat.items.map((item) => (
                    <details
                      key={item.question}
                      className="group border border-gray-200 rounded-md overflow-hidden transition-colors hover:border-gray-300 [&[open]]:border-deep-red/20"
                    >
                      <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none hover:bg-gray-50 transition-colors">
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
        );
      })}

      {/* CTA */}
      <Section variant="dark">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Our team is ready to help. Reach out to us and we&apos;ll get back to you
            with the answers you need.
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
      </Section>
    </>
  );
}
