'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { COMPANY } from '@/lib/constants';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isOpenRef = useRef(false);

  // Keep ref in sync with state
  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  // Scroll effect — never re-registered
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock — lock html + body for bulletproof scroll prevention
  useEffect(() => {
    const html = document.documentElement;
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      html.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const top = parseFloat(document.body.style.top || '0');
      document.body.style.overflow = '';
      html.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (top) {
        window.scrollTo(0, -top);
      }
    }
    return () => {
      const top = parseFloat(document.body.style.top || '0');
      document.body.style.overflow = '';
      html.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (top) {
        window.scrollTo(0, -top);
      }
    };
  }, [isOpen]);

  // Close on Escape — registered once, always reads fresh isOpen via ref
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpenRef.current) {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Close on resize to desktop — registered once
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpenRef.current) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-main flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 z-50 relative">
          <span className="text-2xl font-heading font-bold text-deep-red">S</span>
          <span className={`font-heading font-semibold text-lg transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            Stonerich
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a
                href={item.href}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  scrolled
                    ? 'text-gray-700 hover:text-deep-red hover:bg-gray-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      activeDropdown === item.label ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </a>

              {/* Dropdown */}
              {item.children && activeDropdown === item.label && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:text-deep-red hover:bg-gray-50 transition-colors"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Phone */}
          <a
            href={`tel:${COMPANY.phone.mobile[0]}`}
            className={`flex items-center gap-2 ml-4 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              scrolled
                ? 'text-gray-700 hover:text-deep-red'
                : 'text-white/90 hover:text-white'
            }`}
          >
            <Phone size={16} />
            <span>{COMPANY.phone.mobile[0]}</span>
          </a>

          {/* CTA */}
          <div className="ml-4">
            <Button href="/request-a-quote" size="sm">
              Request a Quote
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          ref={toggleRef}
          className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-md transition-colors hover:bg-white/10"
          onClick={toggle}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <div className="relative w-5 h-5">
            <span
              className={`absolute left-0 top-[2px] w-5 h-[2px] rounded-full bg-gray-900 transition-all duration-300 ${
                isOpen ? 'translate-y-[9px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[9px] w-5 h-[2px] rounded-full bg-gray-900 transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[16px] w-5 h-[2px] rounded-full bg-gray-900 transition-all duration-300 ${
                isOpen ? '-translate-y-[9px] -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? 'opacity-100 pointer-events-auto visible'
            : 'opacity-0 pointer-events-none invisible'
        }`}
        onClick={close}
        aria-hidden={!isOpen}
      />

      {/* Mobile Menu Panel */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-80 bg-white z-40 shadow-2xl transition-all duration-300 ease-out lg:hidden ${
          isOpen
            ? 'translate-x-0 visible pointer-events-auto'
            : 'translate-x-full invisible pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col h-full pt-[72px]">
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {navigation.map((item, i) => (
              <div
                key={item.label}
                className={`transition-all duration-300 ease-out ${
                  isOpen
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: isOpen ? `${i * 50}ms` : '0ms' }}
              >
                <a
                  href={item.href}
                  className="block px-4 py-3.5 text-base font-medium text-gray-900 rounded-lg hover:bg-gray-50 hover:text-deep-red transition-colors"
                  onClick={close}
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="ml-4 space-y-0.5 pb-1 border-l-2 border-gray-100 pl-4">
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-600 hover:text-deep-red rounded-lg hover:bg-gray-50 transition-colors"
                        onClick={close}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom CTAs */}
          <div className="border-t border-gray-100 px-4 py-5 space-y-3">
            <a
              href={`tel:${COMPANY.phone.mobile[0]}`}
              className="flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium text-gray-900 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Phone size={16} />
              {COMPANY.phone.mobile[0]}
            </a>
            <a
              href="/request-a-quote"
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold tracking-[0.03em] bg-deep-red text-white rounded-md hover:bg-red-800 transition-all duration-300"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
