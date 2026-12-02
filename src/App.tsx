/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BookingSection, type BookingPrefill } from './components/BookingSection';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LoadingCurtain } from './components/LoadingCurtain';
import { LoveStoriesSection } from './components/LoveStoriesSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const scrollToBooking = (prefill: BookingPrefill) => {
    setBookingPrefill({ ...prefill });
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF8F4] text-[#181512]">
        <LoadingCurtain />
        <CustomCursor />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection
            onRequestService={(serviceTitle) =>
              scrollToBooking({
                messageNote: `We would love to discuss ${serviceTitle} for our upcoming wedding.`,
              })
            }
          />
          <GallerySection />
          <LoveStoriesSection
            onPlanSimilar={(location) =>
              scrollToBooking({
                weddingType: 'Destination Package',
                weddingLocation: location,
                messageNote: `Inspired by your celebration at ${location}.`,
              })
            }
          />
          <PackagesSection
            onSelectPackage={(packageName) =>
              scrollToBooking({
                weddingType: packageName,
                messageNote: `Interested in learning more about the ${packageName}.`,
              })
            }
          />
          <TestimonialsSection />
          <BookingSection prefill={bookingPrefill} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
