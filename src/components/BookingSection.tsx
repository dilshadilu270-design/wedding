import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export interface BookingPrefill {
  weddingType?: string;
  weddingLocation?: string;
  messageNote?: string;
}

interface BookingSectionProps {
  prefill: BookingPrefill | null;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  weddingDate: string;
  weddingLocation: string;
  weddingType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const WEDDING_TYPES = [
  'Elegant Package',
  'Royal Package',
  'Destination Package',
  'Bespoke Multi-Day Celebration',
  'Intimate Elopement',
];

export const BookingSection: React.FC<BookingSectionProps> = ({ prefill }) => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    weddingDate: '',
    weddingLocation: '',
    weddingType: 'Royal Package',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(false);
    setValues((prev) => ({
      ...prev,
      weddingType: prefill.weddingType || prev.weddingType,
      weddingLocation: prefill.weddingLocation || prev.weddingLocation,
      message: prefill.messageNote || prev.message,
    }));
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!values.weddingDate) {
      next.weddingDate = 'Please select your preferred wedding date.';
    }
    if (!values.weddingLocation.trim()) {
      next.weddingLocation = 'Please share your desired destination or venue.';
    }
    if (!values.weddingType) {
      next.weddingType = 'Please select a wedding collection.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="booking" className="border-b border-[#181512]/10 bg-[#FFFDF9] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Consultation Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8C6A28]">
                Book Your Wedding
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-tight text-[#181512] [text-wrap:balance]">
                Begin Your Private Consultation
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#575049]">
                We accept a limited number of commissions each year to preserve our creative depth
                and personal attention. Share your vision below and our senior creative director
                will respond within 24 hours.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#181512]/10 pt-8 text-sm text-[#575049]">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#8C6A28]">
                  Direct Concierge
                </p>
                <p className="mt-1 text-[#181512]">concierge@everafterweddings.com</p>
                <p className="mt-0.5 tabular-nums text-[#181512]">+33 1 42 68 55 10</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#8C6A28]">
                  Atelier Salons
                </p>
                <p className="mt-1 text-[#575049]">
                  14 Place Vendome, Paris · Via Regina, Lake Como · Fifth Avenue, New York
                </p>
              </div>
            </div>
          </motion.div>

          {/* Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#181512]/10 bg-[#FAF8F4] p-7 sm:p-10 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex flex-col items-start py-6">
                <div className="flex items-center gap-2.5 text-[#8C6A28]">
                  <CheckCircle2 className="h-6 w-6" />
                  <span className="text-xs font-medium tracking-[0.18em]">
                    Consultation Request Received
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-normal text-[#181512]">
                  Thank You, {values.fullName}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#575049]">
                  Your bespoke consultation enquiry for{' '}
                  <span className="font-medium text-[#181512]">{values.weddingType}</span> in{' '}
                  <span className="font-medium text-[#181512]">{values.weddingLocation}</span> on{' '}
                  <span className="font-medium text-[#181512] tabular-nums">
                    {values.weddingDate}
                  </span>{' '}
                  has been registered with our creative direction desk.
                </p>

                <p className="mt-4 text-sm text-[#575049]">
                  A confirmation dossier has been prepared for{' '}
                  <span className="text-[#181512] underline">{values.email}</span>.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setValues({
                      fullName: '',
                      email: '',
                      phone: '',
                      weddingDate: '',
                      weddingLocation: '',
                      weddingType: 'Royal Package',
                      message: '',
                    });
                  }}
                  className="mt-8 cursor-pointer border border-[#181512] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#181512] transition-colors hover:bg-[#181512] hover:text-[#FAF8F4]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Clara Vance & Julian Mercer"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] placeholder:text-[#575049]/55 focus:border-[#8C6A28] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="clara@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] placeholder:text-[#575049]/55 focus:border-[#8C6A28] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+1 (212) 555-0194"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] placeholder:text-[#575049]/55 focus:border-[#8C6A28] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Wedding Date */}
                  <div>
                    <label
                      htmlFor="weddingDate"
                      className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                    >
                      Wedding Date *
                    </label>
                    <input
                      id="weddingDate"
                      type="date"
                      value={values.weddingDate}
                      onChange={(e) => handleChange('weddingDate', e.target.value)}
                      aria-invalid={Boolean(errors.weddingDate)}
                      className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] tabular-nums focus:border-[#8C6A28] focus:outline-none"
                    />
                    {errors.weddingDate && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.weddingDate}</span>
                      </p>
                    )}
                  </div>

                  {/* Wedding Location */}
                  <div>
                    <label
                      htmlFor="weddingLocation"
                      className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                    >
                      Wedding Location *
                    </label>
                    <input
                      id="weddingLocation"
                      type="text"
                      value={values.weddingLocation}
                      onChange={(e) => handleChange('weddingLocation', e.target.value)}
                      placeholder="Lake Como, Paris, or New York"
                      aria-invalid={Boolean(errors.weddingLocation)}
                      className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] placeholder:text-[#575049]/55 focus:border-[#8C6A28] focus:outline-none"
                    />
                    {errors.weddingLocation && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.weddingLocation}</span>
                      </p>
                    )}
                  </div>

                  {/* Wedding Type */}
                  <div>
                    <label
                      htmlFor="weddingType"
                      className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                    >
                      Wedding Type *
                    </label>
                    <select
                      id="weddingType"
                      value={values.weddingType}
                      onChange={(e) => handleChange('weddingType', e.target.value)}
                      aria-invalid={Boolean(errors.weddingType)}
                      className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] focus:border-[#8C6A28] focus:outline-none"
                    >
                      {WEDDING_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.weddingType && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.weddingType}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium tracking-[0.12em] text-[#181512]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share your estimated guest count, architectural mood, or celebration weekend wishes..."
                    className="mt-2 w-full border border-[#181512]/20 bg-[#FFFDF9] px-4 py-3 text-sm text-[#181512] placeholder:text-[#575049]/55 focus:border-[#8C6A28] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full cursor-pointer bg-[#C5A059] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-[#181512] transition-colors duration-200 hover:bg-[#181512] hover:text-[#FAF8F4] sm:w-auto"
                  >
                    Book Now
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
