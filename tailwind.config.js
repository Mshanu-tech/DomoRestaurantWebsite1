/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0B0B0B',
          secondary: '#111111',
          card: '#171717',
        },
        gold: {
          DEFAULT: '#D4AF37',
          hover: '#E9C46A',
        },
        line: 'rgba(255,255,255,0.08)',
        muted: '#B8B8B8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
        card: '20px',
      },
      boxShadow: {
        glow: '0 0 40px rgba(212,175,55,0.25)',
        'glow-lg': '0 0 60px rgba(212,175,55,0.35)',
        soft: '0 20px 60px rgba(0,0,0,0.45)',
        lift: '0 30px 80px rgba(0,0,0,0.55)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        ember: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: 0 },
          '10%': { opacity: 0.8 },
          '100%': { transform: 'translateY(-120vh) translateX(20px)', opacity: 0 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        ember: 'ember 8s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
