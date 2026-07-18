import { Star } from 'lucide-react';

export default function Rating({ value = 5, size = 14, showValue = false, reviews }) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rated ${value} out of 5 stars`}>
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < value ? 'fill-gold text-gold' : 'fill-transparent text-white/20'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showValue && <span className="text-xs text-muted ml-1">{value.toFixed(1)}</span>}
      {reviews != null && <span className="text-xs text-muted ml-1">({reviews})</span>}
    </div>
  );
}
