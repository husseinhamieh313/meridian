/**
 * BRAND CONFIG
 * ─────────────────────────────────────────────────────────────
 * Change everything here to re-theme the entire site for a new
 * client/brand. Site name, tagline, contact details, and social
 * links all flow from this single file.
 *
 * Color tokens below are reference values for documentation —
 * the actual Tailwind classes (bg-amber-600, text-slate-900 etc.)
 * are still hardcoded in components. To fully re-skin colors,
 * update tailwind.config.js `theme.extend.colors` to match,
 * then find/replace amber-* and slate-* class names site-wide.
 * (See README "Rebranding" section for the full checklist.)
 */

const brand = {
  // ── Identity ──────────────────────────────────────────────
  name: "Meridian Travel",
  shortName: "MERIDIAN",
  tagline: "Small-group departures to the places worth circling on a map twice.",
  domain: "meridian.travel",

  // ── Hero copy (Home page) ────────────────────────────────
  heroEyebrow: "Now boarding · 24 departures · 6 continents",
  heroHeadline: "Your next departure is closer than you think.",
  heroSubtext: "Small-group tours, expert local guides, and itineraries built around the places you'd circle twice on a map.",

  // ── Contact ───────────────────────────────────────────────
  supportEmail: "hello@meridian.travel",
  supportPhone: "+351 21 555 0142",

  offices: [
    { city: "Lisbon",    address: "Rua das Flores 142, 1200-191 Lisbon, Portugal", phone: "+351 21 555 0142", email: "lisbon@meridian.travel" },
    { city: "Singapore", address: "71 Robinson Road, #14-03, Singapore 068895",     phone: "+65 6555 0198",   email: "singapore@meridian.travel" },
  ],

  // ── Social links (leave empty string to hide an icon) ────
  social: {
    facebook:  "https://facebook.com/meridiantravel",
    instagram: "https://instagram.com/meridiantravel",
    twitter:   "https://twitter.com/meridiantravel",
  },

  // ── Legal entity info (used on legal pages) ──────────────
  legalEntityName: "Meridian Travel Ltd.",
  legalJurisdiction: "Portugal",
  legalLastUpdated: "June 30, 2026",

  // ── Color tokens (reference only, see note above) ────────
  colors: {
    primary:   "#D97706", // amber-600 — buttons, accents
    primaryDark: "#B45309", // amber-700 — hover states
    dark:      "#0F172A", // slate-900 — navbar, footer, dark sections
    accent:    "#0E7490", // cyan-700 — links
    surface:   "#FAFAF9", // stone-50 — section backgrounds
  },

  // ── Fonts (must match index.css @import and tailwind.config.js) ──
  fonts: {
    serif: "Fraunces",
    sans:  "Archivo",
    mono:  "JetBrains Mono",
  },
};

export default brand;