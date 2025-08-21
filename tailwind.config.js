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
        desktop: "90rem",
        mobile: "23.4375rem"
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"]
      },
      colors: {
        "soft-orange": "var(--soft-orange)",
        "soft-red": "var(--soft-red)",
        "off-white": "var(--off-white)",
        "grayish-blue": "var(--grayish-blue)",
        "dark-grayish-blue": "var(--dark-grayish-blue)",
        "very-dark-blue": "var(--very-dark-blue)"
      }
    },
  },
  plugins: [
    fluid()
  ],
}

