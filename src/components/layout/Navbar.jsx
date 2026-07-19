import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu as MenuIcon, X, ChefHat } from 'lucide-react';
import { NAV_LINKS, CONTACT } from '../../data/content';
import Button from '../ui/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-premium ${
        scrolled ? 'bg-bg/85 backdrop-blur-xl border-b border-line py-3' : 'bg-transparent py-4 lg:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-8xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Mobile: hamburger on the left */}
        <button
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden text-white p-2 -ml-2"
        >
          {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>

        <Link to="/" className="flex items-center gap-2 group lg:mr-0 mx-auto lg:mx-0">
          <ChefHat size={22} className="text-gold lg:!w-[26px] lg:!h-[26px]" strokeWidth={1.5} />
          <div className="leading-none">
            <span className="block font-display text-lg lg:text-xl font-semibold tracking-wide text-white">
              Savoria
            </span>
            <span className="block text-[8px] lg:text-[9px] tracking-[0.3em] lg:tracking-[0.35em] text-muted uppercase">
              Restaurant
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
<nav className="hidden lg:flex items-center gap-9">
  {NAV_LINKS.map((link) => (
    <Link
      key={link.label}
      to={link.href}
      className="relative text-sm font-medium text-white/85 hover:text-gold transition-colors duration-300 group"
    >
      {link.label}

      <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 ease-premium group-hover:w-full" />
    </Link>
  ))}
</nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-white/85 hover:text-gold transition-colors">
            <Phone size={16} className="text-gold" />
            {CONTACT.phone}
          </a>
          <Button as="a" href="/#reservation" size="md">
            Reserve a Table
          </Button>
        </div>

        {/* Mobile: phone icon on the right */}
        <a
          href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
          aria-label="Call restaurant"
          className="lg:hidden text-gold p-2 -mr-2"
        >
          <Phone size={20} />
        </a>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-bg/98 backdrop-blur-xl border-t border-line"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
{NAV_LINKS.map((link) => (
  <Link
    key={link.label}
    to={link.href}
    onClick={() => setMobileOpen(false)}
    className="py-3 text-lg font-display text-white/90 border-b border-white/5 last:border-none"
  >
    {link.label}
  </Link>
))}
              
<a
  href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
  className="flex items-center gap-2 py-3 text-sm text-white/85"
>
                <Phone size={16} className="text-gold" />
                {CONTACT.phone}
              </a>
              <Button as="a" href="/#reservation" onClick={() => setMobileOpen(false)} className="mt-3 w-full">
                Reserve a Table
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}