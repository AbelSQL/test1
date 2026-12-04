import { Atkinson_Hyperlegible, Gabarito, Patrick_Hand } from "next/font/google";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

const body = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-body" });
const display = Gabarito({ weight: "700", subsets: ["latin"], variable: "--font-display" });
const hand = Patrick_Hand({ weight: "400", subsets: ["latin"], variable: "--font-hand" });

export const metadata = {
  title: `${SITE_NAME}: one-to-one online tutoring`,
  description: "One-to-one online tutoring in math, English, science and languages. The first lesson is free.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
