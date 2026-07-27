import { Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { navigation } from '@/data/navigation';

export default function Footer() {
  const products = navigation.find((n) => n.label === 'Products');
  const services = navigation.find((n) => n.label === 'Services');

  return (
    <footer className="bg-dark-charcoal text-white">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              <span className="text-deep-red">S</span>tonerich
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium stone and construction supply. Quality materials for residential and commercial projects.
            </p>
            <div className="space-y-3">
              <a
                href={`tel:${COMPANY.phone.mobile[0]}`}
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-deep-red transition-colors"
              >
                <Phone size={16} className="text-deep-red flex-shrink-0" />
                <span>{COMPANY.phone.mobile[0]}</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={16} className="text-deep-red flex-shrink-0 mt-0.5" />
                <span>{COMPANY.address.full}</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-4 uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-2.5">
              {products?.children?.map((product) => (
                <li key={product.label}>
                  <a
                    href={product.href}
                    className="text-sm text-gray-400 hover:text-deep-red transition-colors"
                  >
                    {product.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services?.children?.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-sm text-gray-400 hover:text-deep-red transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-deep-red transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container-main py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span>Wholesale &amp; Retail</span>
            <span>Philippines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
