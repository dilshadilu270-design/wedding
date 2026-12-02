import React, { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PHOTOS } from '../data/weddingData';
import { WeddingImage } from './EditorialPlates';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#181512] pb-16 pt-28 sm:items-center sm:pb-20 sm:pt-32"
    >
      {/* Parallax & slow zoom background photograph */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 h-[112%] w-full will-change-transform"
      >
        <WeddingImage
          src={PHOTOS.heroCouple}
          alt="Luxury wedding bride and groom at a historic Lake Como villa terrace at golden hour"
          loading="eager"
          fallbackTitle="EVER AFTER – Luxury Weddings"
          className="animate-slow-zoom h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#181512]/80 via-[#181512]/35 to-[#181512]/30"
          aria-hidden="true"
        />
      </motion.div>

      {/* Subtle floating botanical accents */}
      <svg
        viewBox="0 0 140 220"
        className="animate-float-petal pointer-events-none absolute right-10 top-28 hidden h-44 w-28 text-[#FFFDF9]/30 lg:block"
        fill="none"
        aria-hidden="true"
      >
        <path d="M70 200 C66 140, 74 85, 86 20" stroke="currentColor" strokeWidth="1" />
        <path d="M72 150 C44 138, 30 116, 26 94 C48 98, 64 114, 72 138" stroke="currentColor" strokeWidth="0.9" />
        <path d="M76 112 C102 98, 118 78, 122 54 C98 60, 82 78, 76 102" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      <svg
        viewBox="0 0 110 160"
        className="animate-float-petal-delayed pointer-events-none absolute bottom-20 left-8 hidden h-32 w-24 text-[#F4E6E4]/30 xl:block"
        fill="none"
        aria-hidden="true"
      >
        <path d="M55 145 C52 100, 58 60, 68 18" stroke="currentColor" strokeWidth="0.9" />
        <path d="M56 104 C35 95, 22 80, 18 62 C38 66, 50 78, 56 96" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      {/* Main editorial focal anchor */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-2xl text-[#FFFDF9]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 text-xs font-medium tracking-[0.22em] text-[#F4E6E4]"
          >
            Paris · Lake Como · New York
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[1.03] tracking-tight text-[#FFFDF9] [text-wrap:balance]"
          >
            Where Forever Begins
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-lg text-base font-light leading-relaxed text-[#FAF8F4]/90 sm:text-lg"
          >
            We Create Weddings Beyond Your Dreams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('#gallery')}
              className="whitespace-nowrap shrink-0 cursor-pointer bg-[#C5A059] px-7 py-3.5 text-xs font-medium tracking-[0.15em] text-[#181512] transition-colors duration-200 hover:bg-[#FAF8F4]"
            >
              Explore Our Weddings
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#booking')}
              className="whitespace-nowrap shrink-0 cursor-pointer border border-[#FAF8F4]/70 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.15em] text-[#FFFDF9] transition-colors duration-200 hover:border-[#FFFDF9] hover:bg-[#FFFDF9]/15"
            >
              Book Your Consultation
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo('#about')}
        aria-label="Scroll to About Us section"
        className="absolute bottom-6 right-6 z-10 hidden cursor-pointer items-center gap-2 text-xs tracking-[0.18em] text-[#FAF8F4]/80 transition-colors hover:text-[#FFFDF9] sm:flex lg:right-12"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  );
};
