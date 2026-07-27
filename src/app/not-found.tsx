import { Home, Package, Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import { COMPANY } from '@/lib/constants';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-72px)] flex flex-col items-center justify-center relative bg-dark-charcoal overflow-hidden">
      {/* Subtle texture pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-6 max-w-xl mx-auto">
        {/* Large 404 */}
        <div className="mb-6">
          <span className="font-heading text-[8rem] md:text-[10rem] font-bold text-deep-red/10 select-none">
            404
          </span>
        </div>

        {/* Stone icon */}
        <div className="w-16 h-16 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl font-heading font-bold text-deep-red">S</span>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-2">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <p className="text-gray-500 text-sm mb-10">
          It might have been relocated, renamed, or is temporarily unavailable.
        </p>

        {/* Quick Links */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <Button href="/" variant="primary" size="lg" className="gap-2">
            <Home size={18} />
            Go Home
          </Button>
          <Button href="/products" variant="secondary" size="lg" className="gap-2">
            <Package size={18} />
            Browse Products
          </Button>
        </div>

        {/* Popular Pages */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">
            Popular Pages
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: 'Home', href: '/' },
              { label: 'Products', href: '/products' },
              { label: 'Services', href: '/services' },
              { label: 'Gallery', href: '/gallery' },
              { label: 'FAQ', href: '/faq' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-gray-400 hover:text-deep-red transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="mt-8 pt-6 border-t border-gray-800/50">
          <a
            href={`tel:${COMPANY.phone.mobile[0]}`}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-deep-red transition-colors"
          >
            <Phone size={14} />
            Need help? Call {COMPANY.phone.mobile[0]}
          </a>
        </div>
      </div>
    </div>
  );
}
