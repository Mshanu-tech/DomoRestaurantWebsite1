import React from "react";
import { Leaf, ChefHat, Users, Home, UtensilsCrossed, ShoppingCart, User } from "lucide-react";

/**
 * Savoria — About Us Page
 * Matches the dark / gold luxury-restaurant aesthetic used across the app.
 */

const FEATURES = [
  { icon: Leaf, label: "Fresh\nIngredients" },
  { icon: ChefHat, label: "Expert\nChefs" },
  { icon: Users, label: "Happy\nCustomers" },
];

function FeatureBadge({ icon: Icon, label }) {
  const [line1, line2] = label.split("\n");
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/5">
        <Icon size={22} className="text-amber-400" strokeWidth={1.75} />
      </div>
      <p className="text-center text-[12px] leading-tight text-neutral-300">
        {line1}
        <br />
        {line2}
      </p>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, badge }) {
  return (
    <button className="relative flex flex-col items-center gap-1">
      <div className="relative">
        <Icon
          size={20}
          className={active ? "text-amber-400" : "text-neutral-500"}
          strokeWidth={1.75}
        />
        {badge && (
          <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[9px] font-semibold text-neutral-950">
            {badge}
          </span>
        )}
      </div>
      <span className={`text-[10px] ${active ? "text-amber-400" : "text-neutral-500"}`}>
        {label}
      </span>
    </button>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col bg-neutral-950 px-4 pb-24 pt-20 sm:px-6 sm:pt-24 lg:px-10">
      {/* Header */}
      <div className="px-2 pb-6 pt-2 text-center sm:px-0">
        <h1 className="font-serif text-3xl text-neutral-50">About Us</h1>
        <div className="mt-3 flex items-center justify-center gap-2 text-amber-500/70">
          <span className="h-px w-6 bg-amber-500/40" />
          <span className="text-xs">✦</span>
          <span className="h-px w-6 bg-amber-500/40" />
        </div>
        <p className="mt-3 text-sm text-neutral-400">
          Passion for food, love for people.
        </p>
      </div>

      {/* Hero image */}
      <div className="px-2 sm:px-0">
        <div className="h-48 w-full overflow-hidden rounded-2xl sm:h-56">
          <img
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1000&auto=format&fit=crop"
            alt="Chef at work in the Savoria kitchen"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Our Story */}
      <div className="px-2 pt-6 sm:px-0 sm:pt-7">
        <h2 className="font-serif text-xl text-amber-400">Our Story</h2>
        <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-400">
          Savoria was born out of a simple idea — to bring people together
          through exceptional food and memorable experiences. Every dish we
          serve is crafted with passion, quality ingredients, and a touch of
          love.
        </p>
      </div>

      {/* Feature badges */}
      <div className="mt-8 flex flex-wrap items-start justify-around gap-4 px-2 sm:px-0">
        {FEATURES.map((f) => (
          <FeatureBadge key={f.label} icon={f.icon} label={f.label} />
        ))}
      </div>

      {/* Bottom nav */}
      <div className="fixed inset-x-0 bottom-0 mx-auto flex w-full max-w-[420px] items-center justify-around border-t border-neutral-800/80 bg-neutral-950/95 px-4 py-3 backdrop-blur">
        <NavItem icon={Home} label="Home" />
        <NavItem icon={UtensilsCrossed} label="Menu" />
        <NavItem icon={ShoppingCart} label="Cart" badge={2} />
        <NavItem icon={User} label="Profile" active />
      </div>
    </div>
  );
}