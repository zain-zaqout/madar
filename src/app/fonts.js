import localFont from "next/font/local";

export const cairo = localFont({
  src: "../../public/assets/fonts/cairo/Cairo-VariableFont_slnt,wght.ttf",
  variable: "--font-cairo",
  weight: "200 1000",
  display: "swap",
});

export const geist = localFont({
  src: "../../public/assets/fonts/geist/Geist-VariableFont_wght.ttf",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});
