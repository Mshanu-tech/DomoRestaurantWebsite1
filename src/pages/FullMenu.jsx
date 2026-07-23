import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Sparkles, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, MENU_ITEMS } from '../data/content';
import Rating from '../components/ui/Rating';

const MotionLink = motion(Link);
const AUTO_SCROLL_SPEED = 35; // px per second
const ARROW_NUDGE = 240; // px per arrow click

/* ---------- Specials auto-scroller (hidden on mobile) ---------- */

function SpecialDishItem({ item, isFeatured }) {
  return (
    <Link
      to={`/menu/${item.id}`}
      className="flex shrink-0 items-center gap-3 transition-opacity duration-300 hover:opacity-80"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gold/40 lg:h-[72px] lg:w-[72px]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {isFeatured && (
          <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-bg">
            <Star size={11} fill="currentColor" strokeWidth={0} />
          </span>
        )}
      </div>
      <div className="whitespace-nowrap">
        <p className="text-sm font-semibold leading-tight text-white">{item.name}</p>
        <p className="mt-1 text-sm font-bold text-gold">${item.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}

function SpecialsScroller({ items }) {
  const scrollerRef = useRef(null);
  const pausedRef = useRef(false);

  // Always duplicate so there's guaranteed overflow to scroll through,
  // and the loop can snap back seamlessly at the halfway point.
  const loopItems = useMemo(() => [...items, ...items], [items]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || items.length === 0) return;

    // IMPORTANT: force instant scrolling on this element. If the page has
    // `scroll-behavior: smooth` set globally (e.g. for anchor links like
    // href="#reservation"), every tiny scrollLeft += from this loop gets
    // queued as its own smooth-scroll animation and cancels the previous
    // one before it finishes — net effect: it looks completely frozen.
    el.style.scrollBehavior = 'auto';

    let lastTime = performance.now();
    let frame;

    const animate = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      if (!pausedRef.current) {
        el.scrollLeft += AUTO_SCROLL_SPEED * delta;

        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [items]);

  const nudge = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.style.scrollBehavior = 'auto';
    el.scrollLeft += dir * ARROW_NUDGE;
  };

  if (!items.length) return null;

  return (
    <div className="mb-6 hidden sm:flex sm:items-stretch sm:gap-3">
      <div className="flex flex-1 items-center gap-5 overflow-hidden rounded-[22px] border border-gold/25 bg-bg-card px-4 py-4 lg:gap-8 lg:px-6 lg:py-5">
        {/* Left information block */}
        <div className="w-40 shrink-0 border-r border-dashed border-gold/20 pr-4 lg:w-60 lg:pr-6">
          <div className="mt-1 flex items-center gap-1.5">
            <h3 className="font-display text-lg font-semibold text-white lg:text-2xl">Special Dishes</h3>
            <Sparkles size={16} className="text-gold" />
          </div>
          <p className="mt-2 text-xs text-muted">Signature creations from our chef</p>
        </div>

        {/* Auto-scrolling strip */}
        <div
          ref={scrollerRef}
          className="min-w-0 flex-1 overflow-hidden"
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
        >
          <div className="flex w-max items-center">
            {loopItems.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex shrink-0 items-center">
                {idx > 0 && (
                  <span className="mx-4 h-10 w-px shrink-0 border-r border-dashed border-gold/20 lg:mx-6" />
                )}
                <SpecialDishItem item={item} isFeatured={item.id === items[0]?.id} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Manual arrows — outside the container, right side */}
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label="Scroll specials left"
          onClick={() => nudge(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-transparent text-muted transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Scroll specials right"
          onClick={() => nudge(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-transparent text-muted transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ---------- Desktop card (unchanged) ---------- */
function DishCard({ item }) {
  return (
    <MotionLink
      to={`/menu/${item.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="group block overflow-hidden rounded-card border border-line bg-bg-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-5">
        <h3 className="mb-2 font-display text-lg font-semibold">{item.name}</h3>
        <Rating value={item.rating} reviews={item.reviews} />
        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-2xl font-bold text-gold">${item.price.toFixed(2)}</p>
          <button
            type="button"
            aria-label={`Add ${item.name} to order`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // TODO: add-to-order logic
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-300 hover:bg-gold hover:text-bg"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </MotionLink>
  );
}

/* ---------- Mobile row (unchanged) ---------- */
function MobileDishRow({ item }) {
  return (
    <MotionLink
      to={`/menu/${item.id}`}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex gap-3 rounded-card border border-line bg-bg-card p-2.5"
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-display text-[15px] font-semibold leading-tight">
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
          <p className="mt-1 line-clamp-1 text-xs leading-snug text-muted">
            {item.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="font-display text-base font-bold text-gold">
            ${item.price.toFixed(2)}
          </p>
          <button
            type="button"
            aria-label={`Add ${item.name} to order`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // TODO: add-to-order logic
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-300 hover:bg-gold hover:text-bg"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </MotionLink>
  );
}

export default function FullMenu() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active);

  const specials = useMemo(() => {
    const matched = MENU_ITEMS.filter((i) => i.special || i.tag === 'Special');
    return matched.length ? matched : MENU_ITEMS.slice(0, 4);
  }, []);

  return (
    <div className="min-h-screen bg-bg px-4 pb-24 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pt-32">
      <div className="mx-auto w-full max-w-6xl">

        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-gold/60" />
          <span className="eyebrow">Full Menu</span>
        </div>
        <h1 className="mb-6 font-display text-3xl font-semibold sm:mb-10 sm:text-4xl lg:text-5xl">Every Dish We Serve</h1>

        {/* Category filters */}
        <div className="mb-6 flex flex-wrap gap-2.5 sm:gap-3">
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

        {/* Special dishes — sits between category filters and the food grid */}
        <SpecialsScroller items={specials} />

        {/* Desktop grid — 4 per row */}
        <motion.div layout className="hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Mobile — single-column list of rows */}
        <motion.div layout className="flex flex-col gap-3 sm:hidden">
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