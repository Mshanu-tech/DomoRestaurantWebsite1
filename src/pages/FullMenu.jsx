import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, MENU_ITEMS } from '../data/content';
import Rating from '../components/ui/Rating';

export default function FullMenu() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active);

  return (
    <div className="min-h-screen bg-bg pt-32 pb-24 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-gold/60" />
          <span className="eyebrow">Full Menu</span>
        </div>
        <h1 className="font-display text-5xl font-semibold mb-10">Every Dish We Serve</h1>

        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((cat) => (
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

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                layout
                key={item.id}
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
                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-bg transition-colors duration-300">
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
