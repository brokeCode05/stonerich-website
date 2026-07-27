import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import Button from '@/components/ui/Button';

export default function CTABanner() {
  return (
    <section className="relative py-24 bg-dark-charcoal overflow-hidden">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
            Get in touch with us today for a free consultation and quotation.
            Let&apos;s bring your vision to life with premium stone materials.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="/request-a-quote"
              size="lg"
              className="gap-2"
            >
              Request a Free Quote
              <ArrowRight size={18} />
            </Button>
            <a
              href={`tel:${COMPANY.phone.mobile[0]}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold tracking-[0.03em] text-white border-2 border-white/30 rounded-md hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Call {COMPANY.phone.mobile[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
