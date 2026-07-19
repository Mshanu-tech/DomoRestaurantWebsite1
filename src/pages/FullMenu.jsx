import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, MENU_ITEMS } from '../data/content';
import Rating from '../components/ui/Rating';

/* ---------- Desktop card (unchanged) ---------- */
function DishCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-card border border-line bg-bg-card overflow-hidden group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold mb-2">{item.name}</h3>
        <Rating value={item.rating} reviews={item.reviews} />
        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-2xl font-bold text-gold">${item.price.toFixed(2)}</p>
          <button
            aria-label={`Add ${item.name} to order`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-bg transition-colors duration-300"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Mobile row (matches the earlier Menu section's mobile list) ---------- */
function MobileDishRow({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex gap-3 rounded-card border border-line bg-bg-card p-2.5"
    >
      <div className="relative h-24 w-24 shrink-0 rounded-xl overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[15px] font-semibold leading-tight line-clamp-1">
            {item.name}
          </h3>
          {item.tag && (
            <span className="shrink-0 rounded-full bg-gold px-2 py-0.5 text-[9px] font-semibold text-bg">
              {item.tag}
            </span>
          )}
        </div>
        <Rating value={item.rating} reviews={item.reviews} />
        {item.description && (
          <p className="text-muted text-xs leading-snug mt-1 line-clamp-1">
            {item.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="font-display text-base font-bold text-gold">
            ${item.price.toFixed(2)}
          </p>
          <button
            aria-label={`Add ${item.name} to order`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-bg transition-colors duration-300"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function FullMenu() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active);

  return (
    <div className="min-h-screen bg-bg pt-24 sm:pt-28 lg:pt-32 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-6 sm:mb-8">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-gold/60" />
          <span className="eyebrow">Full Menu</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 sm:mb-10">Every Dish We Serve</h1>

        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8 sm:mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 sm:px-5 sm:py-2.5 ${
                active === cat
                  ? 'bg-gold text-bg shadow-glow'
                  : 'border border-line text-white/75 hover:border-gold/50 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop grid — unchanged */}
        <motion.div layout className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Mobile — single-column list of rows */}
        <motion.div layout className="sm:hidden flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <MobileDishRow key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}