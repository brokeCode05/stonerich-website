'use client';

import { useEffect, useState } from 'react';
import { Phone, MessageCircle, ChevronUp } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

const formatWhatsApp = (phone: string): string => {
  // Convert "0929-259-2512" to "639292592512"
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) return '63' + digits.slice(1);
  return digits;
};

const whatsappNumber = formatWhatsApp(COMPANY.phone.mobile[0]);
const waMessage = encodeURIComponent(
  'Hi Stonerich! I would like to inquire about your products and services.'
);

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-gray-800 text-white shadow-lg flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:-translate-y-0.5"
          aria-label="Back to top"
        >
          <ChevronUp size={18} />
        </button>
      )}

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${waMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:bg-[#20bd5a] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} />
      </a>

      {/* Call Now */}
      <a
        href={`tel:${COMPANY.phone.mobile[0]}`}
        className="w-14 h-14 rounded-full bg-deep-red text-white shadow-lg flex items-center justify-center hover:bg-red-800 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
        aria-label="Call us now"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}
