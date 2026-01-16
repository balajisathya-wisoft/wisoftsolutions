// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0E0E1B',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#0E0E1B',
          foreground: '#ffffff',
        },
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.6s ease-out",
        "accordion-up": "accordion-up 0.5s ease-in",
      },
    },
  },
  plugins: [],
};
