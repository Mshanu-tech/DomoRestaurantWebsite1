import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Button from '../ui/Button';

export default function About() {
  const imgRef = useScrollReveal({ type: 'scale' });
  const textRef = useScrollReveal({ type: 'up', delay: 0.15 });

  return (
    <section id="about" className="section-pad px-4 sm:px-6 lg:px-10 bg-bg-secondary/40 pb-20 sm:pb-24 lg:pb-0">
      {/* MOBILE / TABLET — compact card, same treatment as the special dishes card. Hidden at lg+. */}
      <div className="lg:hidden mx-auto w-full max-w-[34rem] sm:max-w-2xl">
        <div className="flex items-center gap-3 mb-3 sm:mb-4">
          <span className="h-px w-8 bg-gold/60" />
          <span className="eyebrow">About Us</span>
        </div>

        <div className="bg-bg-card rounded-card p-3 sm:p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5 border border-line">
          <img
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=900&auto=format&fit=crop"
            alt="Executive chef plating a signature dish in the Savoria kitchen"
            loading="lazy"
            className="w-full h-48 sm:w-32 sm:h-32 rounded-xl object-cover shrink-0"
          />

          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg sm:text-2xl font-semibold leading-tight text-white">
              A Place for Food Lovers
            </h3>
            <p className="text-muted text-sm sm:text-base leading-snug mt-1.5 sm:mt-2">
              We craft every dish with passion and perfection.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-gold text-sm sm:text-base font-medium mt-3 sm:mt-4 hover:text-gold/80 transition-colors"
            >
              Read More
              <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
            </Link>
          </div>
        </div>
      </div>

      {/* DESKTOP — original design, unchanged. Only visible at lg+. */}
      <div className="hidden lg:grid mx-auto max-w-6xl xl:max-w-7xl grid-cols-[0.95fr_1.05fr] gap-14 items-center">
        <div ref={imgRef} className="relative">
          <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-card overflow-hidden shadow-lift">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=900&auto=format&fit=crop"
              alt="Executive chef plating a signature dish in the Savoria kitchen"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 lg:-right-8 hidden sm:block rounded-2xl border border-line bg-bg-card/90 backdrop-blur-xl p-5 shadow-soft">
            <p className="font-display text-3xl font-bold text-gold">15+</p>
            <p className="text-xs text-muted">Years of Craft</p>
          </div>
        </div>

        <div ref={textRef}>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold/60" />
            <span className="eyebrow">About Us</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6">
            A Place for Food Lovers
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            At Savoria, we believe that good food brings people together. Our chefs craft every dish with
            passion and perfection, sourcing the finest seasonal ingredients from trusted local growers. Come
            and experience the true taste of happiness — one plate at a time.
          </p>
          <p className="font-display italic text-2xl text-gold mb-1">John Matthew</p>
          <p className="text-sm text-muted mb-8">Executive Chef</p>
          <Button as={Link} to="/about" variant="outline" icon={ArrowRight}>
            Read Our Story
          </Button>
        </div>
      </div>
    </section>
  );
}