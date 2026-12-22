import localFont from "next/font/local";

// Inter, the typeface on the seminar flyers. Kept in the project so builds never depend on Google Fonts.
export const inter = localFont({
  src: "../public/fonts/Inter-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
