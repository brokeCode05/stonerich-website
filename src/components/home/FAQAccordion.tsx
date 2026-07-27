'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';

const faqs = [
  {
    question: 'What types of stone do you offer?',
    answer:
      'We offer a comprehensive range of natural and engineered stone products including granite, marble, quartz, solid surface, sintered stone, natural stone, slate, pebbles, and concrete pavers. Each category features various colors, finishes, and thickness options.',
  },
  {
    question: 'Do you provide fabrication services?',
    answer:
      'Yes, we offer professional stone fabrication services. Our team can cut, edge, and finish stone materials to your exact specifications using precision equipment.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We are based in Rodriguez (Montalban), Rizal, and serve clients throughout Metro Manila, Rizal province, and surrounding areas in the Philippines. Contact us to discuss delivery options for your location.',
  },
  {
    question: 'Do you offer both wholesale and retail?',
    answer:
      'Yes, we cater to both wholesale and retail clients. Whether you need materials for a large commercial development or a small residential renovation, we can accommodate your requirements.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'You can request a quotation by filling out our online form, calling us directly, or visiting our location. We will review your requirements and provide a detailed quotation promptly.',
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-light-gray">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-3">
              FAQ
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Have questions? We have answers. If you don&apos;t find what you&apos;re
              looking for, feel free to contact us directly.
            </p>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>

          {/* Right - Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-md border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-gray-50"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-body text-sm font-medium text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
