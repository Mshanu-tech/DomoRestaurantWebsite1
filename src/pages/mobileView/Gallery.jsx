import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GALLERY_CATEGORIES = ['All', 'Food', 'Ambience', 'Events'];

// Swap these for your own photography. `span` controls the masonry rhythm
// (a mix of tall/short tiles is what gives the grid its organic feel).
const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Food',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800&auto=format&fit=crop',
    alt: 'Creamy pasta plated with garnish',
  },
  {
    id: 2,
    category: 'Food',
    span: 'short',
    image:
      'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop',
    alt: 'Chocolate lava cake with berries',
  },
  {
    id: 3,
    category: 'Food',
    span: 'short',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
    alt: 'Truffle risotto close up',
  },
  {
    id: 4,
    category: 'Ambience',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
    alt: 'Warmly lit dining room interior',
  },
  {
    id: 5,
    category: 'Food',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=800&auto=format&fit=crop',
    alt: 'Fresh margherita pizza',
  },
  {
    id: 6,
    category: 'Food',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop',
    alt: 'Sushi rolls arranged on a plate',
  },
  {
    id: 7,
    category: 'Ambience',
    span: 'short',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    alt: 'Chef plating a dish tableside',
  },
  {
    id: 8,
    category: 'Events',
    span: 'short',
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop',
    alt: 'Two cocktails on a festive table',
  },
];

function GalleryTile({ item }) {
  return (
    <motion.figure
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-4 break-inside-avoid rounded-card overflow-hidden border border-line group ${
        item.span === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'
      }`}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
      />
    </motion.figure>
  );
}

export default function Gallery() {
  const [active, setActive] = useState('All');
  const filtered =
    active === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active);

  return (
    <div className="min-h-screen bg-bg pt-20 sm:pt-24 lg:pt-32 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-10 lg:mb-12">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mb-3">Gallery</h1>
          <div className="mx-auto h-px w-16 bg-gold/60 mb-4" />
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            A glimpse of our delicious food and cozy ambiance.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-10 lg:mb-12">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gold text-bg shadow-glow'
                  : 'border border-line text-white/75 hover:border-gold/50 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid — 2 columns on mobile, scaling up on larger screens */}
        <motion.div layout className="columns-2 lg:columns-3 xl:columns-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <GalleryTile key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}