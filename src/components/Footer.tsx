import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Wedding Gallery', href: '#gallery' },
  { label: 'Love Stories', href: '#stories' },
  { label: 'Wedding Packages', href: '#packages' },
  { label: 'Book Consultation', href: '#booking' },
];

export const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181512] py-16 text-[#FAF8F4] sm:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#FAF8F4]/15 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#hero');
              }}
              className="inline-block text-[#FFFDF9] transition-opacity hover:opacity-85"
            >
              <BrandLogo markClassName="h-10 w-10" textClassName="text-2xl" />
            </a>
            <p className="mt-2 text-xs tracking-[0.2em] text-[#C5A059]">
              LUXURY WEDDINGS &amp; CELEBRATION ATELIER
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF8F4]/75">
              Designing bespoke weddings, architectural floral installations, and multi-day
              destination celebrations across Europe and North America.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ever After on Instagram"
                className="flex h-10 w-10 items-center justify-center border border-[#FAF8F4]/20 text-[#FAF8F4] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ever After on Facebook"
                className="flex h-10 w-10 items-center justify-center border border-[#FAF8F4]/20 text-[#FAF8F4] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ever After on Pinterest"
                className="flex h-10 w-10 items-center justify-center border border-[#FAF8F4]/20 font-serif text-sm font-semibold text-[#FAF8F4] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                P
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C5A059]">Navigation</p>
            <ul className="mt-5 space-y-3 text-sm text-[#FAF8F4]/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="transition-colors hover:text-[#C5A059]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C5A059]">
              Contact &amp; Ateliers
            </p>
            <ul className="mt-5 space-y-4 text-sm text-[#FAF8F4]/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>14 Place Vendome, 75001 Paris · Lake Como · New York</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C5A059]" />
                <a
                  href="mailto:concierge@everafterweddings.com"
                  className="transition-colors hover:text-[#C5A059]"
                >
                  concierge@everafterweddings.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A059]" />
                <a
                  href="tel:+33142685510"
                  className="tabular-nums transition-colors hover:text-[#C5A059]"
                >
                  +33 1 42 68 55 10
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#FAF8F4]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} EVER AFTER – Luxury Weddings. All rights reserved.</p>
          <p>Paris · Milan · New York</p>
        </div>
      </div>
    </footer>
  );
};
