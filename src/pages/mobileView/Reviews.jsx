import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, BadgeCheck, Heart, MoreVertical, PenLine } from 'lucide-react';
import { Link } from 'react-router-dom';

const RATING_SUMMARY = {
  average: 4.8,
  total: 256,
  breakdown: [
    { stars: 5, count: 194 },
    { stars: 4, count: 48 },
    { stars: 3, count: 10 },
    { stars: 2, count: 3 },
    { stars: 1, count: 1 },
  ],
};

const FILTERS = ['All Reviews', '5★', '4★', '3★', '2★', '1★'];

const REVIEWS = [
  {
    id: 1,
    name: 'Anjali Menon',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    verified: true,
    time: '2 days ago',
    rating: 5,
    text: 'Amazing food and a wonderful ambiance. The Pasta Alfredo was absolutely delicious. Will definitely visit again!',
    dish: 'Pasta Alfredo',
    dishImage:
      'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=200&auto=format&fit=crop',
    likes: 12,
  },
  {
    id: 2,
    name: 'Rohit Nair',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    verified: true,
    time: '4 days ago',
    rating: 4,
    text: 'Great place for family dinner. Loved the Grilled Chicken and the service was top-notch.',
    dish: 'Grilled Chicken',
    dishImage:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=200&auto=format&fit=crop',
    likes: 8,
  },
  {
    id: 3,
    name: 'Meera Suresh',
    avatar: 'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?q=80&w=200&auto=format&fit=crop',
    verified: true,
    time: '1 week ago',
    rating: 5,
    text: 'Best pizza in town! The Truffle Pizza is a must-try. Cozy place with friendly staff.',
    dish: 'Truffle Pizza',
    dishImage:
      'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=200&auto=format&fit=crop',
    likes: 15,
  },
];

function Stars({ value, size = 12 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < value ? 'fill-gold text-gold' : 'fill-line text-line'}
        />
      ))}
    </div>
  );
}

function RatingSummary() {
  const maxCount = Math.max(...RATING_SUMMARY.breakdown.map((b) => b.count));
  return (
    <div className="rounded-card border border-line bg-bg-card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-6">
      <div className="flex flex-col items-start sm:items-center shrink-0">
        <p className="font-display text-4xl font-bold text-white">{RATING_SUMMARY.average}</p>
        <Stars value={Math.round(RATING_SUMMARY.average)} size={14} />
        <p className="text-muted text-xs mt-1">({RATING_SUMMARY.total} Reviews)</p>
      </div>

      <div className="flex-1 w-full flex flex-col gap-1.5">
        {RATING_SUMMARY.breakdown.map((b) => (
          <div key={b.stars} className="flex items-center gap-2">
            <span className="text-muted text-xs w-8 shrink-0">{b.stars} ★</span>
            <div className="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
              <div
                className="h-full rounded-full bg-gold"
                style={{ width: `${(b.count / maxCount) * 100}%` }}
              />
            </div>
            <span className="text-muted text-xs w-6 text-right shrink-0">{b.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-card border border-line bg-bg-card p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={review.avatar}
            alt={review.name}
            className="h-10 w-10 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold text-white truncate">{review.name}</p>
              {review.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-medium text-gold shrink-0">
                  <BadgeCheck size={11} /> Verified
                </span>
              )}
            </div>
            <p className="text-muted text-xs mt-0.5">{review.time}</p>
          </div>
        </div>
        <Stars value={review.rating} />
      </div>

      <div className="mt-3 flex items-start gap-3">
        <p className="text-white/80 text-sm leading-relaxed flex-1">{review.text}</p>
        <img
          src={review.dishImage}
          alt={review.dish}
          className="h-14 w-14 rounded-xl object-cover shrink-0"
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
          {review.dish}
        </span>
        <div className="flex items-center gap-4 text-muted">
          <button className="flex items-center gap-1 text-xs hover:text-gold transition-colors">
            <Heart size={14} /> {review.likes}
          </button>
          <button aria-label="More options" className="hover:text-gold transition-colors">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Reviews() {
  const [filter, setFilter] = useState('All Reviews');

  const filtered =
    filter === 'All Reviews'
      ? REVIEWS
      : REVIEWS.filter((r) => r.rating === Number(filter[0]));

  return (
    <div className="min-h-screen bg-bg pt-4 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-xl lg:max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5 sm:mb-8 lg:hidden">
          <Link to="/" className="flex h-9 w-9 items-center justify-center rounded-full border border-line/70 text-white/80 hover:text-gold hover:border-gold/50 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-display text-lg font-semibold tracking-wide">
            Reviews
          </h1>
        </div>

        <div className="mb-8 text-left sm:text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold mb-2">
            What Our Customers Say
          </h2>
          <div className="mx-auto h-px w-14 bg-gold/60 mb-3" />
          <p className="text-muted text-sm sm:text-base">Real people. Real experiences.</p>
        </div>

        <RatingSummary />

        {/* Filters */}
        <div className="mt-6 flex justify-start gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? 'bg-gold text-bg shadow-glow'
                  : 'border border-line text-white/75 hover:border-gold/50 hover:text-gold'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Review list */}
        <motion.div layout className="mt-5 flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Write a review CTA */}
        <div className="mt-6 rounded-card border border-gold/30 bg-gold/10 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
              <PenLine size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">Share your experience</p>
              <p className="text-muted text-xs mt-0.5">Your feedback helps us serve you better.</p>
            </div>
          </div>
          <button className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-bg hover:bg-gold/90 transition-colors">
            Write a Review
          </button>
        </div>
      </div>
    </div>
  );
}