// import { Cloche, UtensilsCrossed, Users, Star } from "lucide-react";
import { STATS } from "../../data/content";
import { useCountUp } from "../../hooks/useCountUp";

import {
  ChefHat,
  UtensilsCrossed,
  UsersRound,
  Star,
} from "lucide-react";

const ICONS = {
  "Years Experience": ChefHat,
  "Special Dishes": UtensilsCrossed,
  "Happy Customers": UsersRound,
  "Google Rating": Star,
};

function StatItem({ stat, isLast }) {
  const [ref, value] = useCountUp(stat.value, {
    decimal: stat.decimal,
  });

  const Icon = ICONS[stat.label];

  return (
    <div
      ref={ref}
      className={`flex-1 flex items-center gap-3 sm:gap-5 px-4 py-5 sm:px-8 sm:py-7 border-b border-line last:border-b-0 lg:border-b-0 ${
        !isLast ? "lg:border-r border-line" : ""
      }`}
    >
      {/* Icon */}
      <div className="flex h-11 w-11 sm:h-14 sm:w-14 flex-shrink-0 items-center justify-center rounded-full bg-[#1b1712] border border-[#3b2d12]">
        <Icon
          size={24}
          strokeWidth={1.8}
          className="text-[#D4AF37] sm:w-[30px] sm:h-[30px]"
        />
      </div>

      {/* Content */}
      <div>
        <h3 className="font-display text-2xl sm:text-4xl font-bold leading-none">
          <span className="text-white">
            {stat.decimal ? value.toFixed(1) : value.toLocaleString()}
          </span>
          <span className="text-[#D4AF37]">{stat.suffix}</span>
        </h3>

        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted">
          {stat.label}
        </p>
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative -mt-10 sm:-mt-16 z-20 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-2xl border border-[#3b2d12] bg-[#111111]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-2 lg:flex lg:flex-row">
          {STATS.map((s, i) => (
            <StatItem
              key={s.label}
              stat={s}
              isLast={i === STATS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}