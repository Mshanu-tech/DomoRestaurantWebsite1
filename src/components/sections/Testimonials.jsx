import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import Rating from '../ui/Rating';

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.5 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.9 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.5 4.5 24 4.5c-7.7 0-14.3 4.4-17.7 10.2z" />
      <path fill="#4CAF50" d="M24 43.5c5.4 0 10.3-1.9 14-5.1l-6.5-5.5C29.4 34.6 26.8 35.5 24 35.5c-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39.1 16.2 43.5 24 43.5z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.5 5.5C40.6 36.9 43.5 30.9 43.5 24c0-1.2-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const goTo = useCallback((newIndex, dir) => {
    setDirection(dir);
    setIndex((newIndex + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => goTo(index + 1, 1), 6000);
    return () => clearInterval(timerRef.current);
  }, [index, goTo]);

  const t = TESTIMONIALS[index];

  return (
    <section className="section-pad px-6 lg:px-10 bg-bg-secondary/40 overflow-hidden">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="What Our Customers Say" title="Loved by Thousands" align="center" />

        <div className="relative mt-14 min-h-[280px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-card p-8 sm:p-10 text-center shadow-soft"
            >
              <Quote className="mx-auto mb-6 text-gold/50" size={36} />
              <p className="font-display text-xl sm:text-2xl leading-relaxed text-white/90 mb-6 italic">
                “{t.review}”
              </p>
              <div className="flex flex-col items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover border-2 border-gold/40"
                />
                <p className="font-semibold text-white">{t.name}</p>
                <Rating value={t.rating} />
                <GoogleG />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => goTo(index - 1, -1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white/70 hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                onClick={() => goTo(i, i > index ? 1 : -1)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-gold' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => goTo(index + 1, 1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white/70 hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
