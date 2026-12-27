import type { Config } from "tailwindcss";

// Cada cor nomeada lê um token e tem por omissão o valor de sempre: o site e as páginas públicas não mudam; a
// aplicação, com [data-ponte] (sprint 07), troca os tokens em index.css.
const cor = (nome: string, valor: string) => `rgb(var(--c-${nome}, ${valor}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1200px" } },
    extend: {
      // Direcção "Costeiro quente" (29-07): paleta nomeada para uso directo
      // (bg-atlantico-900, text-terracota-600...). Os tokens shadcn do
      // index.css derivam dela; terracota é SÓ acção.
      fontFamily: {
        sans: ["var(--fonte-app, 'IBM Plex Sans')", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["var(--fonte-app, 'IBM Plex Sans')", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 1px 3px rgba(22,64,60,.06), 0 4px 14px rgba(22,64,60,.08)",
        "warm-lg": "0 2px 6px rgba(22,64,60,.07), 0 12px 32px rgba(22,64,60,.10)",
      },
      colors: {
        areia: { 50: cor("areia-50", "251 248 242"), 100: cor("areia-100", "247 242 232"), 200: cor("areia-200", "239 232 218"), 300: cor("areia-300", "221 211 192") },
        atlantico: { 300: cor("atlantico-300", "111 158 150"), 500: cor("atlantico-500", "42 95 89"), 700: cor("atlantico-700", "27 74 69"), 900: cor("atlantico-900", "22 64 60") },
        terracota: { 100: cor("terracota-100", "241 225 227"), 500: cor("terracota-500", "142 58 71"), 600: cor("terracota-600", "122 46 58") },
        alga: { 100: cor("alga-100", "227 239 231"), 600: cor("alga-600", "42 107 69") },
        ambar: { 100: cor("ambar-100", "246 237 214"), 600: cor("ambar-600", "154 107 0") },
        coral: { 100: cor("coral-100", "247 225 222"), 600: cor("coral-600", "194 53 43") },
        ink: { DEFAULT: cor("ink-default", "27 42 39"), muted: cor("ink-muted", "90 100 95") },
        line: cor("line", "221 211 192"),
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
      },
      fontSize: {
        xs: ["var(--t-xs, 0.75rem)", "var(--l-xs, 1rem)"],
        sm: ["var(--t-sm, 0.875rem)", "var(--l-sm, 1.25rem)"],
      },
      borderRadius: { full: "var(--raio-etiqueta, 9999px)", lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
