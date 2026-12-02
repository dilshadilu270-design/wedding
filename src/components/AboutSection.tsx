import React from 'react';
import { motion } from 'motion/react';
import { PHOTOS } from '../data/weddingData';
import { WeddingImage } from './EditorialPlates';

const ATELIER_METRICS = [
  { value: '180+', label: 'Bespoke Celebrations Orchestrated' },
  { value: '14', label: 'European & Global Destinations' },
  { value: '12 Years', label: 'International Atelier Craft' },
  { value: '3 Ateliers', label: 'Paris · Lake Como · New York' },
];

export const AboutSection: React.FC = () => {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="border-b border-[#181512]/10 bg-[#FAF8F4] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* 2-Column Editorial Split with balanced stretch */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left column: large architectural ceremony photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative h-full min-h-[420px] overflow-hidden bg-[#F3EFE7]">
              <WeddingImage
                src={PHOTOS.ceremonyArch}
                alt="Outdoor limestone courtyard wedding ceremony framed with ivory and blush garden roses"
                fallbackTitle="European Estate Ceremonies"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Right column: editorial story & manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-6 lg:py-6"
          >
            <div>
              <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
                The Atelier · Since 2014
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.12] tracking-tight text-[#181512] [text-wrap:balance]">
                Turning Your Love Story Into an Unforgettable Celebration.
              </h2>

              <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#575049]">
                <p>
                  EVER AFTER is an international luxury wedding architecture and celebration house.
                  From historic Lake Como villas and Parisian townhouses to sunlit Provençal chateaux,
                  we design multi-day gatherings rooted in quiet elegance, architectural florals, and
                  unhurried hospitality.
                </p>
                <p>
                  Every celebration begins with an intimate conversation. Our creative directors,
                  floral architects, and private concierge producers craft a bespoke world tailored to
                  your heritage—ensuring every table setting, candlelit transition, and musical
                  crescendo feels unmistakably yours.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#181512]/10 pt-8">
              <button
                type="button"
                onClick={() => scrollTo('#stories')}
                className="cursor-pointer whitespace-nowrap shrink-0 border border-[#181512] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#181512] transition-colors duration-200 hover:bg-[#181512] hover:text-[#FAF8F4]"
              >
                Read Our Love Stories
              </button>
              <button
                type="button"
                onClick={() => scrollTo('#services')}
                className="cursor-pointer whitespace-nowrap shrink-0 text-xs font-medium tracking-[0.14em] text-[#8C6A28] underline underline-offset-8 transition-colors hover:text-[#181512]"
              >
                Explore Atelier Services
              </button>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column milestone strip below hero split */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[#181512]/10 pt-10 sm:mt-20 lg:grid-cols-4 lg:gap-10">
          {ATELIER_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-serif text-3xl font-normal tracking-tight text-[#181512] tabular-nums sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs tracking-wide text-[#575049]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
