import React from "react";
import {
  Leaf,
  ChefHat,
  Users,
  Award,
  Home,
  UtensilsCrossed,
  ShoppingCart,
  User,
  Quote,
  Wheat,
} from "lucide-react";

/**
 * Savoria — About Us Page
 * Dark / gold luxury-restaurant aesthetic, fully responsive:
 *  - Mobile  (< 640px):  single column, sticky bottom tab bar
 *  - Tablet  (640–1024): wider single column, larger imagery
 *  - Desktop (>= 1024):  split hero, top nav, multi-column grids, no bottom bar
 */

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

const FEATURES = [
  { icon: Leaf, title: "Fresh Ingredients", copy: "Sourced daily from local growers and fishers." },
  { icon: ChefHat, title: "Expert Chefs", copy: "Two decades of craft behind every plate." },
  { icon: Users, title: "Happy Guests", copy: "12,000+ tables served, one story at a time." },
  { icon: Award, title: "Award Winning", copy: "Named Best Fine Dining, Kerala Culinary Guild." },
];

const STATS = [
  { value: "14", label: "Years Open" },
  { value: "32", label: "Signature Dishes" },
  { value: "9", label: "Chefs on Staff" },
  { value: "5", label: "Awards Earned" },
];

const TEAM = [
  { icon: ChefHat, name: "Arjun Menon", role: "Executive Chef" },
  { icon: ChefHat, name: "Leela Nair", role: "Head Pastry Chef" },
  { icon: ChefHat, name: "Rohan Das", role: "Sous Chef" },
];

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-2 text-amber-500/70">
      <span className="h-px w-6 bg-amber-500/40" />
      <span className="text-xs">✦</span>
      <span className="h-px w-6 bg-amber-500/40" />
    </div>
  );
}

function FeatureCard({ icon: Icon, title, copy }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-neutral-800/80 bg-neutral-900/40 px-5 py-6 text-center transition-colors hover:border-amber-500/30 lg:items-start lg:text-left">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/5">
        <Icon size={22} className="text-amber-400" strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-sm font-medium text-neutral-100">{title}</p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-400">{copy}</p>
      </div>
    </div>
  );
}

