import { ChefHat, Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';
import { CONTACT, GALLERY_IMAGES } from '../../data/content';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-line pt-16 pb-28 lg:pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <ChefHat size={24} className="text-gold" strokeWidth={1.5} />
              <span className="font-display text-lg font-semibold">Savoria</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              A fine dining experience with a perfect blend of taste, quality, and excellent service.
            </p>
            <div className="flex gap-3 mt-5">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-white/70 hover:border-gold hover:text-gold hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-muted hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Opening Hours</h4>
            <ul className="space-y-3">
              {CONTACT.hours.map((h) => (
                <li key={h.days} className="text-sm text-muted">
                  <span className="block text-white/85">{h.days}</span>
                  {h.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Instagram grid */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Instagram</h4>
            <div className="grid grid-cols-3 gap-2 max-w-[180px]">
              {GALLERY_IMAGES.slice(0, 6).map((g) => (
                <div key={g.id} className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={g.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Newsletter</h4>
            <p className="text-sm text-muted mb-4">Subscribe to get special offers and updates.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center rounded-full border border-line bg-white/[0.03] p-1 pl-4"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                aria-label="Email address"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none min-w-0"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gold text-bg hover:bg-gold-hover transition-colors"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">© 2026 Savoria Restaurant. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-muted">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
