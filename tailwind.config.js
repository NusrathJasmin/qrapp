/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        lora: ["Lora", "serif"],
        montserrat: ["Montserrat", "sans-serif"],
        playfair: ["Playfair Display", "serif"],
        oswald: ["Oswald", "sans-serif"],
        opensans: ["Open Sans", "sans-serif"],
        raleway: ["Raleway", "sans-serif"],
        quicksand: ["Quicksand", "sans-serif"],
        ubuntu: ["Ubuntu", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        "dm-sans": ['"DM Sans"', "sans-serif"],
        spectral: ['"Spectral"', "serif"],
        manrope: ['"Manrope"', "sans-serif"],
        mukta: ['"Mukta"', "sans-serif"],
        marcellus: ['"Marcellus"', "serif"],
        mulish: ['"Mulish"', "sans-serif"],
        "dm-serif-display": ['"DM Serif Display"', "serif"],
        "be-vietnam-pro": ['"Be Vietnam Pro"', "sans-serif"],
        "fira-sans": ['"Fira Sans"', "sans-serif"],
        "josefin-sans": ['"Josefin Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
