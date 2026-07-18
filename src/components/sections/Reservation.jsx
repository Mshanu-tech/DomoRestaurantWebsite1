import { useState } from 'react';
import { Calendar, Clock, Users, ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const GUEST_OPTIONS = [2, 4, 6, 8, '10+'];

export default function Reservation() {
  const [guests, setGuests] = useState(4);
  const imgRef = useScrollReveal({ type: 'scale' });
  const formRef = useScrollReveal({ type: 'up', delay: 0.1 });

  return (
    <section id="reservation" className="section-pad px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Reservation"
          title="Book Your Table"
          description="Reserve your spot for an unforgettable evening. We hold every table for 15 minutes past the booked time."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-card overflow-hidden shadow-lift border border-line">
          <div ref={imgRef} className="relative min-h-[320px] lg:min-h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=1200&auto=format&fit=crop"
              alt="Elegant dining room set for reservations at Savoria"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent lg:bg-gradient-to-r" />
          </div>

          <div ref={formRef} className="glass p-8 sm:p-12 flex flex-col justify-center">
            <h3 className="font-display text-2xl font-semibold mb-1">Reserve Your Table</h3>
            <p className="text-sm text-muted mb-8">Fill in your details and we'll confirm within minutes.</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-name" className="block text-xs text-muted mb-1.5">Full Name</label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-line bg-white/[0.03] py-3 px-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="block text-xs text-muted mb-1.5">Phone Number</label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    placeholder="+91 00000 00000"
                    className="w-full rounded-xl border border-line bg-white/[0.03] py-3 px-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-date" className="block text-xs text-muted mb-1.5">Date</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
                    <input
                      id="res-date"
                      type="date"
                      required
                      className="w-full rounded-xl border border-line bg-white/[0.03] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-gold [color-scheme:dark]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="res-time" className="block text-xs text-muted mb-1.5">Time</label>
                  <div className="relative">
                    <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
                    <input
                      id="res-time"
                      type="time"
                      required
                      className="w-full rounded-xl border border-line bg-white/[0.03] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-gold [color-scheme:dark]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs text-muted mb-2">
                  <Users size={13} /> Guests
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Number of guests">
                  {GUEST_OPTIONS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuests(g)}
                      aria-pressed={guests === g}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                        guests === g
                          ? 'border-gold bg-gold text-bg'
                          : 'border-line text-white/80 hover:border-gold/60'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="res-notes" className="block text-xs text-muted mb-1.5">Special Requests (optional)</label>
                <textarea
                  id="res-notes"
                  rows={2}
                  placeholder="Anniversary, allergies, seating preference…"
                  className="w-full resize-none rounded-xl border border-line bg-white/[0.03] py-3 px-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold"
                />
              </div>

              <Button type="submit" className="w-full" icon={ArrowRight}>
                Confirm Reservation
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
