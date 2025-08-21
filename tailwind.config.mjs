/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      backgroundColor: {
        primary: "#ffcc33",
      },
      textColor: {
        primary: "#ffcc33",
      },
      borderColor: {
        primary: "#ffcc33",
      },
      boxShadowColor: {
        primary: "#ffcc33",
      },
    },
  },
  plugins: [],
};
