import { STATS } from '../../data/content';
import { useCountUp } from '../../hooks/useCountUp';

function StatItem({ stat, isLast }) {
  const [ref, value] = useCountUp(stat.value, { decimal: stat.decimal });
  return (
    <div ref={ref} className={`flex-1 px-6 py-8 lg:py-0 text-center lg:text-left ${!isLast ? 'lg:border-r border-line' : ''}`}>
      <p className="font-display text-4xl lg:text-5xl font-bold text-gradient-gold mb-2">
        {stat.decimal ? value.toFixed(1) : value.toLocaleString()}
        <span className="text-white">{stat.suffix}</span>
      </p>
      <p className="text-sm text-muted tracking-wide">{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative -mt-16 z-20 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl rounded-card border border-line bg-bg-card/90 backdrop-blur-xl shadow-lift flex flex-col lg:flex-row divide-y lg:divide-y-0 divide-line">
        {STATS.map((s, i) => (
          <StatItem key={s.label} stat={s} isLast={i === STATS.length - 1} />
        ))}
      </div>
    </section>
  );
}
