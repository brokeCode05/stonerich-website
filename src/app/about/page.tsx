import { MapPin, Phone, Building2, Warehouse, HelpCircle } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import GoogleMap from '@/components/ui/GoogleMap';
import { COMPANY } from '@/lib/constants';

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Stonerich"
        description="Your trusted partner for premium stone materials and construction supply in Rodriguez, Rizal."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
      />

      {/* Company Overview */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold text-deep-red uppercase tracking-wider mb-3">
                Who We Are
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {COMPANY.name}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Stonerich Granite Construction and Supply is a reliable provider of premium
                natural and engineered stone materials, serving homeowners, contractors,
                architects, and businesses in Rodriguez (Montalban), Rizal and surrounding
                areas.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We specialize in the supply, fabrication, and installation of a wide range
                of stone products — from granite and marble to quartz, sintered stone, and
                concrete pavers. Whether you need materials for a residential renovation or
                a large commercial development, our team is committed to delivering quality
                products and reliable service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/products" variant="primary">
                  Browse Our Products
                </Button>
                <Button href="/contact" variant="secondary">
                  Contact Us
                </Button>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="rounded-md bg-gray-100 aspect-[4/3] overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/images/about/company.jpg)',
                  backgroundColor: '#f0f0f0',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Core Values */}
      <Section variant="light">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-deep-red uppercase tracking-wider mb-3">
            Our Foundation
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">
            Mission, Vision &amp; Values
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Content Required — This section will be updated when the company provides
            their official mission, vision, and core values.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mission */}
          <div className="bg-white rounded-md p-8 text-center border border-gray-100">
            <div className="w-14 h-14 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-5">
              <Building2 size={24} className="text-deep-red" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
              Our Mission
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Content Required
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-md p-8 text-center border border-gray-100">
            <div className="w-14 h-14 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-5">
              <HelpCircle size={24} className="text-deep-red" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
              Our Vision
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Content Required
            </p>
          </div>

          {/* Values */}
          <div className="bg-white rounded-md p-8 text-center border border-gray-100">
            <div className="w-14 h-14 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-5">
              <Building2 size={24} className="text-deep-red" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
              Core Values
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Content Required
            </p>
          </div>
        </div>
      </Section>

      {/* What We Do */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold text-deep-red uppercase tracking-wider mb-3">
              What We Do
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">
              Our Services at a Glance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Supply */}
            <div className="group p-6 rounded-md border border-gray-100 hover:border-deep-red/20 hover:shadow-sm transition-all">
              <div className="w-10 h-10 rounded-full bg-deep-red/10 flex items-center justify-center mb-4 group-hover:bg-deep-red group-hover:text-white transition-all">
                <Building2 size={18} className="text-deep-red group-hover:text-white transition-all" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Stone Supply
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Comprehensive range of natural and engineered stone materials including
                granite, marble, quartz, slate, and more for every project size.
              </p>
            </div>

            {/* Fabrication */}
            <div className="group p-6 rounded-md border border-gray-100 hover:border-deep-red/20 hover:shadow-sm transition-all">
              <div className="w-10 h-10 rounded-full bg-deep-red/10 flex items-center justify-center mb-4 group-hover:bg-deep-red group-hover:text-white transition-all">
                <Building2 size={18} className="text-deep-red group-hover:text-white transition-all" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Stone Fabrication
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Precision cutting, shaping, and finishing using modern CNC equipment.
                Custom edge profiles, cutouts, and complex designs handled with care.
              </p>
            </div>

            {/* Installation */}
            <div className="group p-6 rounded-md border border-gray-100 hover:border-deep-red/20 hover:shadow-sm transition-all">
              <div className="w-10 h-10 rounded-full bg-deep-red/10 flex items-center justify-center mb-4 group-hover:bg-deep-red group-hover:text-white transition-all">
                <Building2 size={18} className="text-deep-red group-hover:text-white transition-all" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Professional Installation
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Experienced installation team for countertops, flooring, wall cladding,
                and more. Proper handling and precision fit for every project.
              </p>
            </div>

            {/* Construction Supply */}
            <div className="group p-6 rounded-md border border-gray-100 hover:border-deep-red/20 hover:shadow-sm transition-all">
              <div className="w-10 h-10 rounded-full bg-deep-red/10 flex items-center justify-center mb-4 group-hover:bg-deep-red group-hover:text-white transition-all">
                <Building2 size={18} className="text-deep-red group-hover:text-white transition-all" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Construction Supply
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Quality construction materials for builders and contractors. Competitive
                bulk pricing and reliable delivery schedules.
              </p>
            </div>

            {/* Wholesale */}
            <div className="group p-6 rounded-md border border-gray-100 hover:border-deep-red/20 hover:shadow-sm transition-all">
              <div className="w-10 h-10 rounded-full bg-deep-red/10 flex items-center justify-center mb-4 group-hover:bg-deep-red group-hover:text-white transition-all">
                <Warehouse size={18} className="text-deep-red group-hover:text-white transition-all" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Wholesale Supply
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Bulk stone and construction materials at wholesale prices for businesses,
                contractors, and resellers. Dedicated account management.
              </p>
            </div>

            {/* Retail */}
            <div className="group p-6 rounded-md border border-gray-100 hover:border-deep-red/20 hover:shadow-sm transition-all">
              <div className="w-10 h-10 rounded-full bg-deep-red/10 flex items-center justify-center mb-4 group-hover:bg-deep-red group-hover:text-white transition-all">
                <Building2 size={18} className="text-deep-red group-hover:text-white transition-all" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Retail Supply
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Professional-grade materials available for individual homeowners and
                small projects with no minimum order requirements.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button href="/services" variant="secondary">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Business Location */}
      <Section variant="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block text-xs font-semibold text-deep-red uppercase tracking-wider mb-3">
              Visit Us
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              Our Location
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-sm font-medium text-gray-900">Address</span>
                  <p className="text-sm text-gray-600 leading-relaxed mt-0.5">
                    {COMPANY.address.street}, {COMPANY.address.village}
                    <br />
                    {COMPANY.address.barangay}, {COMPANY.address.city}
                    <br />
                    Philippines {COMPANY.address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="text-deep-red mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-sm font-medium text-gray-900">Contact</span>
                  <p className="text-sm text-gray-600 mt-0.5">
                    {COMPANY.phone.mobile[0]} / {COMPANY.phone.mobile[1]}
                  </p>
                  <p className="text-xs text-gray-400">Tel: {COMPANY.phone.tel}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button href="/contact" variant="primary">
                Get Directions
              </Button>
            </div>
          </div>

          {/* Google Map */}
          <div className="rounded-md overflow-hidden aspect-[16/10]">
            <GoogleMap className="w-full h-full" />
          </div>
        </div>
      </Section>

      {/* Wholesale & Retail Info */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Wholesale */}
            <div className="rounded-md border border-gray-100 p-8">
              <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center mb-4">
                <Warehouse size={22} className="text-deep-red" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
                Wholesale
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                We supply stone and construction materials in bulk for contractors,
                developers, and businesses. Our wholesale program offers competitive
                pricing, priority allocation, and dedicated account management.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">• Competitive bulk pricing</li>
                <li className="flex items-center gap-2">• Priority inventory allocation</li>
                <li className="flex items-center gap-2">• Dedicated account management</li>
                <li className="flex items-center gap-2">• Flexible delivery scheduling</li>
              </ul>
            </div>

            {/* Retail */}
            <div className="rounded-md border border-gray-100 p-8">
              <div className="w-12 h-12 rounded-full bg-deep-red/10 flex items-center justify-center mb-4">
                <Building2 size={22} className="text-deep-red" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
                Retail
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Individual homeowners, DIY enthusiasts, and small project owners are
                welcome. No minimum order required. Visit our location to browse
                materials and get expert advice for your project.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">• No minimum order requirements</li>
                <li className="flex items-center gap-2">• Professional-grade materials</li>
                <li className="flex items-center gap-2">• On-site material viewing</li>
                <li className="flex items-center gap-2">• Cutting and fabrication available</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button href="/contact" variant="secondary">
              Inquire About Wholesale or Retail
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section variant="dark">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Whether you need materials for a residential renovation or a commercial
            development, we are ready to help. Contact us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/request-a-quote" variant="primary">
              Request a Quote
            </Button>
            <Button href="/contact" variant="secondary">
              Get in Touch
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
