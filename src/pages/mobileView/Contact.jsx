import { Phone, Mail, MapPin, Clock, Navigation } from 'lucide-react';

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@savoria.com',
    href: 'mailto:hello@savoria.com',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: '123, Food Street, Kochi, Kerala – 682001',
    href: null,
  },
  {
    icon: Clock,
    label: 'Open Hours',
    value: 'Mon – Sun: 11:00 AM – 11:00 PM',
    href: null,
  },
];

function ContactRow({ item }) {
  const Icon = item.icon;
  const content = (
    <div className="flex items-center gap-4 rounded-card border border-line bg-bg-card p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-white">{item.label}</p>
        <p className="text-muted text-sm leading-snug mt-0.5">{item.value}</p>
      </div>
    </div>
  );

  return item.href ? (
    <a href={item.href} className="block transition-opacity hover:opacity-80">
      {content}
    </a>
  ) : (
    content
  );
}

export default function Contact() {
  return (
    <div className="min-h-screen bg-bg pt-24 sm:pt-24 lg:pt-32 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-2xl lg:max-w-4xl">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-10 lg:mb-12">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mb-3">Contact Us</h1>
          <div className="mx-auto h-px w-16 bg-gold/60 mb-4" />
          <p className="text-muted text-sm sm:text-base">We'd love to hear from you!</p>
        </div>

        {/* Contact info */}
        <div className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-4">
          {CONTACT_ITEMS.map((item) => (
            <ContactRow key={item.label} item={item} />
          ))}
        </div>

        {/* Map preview */}
        <div className="relative mt-6 sm:mt-8 rounded-card overflow-hidden border border-line">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop"
            alt="Map showing Savoria's location"
            loading="lazy"
            className="h-48 sm:h-64 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <MapPin size={36} className="text-gold drop-shadow-lg" fill="currentColor" />
          </div>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-bg shadow-glow hover:bg-gold/90 transition-colors"
          >
            Get Directions
            <Navigation size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}