function StatBlock({ value, label }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 px-4 py-2 text-center">
      <span className="font-serif text-3xl text-amber-400 sm:text-4xl">{value}</span>
      <span className="text-[11px] uppercase tracking-wider text-neutral-500 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

function TeamCard({ icon: Icon, name, role }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-transparent">
        <Icon size={30} className="text-amber-400" strokeWidth={1.5} />
      </div>
      <div>
        <p className="font-serif text-base text-neutral-50">{name}</p>
        <p className="text-xs uppercase tracking-wider text-amber-500/70">{role}</p>
      </div>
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

function TopNavLink({ label, active }) {
  return (
    <button
      className={`text-sm transition-colors ${
        active ? "text-amber-400" : "text-neutral-400 hover:text-neutral-100"
      }`}
    >
      {label}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-950 pb-24 lg:pb-0">
      {/* Desktop top nav */}
      {/* <header className="sticky top-0 z-20 hidden border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-10 py-5">
          <span className="flex items-center gap-2 font-serif text-xl tracking-wide text-neutral-50">
            <Wheat size={20} className="text-amber-400" />
            Savoria
          </span>
          <nav className="flex items-center gap-8">
            <TopNavLink label="Home" />
            <TopNavLink label="Menu" />
            <TopNavLink label="About" active />
            <TopNavLink label="Reservations" />
          </nav>
          <button className="rounded-full bg-amber-400 px-5 py-2 text-sm font-medium text-neutral-950 transition-opacity hover:opacity-90">
            Reserve a Table
          </button>
        </div>
      </header> */}

      <div className="mx-auto w-full max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-32">
        {/* ---------------- Hero ---------------- */}
        <section className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Text */}
          <div className="px-2 text-center sm:px-0 lg:order-2 lg:text-left">
            <h1 className="font-serif text-3xl text-neutral-50 sm:text-4xl lg:text-5xl">
              About Us
            </h1>
            <div className="mt-3 flex justify-center lg:justify-start">
              <SectionDivider />
            </div>
            <p className="mt-3 text-sm text-neutral-400 sm:text-base lg:mt-5 lg:max-w-md lg:text-[15px] lg:leading-relaxed">
              Passion for food, love for people. Savoria brings guests together
              around a table set with honest ingredients, patient craft, and
              genuine hospitality.
            </p>
            <button className="mt-6 rounded-full bg-amber-400 px-6 py-2.5 text-sm font-medium text-neutral-950 transition-opacity hover:opacity-90 lg:mt-8">
              Reserve a Table
            </button>
          </div>

          {/* Image */}
          <div className="mt-6 px-2 sm:px-0 lg:order-1 lg:mt-0">
            <div className="h-48 w-full overflow-hidden rounded-2xl sm:h-56 lg:h-[420px] lg:rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1200&auto=format&fit=crop"
                alt="Chef at work in the Savoria kitchen"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ---------------- Our Story ---------------- */}
        <section className="mt-10 px-2 sm:px-0 lg:mt-24 lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-xl text-amber-400 lg:text-2xl">Our Story</h2>
            <div className="mt-2 h-px w-10 bg-amber-500/40 lg:mt-3" />
          </div>
          <div className="mt-3 space-y-4 lg:mt-0">
            <p className="text-[13.5px] leading-relaxed text-neutral-400 lg:text-[15px]">
              Savoria was born out of a simple idea — to bring people together
              through exceptional food and memorable experiences. Every dish
              we serve is crafted with passion, quality ingredients, and a
              touch of love.
            </p>
            <p className="hidden text-[15px] leading-relaxed text-neutral-400 lg:block">
              What began as a single family kitchen in 2011 has grown into a
              dining room where regulars and first-time guests sit side by
              side. We still shop the same morning markets, still write the
              menu by hand, and still believe the best meals are the ones
              shared slowly.
            </p>
          </div>
        </section>

        {/* ---------------- Stats strip ---------------- */}
        <section className="mt-10 rounded-2xl border border-neutral-800/80 bg-neutral-900/40 px-2 py-5 sm:px-4 lg:mt-20 lg:px-8 lg:py-8">
          <div className="flex divide-x divide-neutral-800">
            {STATS.map((s) => (
              <StatBlock key={s.label} {...s} />
            ))}
          </div>
        </section>

        {/* ---------------- Feature cards ---------------- */}
        <section className="mt-10 px-2 sm:px-0 lg:mt-20">
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-xl text-amber-400 lg:text-2xl">What We Stand For</h2>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:mt-8 lg:grid-cols-4 lg:gap-6">
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </section>

        {/* ---------------- Philosophy quote (signature element) ---------------- */}
        <section className="mt-10 px-2 sm:px-0 lg:mt-24">
          <div className="relative mx-auto max-w-2xl rounded-2xl border border-amber-500/20 bg-gradient-to-b from-amber-500/[0.06] to-transparent px-6 py-8 text-center lg:px-12 lg:py-12">
            <Quote size={26} className="mx-auto text-amber-400/60" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-lg italic leading-relaxed text-neutral-100 lg:text-2xl">
              "A great table asks nothing of its guests but their time —
              everything else, we take care of."
            </p>
            <p className="mt-4 text-xs uppercase tracking-wider text-amber-500/70">
              Arjun Menon, Executive Chef
            </p>
          </div>
        </section>

        {/* ---------------- Team ---------------- */}
        <section className="mt-10 px-2 sm:px-0 lg:mt-24">
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-xl text-amber-400 lg:text-2xl">Meet the Team</h2>
            <p className="mt-2 text-[13px] text-neutral-500 lg:text-sm">
              The hands behind every plate that leaves our kitchen.
            </p>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-4 sm:gap-6 lg:mt-10 lg:max-w-2xl lg:gap-10">
            {TEAM.map((t) => (
              <TeamCard key={t.name} {...t} />
            ))}
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section className="mt-12 px-2 pb-4 text-center sm:px-0 lg:mt-24 lg:pb-16">
          <h2 className="font-serif text-2xl text-neutral-50 lg:text-3xl">
            Come Taste the Story
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-neutral-400 lg:max-w-md">
            Reserve a table and let us take care of the rest.
          </p>
          <button className="mt-5 rounded-full bg-amber-400 px-7 py-2.5 text-sm font-medium text-neutral-950 transition-opacity hover:opacity-90">
            Reserve a Table
          </button>
        </section>
      </div>

      {/* Bottom nav — mobile / tablet only */}
      <div className="fixed inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-[420px] items-center justify-around border-t border-neutral-800/80 bg-neutral-950/95 px-4 py-3 backdrop-blur lg:hidden">
        <NavItem icon={Home} label="Home" />
        <NavItem icon={UtensilsCrossed} label="Menu" />
        <NavItem icon={ShoppingCart} label="Cart" badge={2} />
        <NavItem icon={User} label="Profile" active />
      </div>
    </div>
  );
}