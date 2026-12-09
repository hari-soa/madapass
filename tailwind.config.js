/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.js"],
  theme: {
    extend: {
      colors: {
        laterite: "#b5482f",
        forest: "#1f6b4a",
        ocean: "#1b6f8f",
        sand: "#f6ead2",
      },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(16px) scale(0.97)" }, "100%": { opacity: "1", transform: "translateY(0) scale(1)" } },
        shake: { "0%, 100%": { transform: "translateX(0)" }, "25%": { transform: "translateX(-5px)" }, "75%": { transform: "translateX(5px)" } },
        pop: { "0%": { transform: "scale(1)" }, "50%": { transform: "scale(1.03)" }, "100%": { transform: "scale(1)" } },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        fall: { "0%": { transform: "translateY(-10vh) rotate(0deg)", opacity: "1" }, "100%": { transform: "translateY(110vh) rotate(360deg)", opacity: "0.6" } },
      },
      animation: {
        rise: "rise 0.45s ease-out both",
        shake: "shake 0.35s ease-in-out",
        pop: "pop 0.35s ease-out",
        float: "float 3s ease-in-out infinite",
        fall: "fall 2.8s linear both",
      },
    },
  },
  plugins: [],
};
