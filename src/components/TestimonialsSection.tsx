import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS } from '../data/weddingData';

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="border-b border-[#181512]/10 bg-[#F4E6E4]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
            Client Reflections
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-tight text-[#181512]">
            Words From Our Couples
          </h2>
        </div>

        <div className="mt-12 border border-[#181512]/10 bg-[#FFFDF9] p-8 sm:p-12 lg:p-14">
          <div className="min-h-[220px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div
                  className="mb-6 flex items-center justify-center gap-1.5 text-[#C5A059]"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <blockquote className="mx-auto max-w-2xl font-serif text-xl font-normal italic leading-relaxed text-[#181512] sm:text-2xl">
                  “{current.quote}”
                </blockquote>

                <div className="mt-8">
                  <p className="font-serif text-xl text-[#181512]">{current.couple}</p>
                  <p className="mt-1 text-xs tracking-wide text-[#575049]">
                    {current.location} · {current.celebrationType}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[#181512]/10 pt-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client review"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#181512]/15 text-[#181512] transition-colors hover:border-[#181512] hover:bg-[#181512] hover:text-[#FAF8F4]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`View review from ${item.couple}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 cursor-pointer transition-all duration-300 ${
                    i === index ? 'w-8 bg-[#8C6A28]' : 'w-2 bg-[#181512]/20 hover:bg-[#181512]/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client review"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#181512]/15 text-[#181512] transition-colors hover:border-[#181512] hover:bg-[#181512] hover:text-[#FAF8F4]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
