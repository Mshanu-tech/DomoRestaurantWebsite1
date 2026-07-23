import { forwardRef, useMemo } from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gold text-bg font-semibold hover:bg-gold-hover hover:shadow-glow',
  outline:
    'border border-white/20 text-white font-medium hover:border-gold hover:text-gold bg-white/[0.02]',
  ghost: 'text-white/80 hover:text-gold',
};

const SIZES = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

/**
 * Premium CTA button. Uses whileTap scale + shadow glow rather than a full
 * "bounce" — restraint is the point, the glow reads luxury, a bounce reads toy.
 */
const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', icon: Icon, iconPosition = 'right', className = '', as = 'button', ...props },
  ref
) {
  const Comp = useMemo(() => {
    if (typeof as === 'string') {
      return motion.create(motion[as] || motion.button);
    }

    return motion.create(as);
  }, [as]);
  return (
    <Comp
      ref={ref}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`inline-flex items-center justify-center gap-2 rounded transition-all duration-300 ease-premium ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={18} strokeWidth={2} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={18} strokeWidth={2} />}
    </Comp>
  );
});

export default Button;
