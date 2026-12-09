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
        /* legacy names from the previous build, re-pointed at this palette */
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
    },
  },
  plugins: [],
};
export default config;
