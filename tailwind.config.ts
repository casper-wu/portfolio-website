import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#fafaf8",
        orange: "#ff4d00",
        grey: "#71717a",
        rule: "#e4e4e7",
        "off-black": "#18181b",
        background: "#fafaf8",
        foreground: "#0a0a0a",
        accent: "#ff4d00",
        "accent-foreground": "#fafaf8",
        muted: "#f0f0ee",
        "muted-foreground": "#71717a",
        border: "#e4e4e7",
        card: "#fafaf8",
        ring: "#ff4d00",
        secondary: "#18181b",
        tertiary: "#e4e4e7",
        quaternary: "#71717a",
      },
      fontFamily: {
        display: ['Inter', '"Helvetica Neue"', "system-ui", "sans-serif"],
        heading: ['Inter', '"Helvetica Neue"', "system-ui", "sans-serif"],
        sans: ['Inter', '"Helvetica Neue"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", '"Courier New"', "monospace"],
      },
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.6" }],
        sm: ["0.9375rem", { lineHeight: "1.65" }],
        base: ["1.0625rem", { lineHeight: "1.65" }],
        lg: ["1.1875rem", { lineHeight: "1.5" }],
        xl: ["1.375rem", { lineHeight: "1.35" }],
        "2xl": ["1.625rem", { lineHeight: "1.25" }],
        "3xl": ["1.95rem", { lineHeight: "1.15" }],
        "4xl": ["2.375rem", { lineHeight: "1.1" }],
        "5xl": ["3rem", { lineHeight: "1.05" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
        "7xl": ["4.5rem", { lineHeight: "0.98" }],
      },
      borderRadius: {
        none: "0",
        sm: "0",
        DEFAULT: "0",
        md: "0",
        lg: "0",
        xl: "0",
        "2xl": "0",
        "3xl": "0",
        full: "0",
      },
      boxShadow: {
        none: "none",
        pop: "none",
        "pop-hover": "none",
        "pop-active": "none",
        "pop-card": "none",
        "pop-focus": "none",
      },
      maxWidth: {
        page: "1600px",
        shell: "1200px",
        measure: "68ch",
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
