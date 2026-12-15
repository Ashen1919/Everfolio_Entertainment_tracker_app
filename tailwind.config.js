/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#101116",
        surface: "#22232D",
        "surface-elevated": "#2A2B37",
        accent: "#8B5CF6",
        "accent-muted": "rgba(139, 92, 246, 0.16)",
        "text-primary": "#F5F5F7",
        "text-secondary": "#A8A8B5",
      },
    },
  },
  plugins: [],
};