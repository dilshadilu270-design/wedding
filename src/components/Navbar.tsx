import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Stories', href: '#stories' },
  { label: 'Packages', href: '#packages' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#181512]/10 bg-[#FAF8F4]/95 text-[#181512] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#181512]/55 to-transparent text-[#FFFDF9]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand logo & wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            <BrandLogo />
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-normal tracking-wide transition-colors"
              >
                <span>{link.label}</span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                    scrolled ? 'bg-[#8C6A28]' : 'bg-[#FFFDF9]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('#booking')}
              className={`hidden whitespace-nowrap shrink-0 cursor-pointer border px-5 py-2.5 text-xs font-medium tracking-[0.12em] transition-all duration-200 sm:inline-flex ${
                scrolled
                  ? 'border-[#181512] bg-[#181512] text-[#FAF8F4] hover:bg-[#8C6A28] hover:border-[#8C6A28]'
                  : 'border-[#FFFDF9]/80 bg-[#FFFDF9]/10 text-[#FFFDF9] backdrop-blur-sm hover:bg-[#FFFDF9] hover:text-[#181512]'
              }`}
            >
              Book Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 border-b border-[#181512]/10 bg-[#FAF8F4] px-6 py-8 text-[#181512] shadow-lg md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-serif text-2xl tracking-wide text-[#181512] transition-colors hover:text-[#8C6A28]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('#booking')}
                className="mt-2 w-full cursor-pointer bg-[#181512] px-6 py-3.5 text-center text-xs font-medium tracking-[0.16em] text-[#FAF8F4] transition-colors hover:bg-[#8C6A28]"
              >
                Book Consultation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
