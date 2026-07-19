import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, UtensilsCrossed, CalendarCheck, Star, Menu as MoreIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReservationModal } from '../sections/Hero';

const ICONS = {
  home: Home,
  menu: UtensilsCrossed,
  book: CalendarCheck,
  reviews: Star,
  more: MoreIcon,
};

const TABS = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'menu', label: 'Menu', href: '/menu' },
  { key: 'book', label: 'Book', href: '#reservation' },
  { key: 'reviews', label: 'Reviews', href: '/reviews' },
  { key: 'more', label: 'More', href: '/contact' },
];

/**
 * Fixed bottom tab bar for mobile — mirrors native-app patterns so the
 * restaurant feels like a product, not a scrolling brochure.
 * The "Book" tab opens a reservation modal instead of navigating, since
 * the reservation card only exists in the DOM on desktop.
 */
export default function MobileBottomNav() {
  const navigate = useNavigate();
  const [active, setActive] = useState('home');
  const [showReservation, setShowReservation] = useState(false);

  useEffect(() => {
    const sections = TABS
      .filter((t) => t.key !== 'book')
      .map((t) => document.getElementById(t.key === 'more' ? 'contact' : t.href.slice(1)));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const match = TABS.find((t) => t.href.slice(1) === id);
            if (match) setActive(match.key);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleTabClick = (e, tab) => {
    if (tab.key === 'book') {
      e.preventDefault();
      setActive('book');
      setShowReservation(true);
      return;
    }

    e.preventDefault();
    setActive(tab.key);

    if (tab.href.startsWith('#')) {
      const targetId = tab.href.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    navigate(tab.href);
  };

  return (
    <>
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-xl border-t border-line safe-bottom"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around px-1 py-2">
          {TABS.map((tab) => {
            const Icon = ICONS[tab.key];
            const isActive = active === tab.key;
            return (
              <button
                type="button"
                key={tab.key}
                onClick={(e) => handleTabClick(e, tab)}
                className="relative flex flex-col items-center gap-1 px-2 sm:px-3 py-1.5 min-w-[52px] sm:min-w-[56px]"
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute -top-5 h-11 w-11 rounded-full bg-gold shadow-glow"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${isActive ? '-translate-y-4' : ''} transition-transform duration-300`}>
                  <Icon size={20} className={isActive ? 'text-bg' : 'text-white/70'} strokeWidth={2} />
                </span>
                <span className={`text-[10px] font-medium ${isActive ? 'text-gold mt-2' : 'text-white/60'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <AnimatePresence>
        {showReservation && (
          <ReservationModal open={showReservation} onClose={() => setShowReservation(false)} />
        )}
      </AnimatePresence>
    </>
  );
}