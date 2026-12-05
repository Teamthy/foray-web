import localFont from "next/font/local";
import { ui } from "@/content/ui";

const wordmarkFont = localFont({ src: "../app/fonts/wordmark-semibold.ttf", weight: "600", variable: "--font-loaded-wordmark", display: "swap", preload: false });

export function FooterWordmark() {
  return <span aria-hidden="true" className={`ui-footer-wordmark ${wordmarkFont.variable}`}>{ui.wordmark}</span>;
}
