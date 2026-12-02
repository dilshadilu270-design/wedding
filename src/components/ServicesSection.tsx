import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type WeddingService } from '../data/weddingData';
import { WeddingImage } from './EditorialPlates';

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRequestService }) => {
  const [activeService, setActiveService] = useState<WeddingService | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <section id="services" className="border-b border-[#181512]/10 bg-[#FFFDF9] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#181512]/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
              Our Services
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-tight text-[#181512] [text-wrap:balance]">
              Curated Craft for Extraordinary Celebrations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#575049]">
            Each discipline inside our house operates under one creative roof, harmonizing
            architecture, couture styling, floristry, and hospitality.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveService(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveService(service);
                }
              }}
              className="group flex cursor-pointer flex-col border border-[#181512]/10 bg-[#FAF8F4] transition-colors duration-300 hover:border-[#C5A059]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE7]">
                <WeddingImage
                  src={service.image}
                  alt={service.title}
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#8C6A28]">
                    <span className="font-medium tracking-[0.16em] tabular-nums">
                      {service.number}.
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-normal tracking-tight text-[#181512]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs tracking-wide text-[#8C6A28]">
                    {service.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#575049]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#181512]/10 pt-4">
                  <span className="text-xs font-medium tracking-[0.14em] text-[#181512] transition-colors group-hover:text-[#8C6A28]">
                    Explore Scope
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Service Scope Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181512]/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto bg-[#FAF8F4] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center bg-[#FAF8F4]/90 text-[#181512] transition-colors hover:bg-[#181512] hover:text-[#FAF8F4]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/3] bg-[#F3EFE7] md:col-span-5 md:aspect-auto">
                <WeddingImage
                  src={activeService.image}
                  alt={activeService.title}
                  fallbackTitle={activeService.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-7">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] text-[#8C6A28]">
                    {activeService.number}. Atelier Discipline
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-2 font-serif text-3xl font-normal text-[#181512]"
                  >
                    {activeService.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#575049]">{activeService.subtitle}</p>
                  <p className="mt-5 text-sm leading-relaxed text-[#575049]">
                    {activeService.description}
                  </p>

                  <div className="mt-6 border-t border-[#181512]/10 pt-5">
                    <p className="mb-3 text-xs font-medium tracking-[0.15em] text-[#181512]">
                      Included Atelier Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#575049]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A28]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeService.title;
                      setActiveService(null);
                      onRequestService(title);
                    }}
                    className="w-full cursor-pointer bg-[#181512] px-6 py-3.5 text-xs font-medium tracking-[0.15em] text-[#FAF8F4] transition-colors hover:bg-[#8C6A28]"
                  >
                    Inquire About {activeService.title}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
