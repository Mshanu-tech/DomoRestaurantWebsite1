import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import { CONTACT } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const CARDS = [
  { icon: MapPin, label: 'Address', value: CONTACT.address },
  { icon: Mail, label: 'Email', value: CONTACT.email },
  { icon: Phone, label: 'Phone', value: CONTACT.phone },
  {
    icon: Clock,
    label: 'Business Hours',
    value: CONTACT.hours.map((h) => `${h.days}: ${h.time}`).join(' · '),
  },
];

export default function Contact() {
  const gridRef = useScrollReveal({ type: 'stagger' });

  return (
    <section id="contact" className="section-pad px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Contact Us" title="Visit or Reach Out" align="center" />

<div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 sm:gap-8">
  <div className="rounded-card overflow-hidden border border-line min-h-[240px] sm:min-h-[320px] lg:min-h-full grayscale hover:grayscale-0 transition-all duration-700">
    <iframe
      title="Savoria Restaurant location map"
      src="https://maps.google.com/maps?q=restaurant&t=&z=13&ie=UTF8&iwloc=&output=embed"
      width="100%"
      height="100%"
      style={{ border: 0, minHeight: 240 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>

  <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-[35px] sm:mb-0">
    {CARDS.map((c) => (
      <div
        key={c.label}
        className="rounded-card border border-line bg-bg-card p-4 sm:p-6 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-gold/10 text-gold mb-3 sm:mb-4">
          <c.icon size={16} className="sm:hidden" />
          <c.icon size={19} className="hidden sm:block" />
        </div>
        <p className="text-[11px] sm:text-xs uppercase tracking-wider text-gold mb-1 sm:mb-1.5">
          {c.label}
        </p>
        <p className="text-[13px] sm:text-sm text-white/85 leading-relaxed">{c.value}</p>
      </div>
    ))}
  </div>
</div>
      </div>
    </section>
  );
}
