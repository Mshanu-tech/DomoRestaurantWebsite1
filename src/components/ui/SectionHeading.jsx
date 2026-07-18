import { useScrollReveal } from '../../hooks/useScrollReveal';

/**
 * Consistent eyebrow + heading + optional description pattern used across
 * every section. Centralizing this keeps the type scale honest.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}) {
  const ref = useScrollReveal({ type: 'up' });
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <div ref={ref} className={`flex flex-col ${alignment} max-w-2xl gap-4`}>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gold/60" />
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      </div>
      <div className="flex w-full flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1] text-white">
          {title}
        </h2>
        {action}
      </div>
      {description && <p className="text-muted text-base leading-relaxed">{description}</p>}
    </div>
  );
}
