import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, ShoppingBag, Leaf, Star, Truck, Calendar, Clock, X } from 'lucide-react';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';

const BADGES = [
  { icon: Leaf, title: 'Fresh Ingredients', subtitle: 'Daily & Locally Sourced' },
  { icon: Star, title: '4.9 Google Rating', subtitle: 'From 230+ Reviews' },
  { icon: Truck, title: 'Fast Delivery', subtitle: '30–45 Minutes' },
];

const GUEST_OPTIONS = [2, 4, 6, 8];

function EmberField() {
  const embers = useRef(
    Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      size: 2 + Math.random() * 3,
    }))
  ).current;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {embers.map((e) => (
        <span
          key={e.id}
          className="absolute bottom-0 rounded-full bg-gold/70 animate-ember"
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            animationDelay: `${e.delay}s`,
            animationDuration: `${e.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

/** The reservation form fields — shared by the desktop card and the mobile modal. */
export function ReservationForm({ guests, setGuests, idPrefix = 'hero' }) {
  return (
    <>
      <label className="block text-xs text-muted mb-1.5" htmlFor={`${idPrefix}-date`}>Date</label>
      <div className="relative mb-4">
        <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
        <input
          id={`${idPrefix}-date`}
          type="date"
          defaultValue="2026-05-24"
          className="w-full rounded-xl border border-line bg-white/[0.03] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-gold [color-scheme:dark]"
        />
      </div>

      <label className="block text-xs text-muted mb-1.5" htmlFor={`${idPrefix}-time`}>Time</label>
      <div className="relative mb-4">
        <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
        <input
          id={`${idPrefix}-time`}
          type="time"
          defaultValue="19:00"
          className="w-full rounded-xl border border-line bg-white/[0.03] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-gold [color-scheme:dark]"
        />
      </div>

      <span className="block text-xs text-muted mb-1.5">Guests</span>
      <div className="mb-6 flex gap-2" role="group" aria-label="Number of guests">
        {GUEST_OPTIONS.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGuests(g)}
            aria-pressed={guests === g}
            className={`flex-1 rounded-lg border py-2 text-sm font-medium transition-all duration-200 ${
              guests === g
                ? 'border-gold bg-gold text-bg'
                : 'border-line text-white/80 hover:border-gold/60'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <Button className="w-full" icon={ArrowRight}>
        Reserve Now
      </Button>
    </>
  );
}

/** Modal wrapper used by the mobile bottom nav "Book" tab. */
export function ReservationModal({ open, onClose }) {
  const [guests, setGuests] = useState(4);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Reservation form"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="w-full sm:max-w-sm sm:mx-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassCard className="p-7 relative rounded-t-3xl sm:rounded-2xl">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation form"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-line text-white/70 hover:border-gold hover:text-gold transition-colors"
          >
            <X size={16} />
          </button>

          <h3 className="font-display text-xl font-semibold mb-1">Reserve Your Table</h3>
          <div className="h-px w-10 bg-gold mb-6" />

          <ReservationForm guests={guests} setGuests={setGuests} idPrefix="modal" />
        </GlassCard>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const headingRef = useRef(null);
  const [guests, setGuests] = useState(4);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (prefersReduced) {
        tl.set('[data-hero-anim]', { opacity: 1, y: 0 });
      } else {
        tl.fromTo(
          '[data-hero-anim]',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.12 }
        );
      }
    }, headingRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={headingRef} className="relative min-h-screen w-full overflow-hidden bg-bg pt-28 lg:pt-0">
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <img
          src="/1.jpg"
          alt=""
          className="h-full w-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/60" />
      </div>

      <EmberField />

      {/*
        Mobile (<lg): simple stacked flex column, full width, natural padding.
        Desktop (lg+): EXACT original layout — grid + inline flex space-around.
      */}
      <div
        className="relative z-10 mx-auto flex flex-col gap-12 max-w-[78rem] px-6 py-16 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8 lg:px-10 lg:py-0 lg:min-h-screen"
        style={{
          display: undefined,
        }}
      >
        <div className="hidden lg:contents">
          {/* spacer to preserve original inline style intent via a wrapping div below */}
        </div>

        {/* Left: copy */}
        <div className="max-w-xl w-full lg:ml-[-55px]">
          <p data-hero-anim className="font-display italic text-gold text-lg mb-4">
            Welcome to Savoria
          </p>
          <h1 data-hero-anim className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] mb-6">
            Taste the <span className="text-gradient-gold animate-shimmer bg-[length:200%_auto]">Excellence</span>
          </h1>
          <p data-hero-anim className="text-muted text-base lg:text-lg leading-relaxed mb-8 max-w-md">
            Where every dish tells a story of passion, crafted with the finest ingredients and a decade of culinary devotion.
          </p>
<div
  data-hero-anim
  className="flex w-full items-stretch gap-2 sm:gap-3 mb-7 lg:mb-10 lg:w-auto"
>
  <Button
    as="a"
    href="#reservation"
    icon={ArrowRight}
    className="flex-1 lg:flex-none justify-center text-[12px] px-2.5 py-2 sm:text-sm lg:text-base sm:px-4 sm:py-2.5 lg:px-6 lg:py-3 whitespace-nowrap"
  >
    Reserve a Table
  </Button>

  <Button
    as={Link}
    to="/menu"
    variant="outline"
    icon={ShoppingBag}
    iconPosition="left"
    className="flex-1 lg:flex-none justify-center text-[12px] px-2.5 py-2 sm:text-sm lg:text-base sm:px-4 sm:py-2.5 lg:px-6 lg:py-3 whitespace-nowrap"
  >
    Order Online
  </Button>
</div>

          <div
            data-hero-anim
            className="flex flex-nowrap items-center justify-between gap-2 sm:gap-3 w-full lg:w-[40rem] rounded-2xl border border-line bg-white/[0.02] p-3 sm:p-4"
          >
            {BADGES.map((b) => {
              const [firstWord, ...restWords] = b.title.split(' ');
              return (
                <div
                  key={b.title}
                  className="flex min-w-0 flex-1 flex-col items-center justify-center text-center sm:flex-row sm:text-left"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/10 text-gold flex-shrink-0 sm:h-9 sm:w-9">
                    <b.icon size={14} className="sm:w-4 sm:h-4" />
                  </div>
                  <div className="mt-1 leading-tight sm:mt-0 sm:ml-2">
                    <p className="text-[10px] text-white sm:text-sm">
                      {firstWord} {restWords.join(' ')}
                    </p>
                    <p className="hidden text-[10px] text-muted sm:block">
                      {b.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: reservation glass card — desktop only. Mobile uses the modal from bottom nav. */}
        <motion.div
          data-hero-anim
          id="reservation"
          className="hidden lg:block w-full max-w-sm lg:justify-self-end"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard className="p-7">
            <h3 className="font-display text-xl font-semibold mb-1">Reserve Your Table</h3>
            <div className="h-px w-10 bg-gold mb-6" />
            <ReservationForm guests={guests} setGuests={setGuests} idPrefix="hero" />
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}