import localFont from "next/font/local";

export const gotham = localFont({
  src: [
    {
      path: "../public/fonts/gotham/Gotham-Book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/gotham/Gotham-BookItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/gotham/Gotham-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/gotham/Gotham-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/gotham/Gotham-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-gotham", // Optional: for CSS usage
});

export const iLoveGlitter = localFont({
  src: [
    { path: "../public/fonts/mf_i_love_glitter/I Love Glitter - TTF.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/mf_i_love_glitter/I Love Glitter - OTF.otf", weight: "400", style: "normal" }
  ],
  display: "swap",
  variable: "--font-glitter",
});
