import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.jsx",
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ["Figtree", ...defaultTheme.fontFamily.sans],
            },
            // --- ADD THIS SECTION ---
            animation: {
                shimmer: "shimmer 3s infinite",
            },
            keyframes: {
                shimmer: {
                    "0%": { transform: "translateX(-100%) skewX(-12deg)" },
                    "50%": { transform: "translateX(150%) skewX(-12deg)" },
                    "100%": { transform: "translateX(150%) skewX(-12deg)" },
                },
            },
            // ------------------------
        },
    },

    plugins: [forms],
};
