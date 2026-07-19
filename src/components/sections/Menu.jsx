import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, MENU_ITEMS } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import Rating from '../ui/Rating';
import Button from '../ui/Button';

function DishCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      className="group rounded-card border border-line bg-bg-card overflow-hidden hover:shadow-glow transition-shadow duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.tag && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 rounded-full bg-gold px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-bg">
            {item.tag}
          </span>
        )}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>
      <div className="p-3 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-1 sm:mb-2">
          <h3 className="font-display text-sm sm:text-lg font-semibold leading-tight line-clamp-1">
            {item.name}
          </h3>
        </div>
        <Rating value={item.rating} reviews={item.reviews} />
        <div className="mt-2 sm:mt-4 flex items-center justify-between">
          <p className="font-display text-base sm:text-2xl font-bold text-gold">
            ${item.price.toFixed(2)}
          </p>
          <button
            aria-label={`Add ${item.name} to order`}
            className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-bg transition-colors duration-300"
          >
            <Plus size={16} className="sm:hidden" />
            <Plus size={18} className="hidden sm:block" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Menu() {
  const [active, setActive] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active);
  const MOBILE_LIMIT = 6;
  const visible =
    !showAll && filtered.length > MOBILE_LIMIT ? filtered.slice(0, MOBILE_LIMIT) : filtered;

  return (
    <section id="menu" className="section-pad px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Menu"
          title="Explore Our Delicious Menu"
          description="A curated selection of dishes crafted daily with seasonal, locally-sourced ingredients."
          action={
            <Button as={Link} to="/menu" variant="ghost" icon={ArrowRight} className="!px-0 hidden sm:inline-flex">
              View Full Menu
            </Button>
          }
        />

        <div className="mt-10 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setShowAll(false);
              }}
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

        <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Mobile-only View All / link to full menu page */}
        <div className="mt-8 flex justify-center sm:hidden">
          {filtered.length > MOBILE_LIMIT && !showAll ? (
            <button
              onClick={() => setShowAll(true)}
              className="rounded-full border border-gold/50 px-6 py-2.5 text-sm font-medium text-gold hover:bg-gold hover:text-bg transition-colors duration-300"
            >
              View All ({filtered.length})
            </button>
          ) : (
            <Button as={Link} to="/menu" variant="ghost" icon={ArrowRight}>
              View Full Menu
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}