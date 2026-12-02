import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LOVE_STORIES, type LoveStory } from '../data/weddingData';
import { WeddingImage } from './EditorialPlates';

interface LoveStoriesSectionProps {
  onPlanSimilar: (location: string) => void;
}

export const LoveStoriesSection: React.FC<LoveStoriesSectionProps> = ({ onPlanSimilar }) => {
  const [selectedStory, setSelectedStory] = useState<LoveStory | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="stories" className="border-b border-[#181512]/10 bg-[#FFFDF9] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#181512]/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
              Our Love Stories
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-tight text-[#181512] [text-wrap:balance]">
              Featured Celebrations Across Iconic Estates
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#575049]">
            Intimate monographs from recent weddings produced by our European and North American
            teams.
          </p>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-24">
          {LOVE_STORIES.map((story, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-stretch gap-8 border-b border-[#181512]/10 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`group overflow-hidden bg-[#F3EFE7] lg:col-span-7 ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] h-full w-full overflow-hidden">
                    <WeddingImage
                      src={story.image}
                      alt={`${story.couple} wedding in ${story.location}`}
                      fallbackTitle={story.couple}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-between py-2 lg:col-span-5 ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#8C6A28]">
                      <span>{story.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.season}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#181512] sm:text-4xl">
                      {story.couple}
                    </h3>

                    <p className="mt-2 text-xs tracking-wide text-[#575049]">{story.guests}</p>

                    <p className="mt-5 font-serif text-xl italic leading-snug text-[#181512]">
                      {story.headline}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#575049]">
                      {story.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-6 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedStory(story)}
                      className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 border border-[#181512] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#181512] transition-colors duration-200 hover:bg-[#181512] hover:text-[#FAF8F4]"
                    >
                      <span>Read Their Story</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Story Monograph Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181512]/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="story-modal-title"
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#FAF8F4] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                aria-label="Close wedding story"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center bg-[#FAF8F4]/90 text-[#181512] transition-colors hover:bg-[#181512] hover:text-[#FAF8F4]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3EFE7]">
                <WeddingImage
                  src={selectedStory.image}
                  alt={`${selectedStory.couple} in ${selectedStory.location}`}
                  fallbackTitle={selectedStory.couple}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-10">
                <p className="text-xs tracking-[0.16em] text-[#8C6A28]">
                  {selectedStory.location} · {selectedStory.season} · {selectedStory.guests}
                </p>
                <h3
                  id="story-modal-title"
                  className="mt-3 font-serif text-3xl font-normal text-[#181512] sm:text-4xl"
                >
                  {selectedStory.couple}
                </h3>
                <p className="mt-2 font-serif text-lg italic text-[#575049]">
                  {selectedStory.headline}
                </p>

                <div className="my-6 h-px w-full bg-[#181512]/10" />

                <div className="space-y-4 text-[15px] leading-[1.75] text-[#575049]">
                  {selectedStory.fullStory.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#181512]/10 pt-6">
                  <p className="mb-3 text-xs font-medium tracking-[0.15em] text-[#181512]">
                    Celebration Highlights
                  </p>
                  <ul className="space-y-2">
                    {selectedStory.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#575049]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A28]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 border-t border-[#181512]/10 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const loc = selectedStory.location;
                      setSelectedStory(null);
                      onPlanSimilar(loc);
                    }}
                    className="cursor-pointer bg-[#C5A059] px-7 py-3.5 text-xs font-medium tracking-[0.15em] text-[#181512] transition-colors hover:bg-[#181512] hover:text-[#FAF8F4]"
                  >
                    Plan a Celebration Like This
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
