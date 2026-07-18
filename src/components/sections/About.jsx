import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Button from '../ui/Button';

export default function About() {
  const imgRef = useScrollReveal({ type: 'scale' });
  const textRef = useScrollReveal({ type: 'up', delay: 0.15 });

  return (
    <section id="about" className="section-pad px-6 lg:px-10 bg-bg-secondary/40">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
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
          <Button as="a" href="#chef" variant="outline" icon={ArrowRight}>
            Read Our Story
          </Button>
        </div>
      </div>
    </section>
  );
}
