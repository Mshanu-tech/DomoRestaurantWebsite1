import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, ShoppingBag, Leaf, Star, Truck, Calendar, Clock } from 'lucide-react';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';

const BADGES = [
  { icon: Leaf, title: 'Fresh Ingredients', subtitle: 'Daily & Locally Sourced' },
  { icon: Star, title: '4.9 Google Rating', subtitle: 'From 230+ Reviews' },
  { icon: Truck, title: 'Fast Delivery', subtitle: '30–45 Minutes' },
];

const GUEST_OPTIONS = [2, 4, 6, 8];

/** Ambient embers drifting upward behind the hero content — the signature motif. */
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
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/60" />
      </div>

      <EmberField />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-10 lg:py-0 lg:min-h-screen">
        {/* Left: copy */}
        <div className="max-w-xl">
          <p data-hero-anim className="font-display italic text-gold text-lg mb-4">
            Welcome to Savoria
          </p>
          <h1 data-hero-anim className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
            Taste the <span className="text-gradient-gold animate-shimmer bg-[length:200%_auto]">Excellence</span>
          </h1>
          <p data-hero-anim className="text-muted text-base lg:text-lg leading-relaxed mb-8 max-w-md">
            Where every dish tells a story of passion, crafted with the finest ingredients and a decade of culinary devotion.
          </p>
          <div data-hero-anim className="flex flex-wrap gap-4 mb-10">
            <Button as="a" href="#reservation" size="lg" icon={ArrowRight}>
              Reserve a Table
            </Button>
            <Button as="a" href="#order" variant="outline" size="lg" icon={ShoppingBag} iconPosition="left">
              Order Online
            </Button>
          </div>

          <div data-hero-anim className="flex flex-wrap gap-3 sm:gap-4 rounded-2xl border border-line bg-white/[0.02] p-4">
            {BADGES.map((b) => (
              <div key={b.title} className="flex items-center gap-3 pr-4 last:pr-0 border-r last:border-none border-line/60">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold flex-shrink-0">
                  <b.icon size={18} />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-white">{b.title}</p>
                  <p className="text-xs text-muted">{b.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: reservation glass card */}
        <motion.div
          data-hero-anim
          className="justify-self-center lg:justify-self-end w-full max-w-sm"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard className="p-7">
            <h3 className="font-display text-xl font-semibold mb-1">Reserve Your Table</h3>
            <div className="h-px w-10 bg-gold mb-6" />

            <label className="block text-xs text-muted mb-1.5" htmlFor="hero-date">Date</label>
            <div className="relative mb-4">
              <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
              <input
                id="hero-date"
                type="date"
                defaultValue="2026-05-24"
                className="w-full rounded-xl border border-line bg-white/[0.03] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-gold [color-scheme:dark]"
              />
            </div>

            <label className="block text-xs text-muted mb-1.5" htmlFor="hero-time">Time</label>
            <div className="relative mb-4">
              <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
              <input
                id="hero-time"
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
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
