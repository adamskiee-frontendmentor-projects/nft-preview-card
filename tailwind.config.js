import fluid, {extract, screens, fontSize} from "fluid-tailwind";

/** @type {import('tailwindcss').Config} */
export default {
  content: {
    files: ["./*.html",
     "./src/js/**/*.js",
     "./src/css/**/*.css"
    ],
    extract
  },
  theme: {
    fontSize,
    extend: {
      screens: {
        ...screens,
      },
      colors: {
        "blue-500": "var(--blue-500)",
        "cyan-400": "var(--cyan-400)",
        "blue-950": "var(--blue-950)",
        "blue-900": "var(--blue-900)",
        "blue-800": "var(--blue-800)",
        "white": "var(--white)"
      }
    },
  },
  plugins: [
    fluid()
  ],
}

