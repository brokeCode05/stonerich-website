import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-dark-charcoal overflow-hidden">
      {/* Background image placeholder — replace with actual stone photography */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage: 'url(/images/products/granite/hero.jpg)',
          backgroundColor: '#1E1E1E',
        }}
        aria-hidden="true"
      />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-dark-charcoal/90 via-dark-charcoal/70 to-dark-charcoal/50"
        aria-hidden="true"
      />

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-main relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Overline */}
          <p className="font-body text-sm font-semibold tracking-[0.12em] uppercase text-deep-red mb-6">
            Philippines — Premium Stone Supplier
          </p>

          {/* Headline */}
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 text-balance">
            Premium Stone &amp;<br />
            <span className="text-deep-red">Construction Supply</span>
          </h1>

          {/* Subheadline */}
          <p className="font-body text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl mb-10">
            Your trusted partner for granite, marble, quartz, and construction materials.
            Quality stone fabrication and supply for residential and commercial projects
            across the Philippines.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              href="/request-a-quote"
              size="lg"
              className="gap-2"
            >
              Request a Quote
              <ArrowRight size={18} />
            </Button>
            <a
              href={`tel:${COMPANY.phone.mobile[0]}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold tracking-[0.03em] text-white border-2 border-white/30 rounded-md hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
    </section>
  );
}
