import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches a GSAP scroll-triggered animation to the returned ref.
 * Respects prefers-reduced-motion by skipping animation entirely.
 *
 * @param {object} options
 * @param {'up'|'fade'|'stagger'|'scale'} options.type - animation preset
 * @param {number} options.delay
 * @param {string} options.stagger - selector for stagger children (type: 'stagger')
 */
export function useScrollReveal({ type = 'up', delay = 0, staggerAmount = 0.12, start = 'top 85%' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      return undefined;
    }

    let ctx = gsap.context(() => {
      if (type === 'stagger') {
        const children = el.children;
        gsap.fromTo(
          children,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: staggerAmount,
            delay,
            scrollTrigger: { trigger: el, start, toggleActions: 'play none none reverse' },
          }
        );
      } else if (type === 'fade') {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.1,
            ease: 'power2.out',
            delay,
            scrollTrigger: { trigger: el, start, toggleActions: 'play none none reverse' },
          }
        );
      } else if (type === 'scale') {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            delay,
            scrollTrigger: { trigger: el, start, toggleActions: 'play none none reverse' },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay,
            scrollTrigger: { trigger: el, start, toggleActions: 'play none none reverse' },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [type, delay, staggerAmount, start]);

  return ref;
}
