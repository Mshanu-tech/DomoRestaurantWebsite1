import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';

function Lightbox({ index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const img = GALLERY_IMAGES[index];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold transition-colors"
      >
        <X size={22} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
        className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold transition-colors"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
        className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold transition-colors"
      >
        <ChevronRight size={22} />
      </button>

      <motion.img
        key={img.id}
        src={img.image}
        alt={`${img.category} at Savoria`}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="max-h-[85vh] max-w-[92vw] rounded-xl object-contain shadow-lift"
      />
    </motion.div>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length),
    []
  );
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % GALLERY_IMAGES.length), []);

  return (
    <section id="gallery" className="section-pad px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Gallery"
          title="A Glimpse of Our Restaurant"
          description="Kitchen, chef, food, and dining moments — captured as they happen."
        />

        <div className="mt-12 columns-2 sm:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {GALLERY_IMAGES.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setOpenIndex(i)}
              className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl group relative focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              style={{ height: img.height * 0.6 }}
              aria-label={`View ${img.category} photo, image ${i + 1} of ${GALLERY_IMAGES.length}`}
            >
              <img
                src={img.image}
                alt={`${img.category} at Savoria`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[4s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-sm font-medium text-white">{img.category}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox index={openIndex} onClose={close} onPrev={prev} onNext={next} />
        )}
      </AnimatePresence>
    </section>
  );
}
