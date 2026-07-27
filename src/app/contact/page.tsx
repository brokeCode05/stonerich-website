import { Phone, Mail, MapPin, Clock, Building2, Truck } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import ContactForm from '@/components/contact/ContactForm';
import GoogleMap from '@/components/ui/GoogleMap';
import { COMPANY } from '@/lib/constants';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We'd love to hear from you. Whether you need stone materials, fabrication services, or a quotation — our team is ready to assist."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
      />

      {/* Contact Info Strip */}
      <section className="bg-light-gray border-b border-gray-100">
        <div className="container-main">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {/* Call */}
            <div className="bg-white p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-3">
                <Phone size={22} className="text-deep-red" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">
                Call Us
              </h3>
              <a
                href={`tel:${COMPANY.phone.mobile[0]}`}
                className="text-sm text-deep-red hover:text-deep-red/80 transition-colors block"
              >
                {COMPANY.phone.mobile[0]}
              </a>
              <a
                href={`tel:${COMPANY.phone.mobile[1]}`}
                className="text-sm text-deep-red hover:text-deep-red/80 transition-colors block"
              >
                {COMPANY.phone.mobile[1]}
              </a>
              <p className="text-xs text-gray-400 mt-1">Tel: {COMPANY.phone.tel}</p>
            </div>

            {/* Location */}
            <div className="bg-white p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-3">
                <MapPin size={22} className="text-deep-red" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">
                Visit Us
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {COMPANY.address.street}, {COMPANY.address.village}
                <br />
                {COMPANY.address.barangay}, {COMPANY.address.city}
              </p>
            </div>

            {/* Email */}
            <div className="bg-white p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-3">
                <Mail size={22} className="text-deep-red" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">
                Email Us
              </h3>
              <p className="text-sm text-gray-400">Content Required</p>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-3">
                <Clock size={22} className="text-deep-red" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">
                Business Hours
              </h3>
              <p className="text-sm text-gray-400">Content Required</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Map Section */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-sm mb-8">
                Have a question about our products or services? Fill out the form
                below and we&apos;ll get back to you.
              </p>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-md p-6 lg:sticky lg:top-24 space-y-6">
                <h3 className="font-heading text-lg font-semibold text-gray-900">
                  Why Choose Stonerich?
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Building2 size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Premium Materials</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        We source only the finest natural and engineered stone
                        materials for your projects.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Truck size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Reliable Delivery</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Timely delivery across Rodriguez, Rizal and nearby areas.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Quick Response</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        We typically respond to inquiries within 24 hours.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">
                    Need Immediate Assistance?
                  </h4>
                  <p className="text-xs text-gray-500 mb-3">
                    Call us directly for urgent inquiries:
                  </p>
                  <a
                    href={`tel:${COMPANY.phone.mobile[0]}`}
                    className="font-heading text-xl font-bold text-deep-red hover:text-deep-red/80 transition-colors block"
                  >
                    {COMPANY.phone.mobile[0]}
                  </a>
                  <p className="text-xs text-gray-400 mt-1">
                    Lines open during business hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="bg-light-gray">
        <div className="container-main">
          <div className="py-12">
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6 text-center">
              Visit Our Location
            </h2>
            <div className="aspect-[21/9] rounded-md overflow-hidden">
              <GoogleMap className="w-full h-full" />
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">
              {COMPANY.address.full}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
