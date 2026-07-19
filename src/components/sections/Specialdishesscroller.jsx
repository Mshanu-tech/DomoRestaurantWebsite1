import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Plus } from "lucide-react";

// Swap these image URLs for your own dish photography.
const DISHES = [
  {
    id: 1,
    name: "Creamy Alfredo Pasta",
    rating: 5,
    reviews: 120,
    price: 12.99,
    img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Smoky BBQ Ribs",
    rating: 5,
    reviews: 98,
    price: 16.5,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Truffle Mushroom Risotto",
    rating: 4,
    reviews: 76,
    price: 14.25,
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Grilled Salmon Fillet",
    rating: 5,
    reviews: 143,
    price: 18.0,
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Classic Margherita Pizza",
    rating: 5,
    reviews: 210,
    price: 11.5,
    img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Spicy Korean Fried Chicken",
    rating: 4,
    reviews: 87,
    price: 13.75,
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Beef Ramen Bowl",
    rating: 5,
    reviews: 132,
    price: 15.25,
    img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Chocolate Lava Cake",
    rating: 5,
    reviews: 165,
    price: 8.5,
    img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop",
  },
];

const AUTO_SCROLL_MS = 3200;

export default function SpecialDishesScroller() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const isHovering = useRef(false);
  const isDragging = useRef(false);

  const scrollToIndex = useCallback((index) => {
    const card = cardRefs.current[index];
    const track = trackRef.current;
    if (!card || !track) return;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });
  }, []);

  // Autoplay — advances one card at a time, on mobile AND desktop.
  // Works everywhere because the track always overflows: mobile shows
  // ~1 card at a time, desktop shows 4, but there are 8 dishes total.
  useEffect(() => {
    const timer = setInterval(() => {
      if (isHovering.current || isDragging.current) return;
      const track = trackRef.current;
      if (!track) return;

      // Stop advancing once we've scrolled as far right as possible,
      // then loop back to the start.
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

      setActive((prev) => {
        const next = atEnd ? 0 : Math.min(prev + 1, DISHES.length - 1);
        scrollToIndex(next);
        return next;
      });
    }, AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [scrollToIndex]);

  // Keep `active` dot in sync with manual scrolling/dragging
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const trackCenter = track.scrollLeft + track.offsetWidth / 2;
        let closest = 0;
        let closestDist = Infinity;
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const dist = Math.abs(cardCenter - trackCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closest = i;
          }
        });
        setActive(closest);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="w-full bg-[#141110] flex items-start justify-center py-12 px-4 sm:px-6 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section header */}
        <div className="flex items-center justify-between mb-4 md:mb-6 px-1">
          <h2 className="text-white text-xl md:text-3xl font-semibold tracking-tight">
            Our Special Dishes
          </h2>
          <button
            onClick={() => navigate("/menu")}
            className="text-[#e0a940] text-sm md:text-base font-medium hover:text-[#f3bd5c] transition-colors"
          >
            View All
          </button>
        </div>

        {/*
          Single horizontally-scrolling, auto-advancing track at every
          breakpoint. Card width controls how many are visible at once:
          mobile ~1 card (with a peek of the next), tablet 2, desktop
          exactly 4 in one row — never wraps to a second row.
        */}
        <div
          ref={trackRef}
          onMouseEnter={() => (isHovering.current = true)}
          onMouseLeave={() => (isHovering.current = false)}
          onPointerDown={() => (isDragging.current = true)}
          onPointerUp={() => (isDragging.current = false)}
          className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-1 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {DISHES.map((dish, i) => (
            <div
              key={dish.id}
              ref={(el) => (cardRefs.current[i] = el)}
              className="snap-start shrink-0 w-[85%] sm:w-[calc(50%-8px)] lg:w-[calc(25%-18px)]"
            >
              <DishCard dish={dish} />
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-1.5 mt-4">
          {DISHES.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to dish ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === i ? "w-5 bg-[#e0a940]" : "w-1.5 bg-[#4a4340]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DishCard({ dish }) {
  return (
    <div className="bg-[#1d1917] rounded-2xl p-2.5 md:p-4 flex items-center sm:flex-col sm:items-stretch gap-3 sm:gap-0 border border-[#2a2422] h-full">
      {/* Fixed aspect ratio keeps every image the same shape, so cards
          never grow or shrink based on a particular photo's dimensions. */}
      <img
        src={dish.img}
        alt={dish.name}
        className="w-24 h-24 sm:w-full sm:h-auto sm:aspect-[4/3] rounded-xl object-cover shrink-0"
        draggable={false}
      />
      <div className="flex-1 min-w-0 sm:mt-4 flex flex-col">
        <h3 className="text-white font-semibold text-[15px] md:text-lg leading-tight line-clamp-1">
          {dish.name}
        </h3>
        <div className="flex items-center gap-1 mt-1.5 md:mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className={`md:w-4 md:h-4 ${
                i < dish.rating
                  ? "fill-[#e0a940] text-[#e0a940]"
                  : "fill-[#3a3432] text-[#3a3432]"
              }`}
            />
          ))}
          <span className="text-[#8a827d] text-xs md:text-sm ml-1">
            ({dish.reviews})
          </span>
        </div>
        <div className="flex items-center justify-between mt-2 md:mt-3 sm:mt-auto">
          <span className="text-white font-semibold text-base md:text-xl">
            ${dish.price.toFixed(2)}
          </span>
          <button
            aria-label={`Add ${dish.name} to cart`}
            className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#e0a940] flex items-center justify-center hover:bg-[#f3bd5c] active:scale-95 transition-all shrink-0"
          >
            <Plus
              size={16}
              strokeWidth={2.5}
              className="text-[#1d1917] md:w-5 md:h-5"
            />
          </button>
        </div>
      </div>
    </div>
  );
}