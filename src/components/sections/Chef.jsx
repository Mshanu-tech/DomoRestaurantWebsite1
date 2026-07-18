import { Award } from 'lucide-react';
import { CHEF } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Chef() {
  const imgRef = useScrollReveal({ type: 'scale' });
  const textRef = useScrollReveal({ type: 'up', delay: 0.1 });

  return (
    <section id="chef" className="section-pad px-6 lg:px-10 bg-bg-secondary/40">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <div ref={imgRef} className="relative aspect-[3/4] max-w-lg mx-auto lg:mx-0 rounded-card overflow-hidden shadow-lift">
          <img
            src={CHEF.image}
            alt={`${CHEF.name}, ${CHEF.title} at Savoria`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="font-display text-2xl font-semibold">{CHEF.name}</p>
            <p className="text-gold text-sm">{CHEF.title}</p>
          </div>
        </div>

        <div ref={textRef}>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold/60" />
            <span className="eyebrow">Meet The Chef</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6">
            Crafted by Passion,<br />Perfected by Experience
          </h2>
          <p className="text-muted leading-relaxed mb-8 max-w-lg">{CHEF.bio}</p>

          <ul className="space-y-4">
            {CHEF.awards.map((award) => (
              <li key={award} className="flex items-center gap-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <Award size={18} />
                </span>
                <span className="text-white/85 text-sm">{award}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
