import { useEffect, useState } from 'react';
import { Home, UtensilsCrossed, CalendarCheck, ShoppingBag, Menu as MoreIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const ICONS = {
  home: Home,
  menu: UtensilsCrossed,
  book: CalendarCheck,
  order: ShoppingBag,
  more: MoreIcon,
};

const TABS = [
  { key: 'home', label: 'Home', href: '#home' },
  { key: 'menu', label: 'Menu', href: '#menu' },
  { key: 'book', label: 'Book', href: '#reservation' },
  { key: 'order', label: 'Order', href: '#order' },
  { key: 'more', label: 'More', href: '#contact' },
];

/**
 * Fixed bottom tab bar for mobile — mirrors native-app patterns so the
 * restaurant feels like a product, not a scrolling brochure.
 */
export default function MobileBottomNav() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.key === 'more' ? 'contact' : t.href.slice(1)));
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

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-xl border-t border-line safe-bottom"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {TABS.map((tab) => {
          const Icon = ICONS[tab.key];
          const isActive = active === tab.key;
          return (
            <a
              key={tab.key}
              href={tab.href}
              className="relative flex flex-col items-center gap-1 px-3 py-1.5 min-w-[56px]"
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
            </a>
          );
        })}
      </div>
    </nav>
  );
}
