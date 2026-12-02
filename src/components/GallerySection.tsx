import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/weddingData';
import { EditorialPlate, WeddingImage } from './EditorialPlates';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Couples & Portraits',
  'Ceremony & Florals',
  'Stages & Receptions',
  'Destinations',
];

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [lightboxIndex, filteredItems.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, goNext, goPrev]);

  return (
    <section id="gallery" className="border-b border-[#181512]/10 bg-[#FAF8F4] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#181512]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
              Wedding Gallery
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-tight text-[#181512] [text-wrap:balance]">
              Portraits, Ceremonies &amp; Atelier Studies
            </h2>
          </div>

          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter wedding gallery"
            className="flex flex-wrap items-center gap-1.5 border border-[#181512]/10 bg-[#FFFDF9] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`whitespace-nowrap shrink-0 cursor-pointer px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#181512] text-[#FAF8F4]'
                      : 'text-[#575049] hover:text-[#181512]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === 'tall'
                ? 'aspect-[3/4]'
                : item.aspect === 'wide'
                ? 'aspect-[4/3]'
                : 'aspect-square';

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                data-cursor="view"
                onClick={() => setLightboxIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                aria-label={`View ${item.title} in lightbox`}
                className="group relative break-inside-avoid cursor-pointer overflow-hidden border border-[#181512]/10 bg-[#FFFDF9]"
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  {item.image ? (
                    <WeddingImage
                      src={item.image}
                      alt={`${item.title} — ${item.subjectType} in ${item.location}`}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <EditorialPlate variant={item.plateVariant || 'botanical-peony'} />
                    </div>
                  )}

                  {/* Measured gradient scrim on hover for photographic contrast */}
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                      item.image
                        ? 'bg-gradient-to-t from-[#181512]/80 via-[#181512]/20 to-transparent opacity-0 group-hover:opacity-100'
                        : 'bg-gradient-to-t from-[#181512]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-5 text-[#FFFDF9] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[11px] tracking-[0.16em] text-[#F4E6E4]">
                      {item.subjectType} · {item.location}
                    </p>
                    <p className="mt-1 font-serif text-xl leading-snug">{item.title}</p>
                  </div>
                </div>

                {/* Clean unboxed editorial metadata footer */}
                <figcaption className="flex items-center justify-between gap-4 border-t border-[#181512]/10 px-4 py-3 text-xs text-[#575049]">
                  <span className="truncate font-medium text-[#181512]">{item.title}</span>
                  <span className="whitespace-nowrap shrink-0 text-[#8C6A28]">
                    {item.subjectType}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181512]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-[#FAF8F4] shadow-2xl lg:grid lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="absolute right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center bg-[#FAF8F4]/95 text-[#181512] transition-colors hover:bg-[#181512] hover:text-[#FAF8F4]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Media Frame */}
              <div className="relative flex min-h-[300px] items-center justify-center bg-[#181512] lg:col-span-8 lg:min-h-[540px]">
                {activeItem.image ? (
                  <WeddingImage
                    src={activeItem.image}
                    alt={activeItem.title}
                    fallbackTitle={activeItem.title}
                    className="max-h-[65vh] w-full object-contain lg:max-h-[84vh]"
                  />
                ) : (
                  <div className="h-[420px] w-full lg:h-full">
                    <EditorialPlate variant={activeItem.plateVariant || 'botanical-peony'} />
                  </div>
                )}

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous gallery item"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center bg-[#FAF8F4]/90 text-[#181512] transition-colors hover:bg-[#C5A059] hover:text-[#181512]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next gallery item"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center bg-[#FAF8F4]/90 text-[#181512] transition-colors hover:bg-[#C5A059] hover:text-[#181512]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Editorial Notes Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#8C6A28] tabular-nums">
                    <span>
                      {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredItems.length).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.year}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-[#181512] sm:text-3xl">
                    {activeItem.title}
                  </h3>

                  <p className="mt-2 text-xs tracking-wide text-[#575049]">
                    {activeItem.subjectType} · {activeItem.location}
                  </p>

                  <div className="my-6 h-px w-full bg-[#181512]/10" />

                  <p className="text-sm leading-relaxed text-[#575049]">{activeItem.caption}</p>
                </div>

                <div className="mt-8 border-t border-[#181512]/10 pt-5">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-[#8C6A28]">
                    Palette &amp; Materials
                  </p>
                  <p className="mt-1.5 text-xs text-[#181512]">{activeItem.paletteNote}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
