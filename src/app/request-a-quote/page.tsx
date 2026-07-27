import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import QuoteForm from '@/components/quote/QuoteForm';
import { COMPANY } from '@/lib/constants';

export default function RequestQuotePage() {
  return (
    <>
      <PageHeader
        title="Request a Quote"
        description="Tell us about your project and we'll provide a detailed quotation. Our team typically responds within 24 hours."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Request a Quote', href: '/request-a-quote' },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">
                Tell Us About Your Project
              </h2>
              <QuoteForm />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-md p-6 sticky top-24">
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-6">
                  Contact Information
                </h3>

                <div className="space-y-5">
                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Call Us</p>
                      <a
                        href={`tel:${COMPANY.phone.mobile[0]}`}
                        className="text-sm text-gray-600 hover:text-deep-red transition-colors block"
                      >
                        {COMPANY.phone.mobile[0]}
                      </a>
                      <a
                        href={`tel:${COMPANY.phone.mobile[1]}`}
                        className="text-sm text-gray-600 hover:text-deep-red transition-colors block"
                      >
                        {COMPANY.phone.mobile[1]}
                      </a>
                      <p className="text-xs text-gray-400 mt-1">Tel: {COMPANY.phone.tel}</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-400">Content Required</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Location</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {COMPANY.address.street}, {COMPANY.address.village}
                        <br />
                        {COMPANY.address.barangay}
                        <br />
                        {COMPANY.address.city}
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Business Hours</p>
                      <p className="text-sm text-gray-400">Content Required</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 mt-6 pt-6">
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Prefer to talk? Call us directly and speak with our team for
                    immediate assistance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
