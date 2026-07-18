import { FEATURED_DISHES } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';

function FeaturedRow({ dish, reversed }) {
  const ref = useScrollReveal({ type: 'up' });
  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
        reversed ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div className="relative aspect-[16/10] rounded-card overflow-hidden group shadow-soft">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
      <div>
        <h3 className="font-display text-3xl font-semibold mb-4">{dish.name}</h3>
        <p className="text-muted leading-relaxed mb-6 max-w-md">{dish.description}</p>
        <div className="flex items-center gap-6">
          <span className="font-display text-3xl font-bold text-gold">${dish.price.toFixed(2)}</span>
          <Button variant="outline" icon={ArrowRight}>Order Now</Button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedDishes() {
  return (
    <section className="section-pad px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Chef's Selection"
          title="Featured Dishes"
          description="Signature plates our guests return for, again and again."
          align="center"
        />
        <div className="mt-16 flex flex-col gap-20">
          {FEATURED_DISHES.map((dish, i) => (
            <FeaturedRow key={dish.id} dish={dish} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
