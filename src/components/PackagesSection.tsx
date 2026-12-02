import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PACKAGES } from '../data/weddingData';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="border-b border-[#181512]/10 bg-[#FAF8F4] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
            Wedding Packages
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-tight text-[#181512] [text-wrap:balance]">
            Tailored Collections for Timeless Gatherings
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#575049]">
            Every commission is bespoke. The tiers below outline our typical planning frameworks and
            investment benchmarks.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between border p-8 transition-colors duration-300 sm:p-10 ${
                  isFeatured
                    ? 'border-[#C5A059] bg-[#FFFDF9]'
                    : 'border-[#181512]/10 bg-[#FFFDF9] hover:border-[#C5A059]/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#181512]/10 pb-6">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] text-[#8C6A28]">
                        {pkg.tierLabel}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-normal text-[#181512]">
                        {pkg.name}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <span className="font-serif text-3xl font-normal tracking-tight text-[#181512] tabular-nums">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#575049]">{pkg.timeline}</span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#575049]">
                    {pkg.description}
                  </p>

                  <ul className="mt-7 space-y-3.5 border-t border-[#181512]/10 pt-6">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-snug text-[#181512]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A28]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`w-full cursor-pointer whitespace-nowrap px-6 py-3.5 text-xs font-medium tracking-[0.16em] transition-colors duration-200 ${
                      isFeatured
                        ? 'bg-[#C5A059] text-[#181512] hover:bg-[#181512] hover:text-[#FAF8F4]'
                        : 'border border-[#181512] bg-transparent text-[#181512] hover:bg-[#181512] hover:text-[#FAF8F4]'
                    }`}
                  >
                    Enquire for {pkg.name}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
