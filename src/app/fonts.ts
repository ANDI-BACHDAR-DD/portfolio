import localFont from "next/font/local";

// Latin subsets only, self-hosted and preloaded. next/font sizes a fallback to match each face, so text does not jump when the font arrives.
/** Carries the whole site. See LICENSE-night-sans.txt for its origin. */
export const night = localFont({
  src: "../fonts/night-sans-latin-wdth-wght.woff2",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  variable: "--font-night",
  display: "swap",
});

// The CV only.
export const display = localFont({
  src: "../fonts/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
  preload: false,
});

export const sans = localFont({
  src: "../fonts/public-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-public-sans",
  display: "swap",
  preload: false,
});

export const mono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});
